import Link from "next/link";
import { CodeXml } from "lucide-react";

import { siteConfig } from "@/config/site";

export function Branding() {
  return (
    <Link
      href="/"
      className="
        group
        inline-flex
        min-w-0
        items-center
        gap-3
        rounded-md
        sm:gap-4
      "
    >
      <CodeXml
        aria-hidden="true"
        className="
          size-8
          shrink-0
          text-accent-hover
          transition-colors
          group-hover:text-focus
          sm:size-10
        "
        strokeWidth={1.5}
      />

      <div className="min-w-0">
        <p
          className="
            font-serif
            text-2xl
            leading-tight
            sm:text-3xl
          "
        >
          {siteConfig.name}
        </p>

        <p className="mt-1 text-xs text-muted sm:text-sm">
          {siteConfig.title}
          <span className="sr-only"> — Home</span>
        </p>
      </div>
    </Link>
  );
}