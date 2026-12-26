"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { navigationItems } from "@/config/navigation";

const spanish = [
  { id: "about", label: "Sobre mí", href: "#perfil" },
  { id: "resume", label: "Currículum", href: "#experiencia" },
  { id: "projects", label: "Proyectos", href: "#proyectos" },
  { id: "contact", label: "Contacto", href: "#contacto" },
] as const;

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

// Native fragment links on the single Spanish page preserve the form draft.
export function usePortfolioNavigation() {
  const pathname = usePathname();
  const es = pathname === "/es";
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const items = es ? spanish : navigationItems;
  const active = es
    ? Math.max(0, spanish.findIndex(item => item.href === hash))
    : navigationItems.findIndex(({ href }) => pathname === href || pathname.startsWith(href + "/"));
  return { items, active, es, SectionLink: es ? "a" as const : Link };
}
