"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { usePortfolioNavigation } from "./usePortfolioNavigation";
import { navigationIcons } from "./navigation-icons";

export function MobileMenu() {
  const { active, items, es, SectionLink } = usePortfolioNavigation();
  const panel = useRef<HTMLDialogElement>(null);
  const label = es ? "Menú" : "Menu";
  return (
    <div className="lg:hidden" lang={es ? "es" : "en"}>
      <button aria-label={label} aria-haspopup="dialog" className="glass-surface grid size-11 place-items-center"
        onClick={() => panel.current?.showModal()}>
        <Menu aria-hidden />
      </button>
      <dialog ref={panel} aria-label={label} className="glass-surface mobile-menu"
        onClick={event => { if (event.target === event.currentTarget) panel.current?.close(); }}>
        <nav className="p-3" aria-label={es ? "Navegación principal" : "Primary navigation"}>
          <button className="mb-3 ml-auto grid size-11 place-items-center rounded-full border-2 border-focus" aria-label={es ? "Cerrar" : "Close"}
            onClick={() => panel.current?.close()}><X aria-hidden /></button>
          {items.map((item, index) => {
            const Icon = navigationIcons[item.id];
            return (
              <SectionLink key={item.id} href={item.href} aria-current={active === index ? "page" : undefined}
                className="flex min-h-12 items-center gap-3 rounded-xl px-4"
                onClick={() => panel.current?.close()}>
                <Icon size={20} aria-hidden />{item.label}
              </SectionLink>
            );
          })}
        </nav>
      </dialog>
    </div>
  );
}
