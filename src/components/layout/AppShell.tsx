import { Suspense, type ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { TemporaryNavigation } from
  "@/components/navigation/TemporaryNavigation";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({
  children,
}: AppShellProps) {
  return (
    <div className="page-container flex min-h-dvh flex-col">
      <Header />

      <div
        className="
          grid
          flex-1
          grid-cols-1
          lg:grid-cols-[13rem_minmax(0,1fr)]
          lg:gap-8
          xl:grid-cols-[15rem_minmax(0,1fr)]
          xl:gap-12
        "
      >
        {/* Navigation region */}

        <div
          className="
            fixed
            inset-x-0
            bottom-0
            z-40
            bg-background/90
            px-3
            pt-2
            pb-[max(0.75rem,env(safe-area-inset-bottom))]
            backdrop-blur-xl

            lg:sticky
            lg:inset-auto
            lg:top-8
            lg:z-auto
            lg:self-start
            lg:bg-transparent
            lg:px-0
            lg:pt-12
            lg:pb-0
            lg:backdrop-blur-none
          "
        >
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
          className="
            min-w-0
            py-10
            sm:py-12
            lg:py-16
          "
        >
          {children}
        </main>
      </div>

      <div
        className="
          pb-[calc(6.5rem+env(safe-area-inset-bottom))]
          lg:pb-0
        "
      >
        <Footer />
      </div>
    </div>
  );
}