import Link from "next/link";
import Copyright from "@/components/layout/Copyright";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function Footer() {
  return (
    <footer
      className="
        flex
        flex-wrap
        items-center
        justify-between
        gap-4
        border-t
        border-border
        py-6
        text-sm
        text-muted
      "
    >
      <div>
        <Copyright />

        <p className="mt-1">
          <Link className="inline-block py-2 underline" lang="es" hrefLang="es" href="/es">Español</Link> · <Link className="inline-block py-2 underline" href="/">English</Link>
        </p>
      </div>

      <SocialLinks className="sm:ml-auto sm:self-end lg:hidden" />
    </footer>
  );
}