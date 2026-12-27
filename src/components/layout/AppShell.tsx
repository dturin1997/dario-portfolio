import { RouteTransition } from "@/components/navigation/RouteTransition";
import { Suspense, type ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { NavigationTape } from "@/components/navigation/NavigationTape";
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
          <Suspense
            fallback={
              <div
                className="glass-surface min-h-20"
                aria-hidden="true"
              />
            }
          >
            <div className="semi-wheel-desktop-preview">
              <SemiWheel orientation="desktop" />
            </div>

            <div className="mobile-navigation">
              <NavigationTape />
            </div>

            <div className="navigation-fallback">
              <TemporaryNavigation />
            </div>
          </Suspense>
        </div>

        {/* Route content */}

        <main
          id="main-content"
          tabIndex={-1}
          className="app-main-content"
        >
          <RouteTransition>{children}</RouteTransition>
        </main>
      </div>

      <div className="app-footer-region">
        <Footer />
      </div>
    </div>
  );
}