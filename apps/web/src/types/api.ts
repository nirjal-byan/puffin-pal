export interface RequestOptions {
  method?: string;
  body?: unknown;
  signal?: AbortSignal;
  responseType?: "blob" | "file";
}

export interface WorkspaceApi {
  <T>(path: string, options?: RequestOptions): Promise<T>;
}
