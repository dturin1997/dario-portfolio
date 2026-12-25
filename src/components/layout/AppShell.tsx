import { Suspense, type ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { TemporaryNavigation } from
  "@/components/navigation/TemporaryNavigation";

import { SemiWheel } from
  "@/components/navigation/semi-wheel/SemiWheel";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({
  children,
}: AppShellProps) {
  return (
    <div className="page-container app-shell">
      <Header />

      <div className="app-shell-grid">

        {/* Shared navigation region */}

        <div className="app-navigation-region">

          {/* Desktop semi-wheel prototype */}

          <div className="semi-wheel-desktop-preview">
            <SemiWheel orientation="desktop" />
          </div>

          {/* Mobile semi-wheel prototype */}

          <div className="semi-wheel-mobile-preview">
            <SemiWheel orientation="mobile" />
          </div>

          {/* Existing accessible navigation */}

          <Suspense
            fallback={
              <div
                className="
                  glass-surface
                  min-h-20
                  lg:min-h-72
                "
                aria-hidden="true"
              />
            }
          >
            <TemporaryNavigation />
          </Suspense>

        </div>

        {/* Route content */}

        <main
          id="main-content"
          tabIndex={-1}
          className="app-main-content"
        >
          {children}
        </main>
      </div>

      <div className="app-footer-region">
        <Footer />
      </div>
    </div>
  );
}