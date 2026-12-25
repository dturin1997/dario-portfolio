"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  UserRound,
  FileText,
  FolderKanban,
  Mail,
} from "lucide-react";

import {
  navigationItems,
  type NavigationId,
} from "@/config/navigation";

const navigationIcons = {
  about: UserRound,
  resume: FileText,
  projects: FolderKanban,
  contact: Mail,
} satisfies Record<NavigationId, typeof UserRound>;

export function TemporaryNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className="
        temporary-navigation
        glass-surface
        p-2
        lg:p-3
      "
    >
      <ul
        className="
          grid
          grid-cols-4
          gap-1
          lg:grid-cols-1
          lg:gap-2
        "
      >
        {navigationItems.map((item) => {
          const Icon = navigationIcons[item.id];

          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.id} className="min-w-0">
              <Link
                href={item.href}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={`
                  temporary-navigation-link
                  flex
                  h-full
                  min-h-16
                  min-w-0
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  rounded-lg
                  border
                  px-1
                  py-2
                  text-center
                  text-[11px]
                  leading-tight
                  transition-colors
                  sm:text-xs
                  lg:min-h-14
                  lg:flex-row
                  lg:justify-start
                  lg:px-4
                  lg:text-left
                  lg:text-sm

                  ${
                    isActive
                      ? `
                        border-accent
                        bg-accent-active
                        text-foreground
                      `
                      : `
                        border-transparent
                        text-muted
                        hover:border-border
                        hover:bg-surface
                        hover:text-foreground
                      `
                  }
                `}
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                  strokeWidth={1.5}
                />

                <span className="temporary-navigation-label">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}