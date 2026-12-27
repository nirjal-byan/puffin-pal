"use client";
import { roleLabel } from "@/utils/role";
import type { Session } from "@/types/auth";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { NAV_ICONS } from "@/components/layout/nav-icons";
import {
  NAV,
  canAccessNavigationItem,
  sectionForTab,
  tabHref,
  type Tab,
  type NavigationSection,
} from "@/lib/navigation";

export function Sidebar({
  session,
  tab,
  area,
  onSignOut,
}: {
  session: Session;
  tab: Tab;
  area: NavigationSection;
  onSignOut: () => void;
}) {
  const section = sectionForTab(tab, area);
  return (
    <aside className="sidebar">
      <div className="organization-card">
        <span className={`organization-icon${session.organization.logoUrl ? " has-image" : ""}`}>
          {session.organization.logoUrl ? (
            <Image
              src={session.organization.logoUrl}
              alt={`${session.organization.name} logo`}
              width={36}
              height={36}
              unoptimized
              className="company-logo-thumbnail"
            />
          ) : (
            session.organization.name.slice(0, 1).toUpperCase()
          )}
        </span>
        <strong>{session.organization.name}</strong>
      </div>
      <nav aria-label={`${section.label} navigation`}>
        <details className="nav-section" key={section.key} open>
          <summary>
            <ChevronDown size={14} aria-hidden="true" />
            {section.sidebarLabel}
          </summary>
          <div className="nav-group">
            {section.tabs
              .filter((key) => canAccessNavigationItem(key, session.permissions))
              .map((key) => NAV.find((item) => item.key === key)!)
              .map((item) => {
                const Icon = NAV_ICONS[item.key];
                return (
                  <Link
                    data-tour={`nav-${item.key}`}
                    href={tabHref(item.key)}
                    key={item.key}
                    aria-current={tab === item.key ? "page" : undefined}
                    className={`nav-item ${tab === item.key ? "selected" : ""}`}
                  >
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    {item.sidebarLabel ?? item.label}
                  </Link>
                );
              })}
          </div>
        </details>
      </nav>
      <div className="sidebar-bottom">
        <div className="account">
          <span className="avatar">
            {session.user.avatarUrl ? (
              <Image
                src={session.user.avatarUrl}
                alt={`${session.user.fullName} profile picture`}
                width={36}
                height={36}
                unoptimized
                className="profile-picture-thumbnail"
              />
            ) : (
              session.user.fullName.slice(0, 1).toUpperCase()
            )}
          </span>
          <div className="account-details">
            <strong>{session.user.fullName}</strong>
            <small>{roleLabel(session.role)}</small>
          </div>
          <Link
            className="account-action"
            href={tabHref("profile")}
            aria-label="Account settings"
            title="Account settings"
          >
            <Settings size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <button
            className="account-action"
            type="button"
            aria-label="Sign out"
            title="Sign out"
            onClick={() => onSignOut()}
          >
            <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
