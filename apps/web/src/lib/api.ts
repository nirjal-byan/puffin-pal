import { API_URL } from "../config/app";
import type { RequestOptions } from "../types/api";
import type { Session } from "../types/auth";
import { ApiError, responseMessage } from "../utils/error";

type AuthenticatedRequestOptions = RequestOptions & { token?: string };

function requestInit({ token, method = "GET", body, signal }: AuthenticatedRequestOptions) {
  const isFormData = body instanceof FormData;
  const headers: Record<string, string> = {};
  if (body !== undefined && !isFormData) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  const init: RequestInit = {
    method,
    headers,
    signal,
    cache: "no-store",
    credentials: "include",
  };
  if (body !== undefined) init.body = isFormData ? body : JSON.stringify(body);
  return init;
}

async function send(path: string, options: AuthenticatedRequestOptions) {
  try {
    return await fetch(`${API_URL}${path}`, requestInit(options));
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ApiError(
      "We couldn’t connect to PuffinPal. Please check your internet connection and try again.",
      0,
    );
  }
}

async function rawRequest<T>(path: string, options: AuthenticatedRequestOptions = {}): Promise<T> {
  const response = await send(path, options);
  if (response.ok && options.responseType) {
    const isPdf = response.headers.get("content-type")?.includes("application/pdf");
    if (options.responseType === "blob" && !isPdf)
      throw new ApiError("The server did not return a PDF. Please try again.", 502);
    return (await response.blob()) as T;
  }
  const body = await response.json().catch(() => null);
  if (!response.ok)
    throw new ApiError(responseMessage(response.status, body?.message), response.status);
  return body as T;
}

let activeSession: Session | null = null;
let sessionGeneration = 0;
let refreshPromise: Promise<Session> | null = null;
const sessionListeners = new Set<() => void>();

export const getActiveSession = () => activeSession;
export const getServerSession = () => null;

export function subscribeSession(listener: () => void) {
  sessionListeners.add(listener);
  return () => {
    sessionListeners.delete(listener);
  };
}

function publishSession(next: Session | null) {
  activeSession = next;
  sessionListeners.forEach((listener) => listener());
}

export function setActiveSession(next: Session | null) {
  sessionGeneration++;
  refreshPromise = null;
  publishSession(next);
}

function assertSameSession(generation: number) {
  if (generation !== sessionGeneration) throw new ApiError("Session changed. Try again.", 409);
}

export function refreshSession(): Promise<Session> {
  if (refreshPromise) return refreshPromise;
  const generation = sessionGeneration;
  const pending = rawRequest<Session>("/auth/refresh", { method: "POST" }).then((session) => {
    assertSameSession(generation);
    publishSession(session);
    return session;
  });
  refreshPromise = pending;
  void pending
    .finally(() => {
      if (refreshPromise === pending) refreshPromise = null;
    })
    .catch(() => {});
  return pending;
}

export async function apiRequest<T>(
  path: string,
  options: AuthenticatedRequestOptions = {},
): Promise<T> {
  const generation = sessionGeneration;
  const token = options.token ? (activeSession?.accessToken ?? options.token) : undefined;
  try {
    return await rawRequest<T>(path, { ...options, token });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !options.token) throw error;
    assertSameSession(generation);
    try {
      const session =
        activeSession && activeSession.accessToken !== token
          ? activeSession
          : await refreshSession();
      assertSameSession(generation);
      return await rawRequest<T>(path, { ...options, token: session.accessToken });
    } catch (failure) {
      assertSameSession(generation);
      throw failure;
    }
  }
}
