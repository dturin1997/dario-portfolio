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
          Portfolio under development.
        </p>
      </div>

      <SocialLinks className="sm:hidden" />
    </footer>
  );
}