import { Branding } from "@/components/layout/Branding";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function Header() {
  return (
    <header
      className="
        flex
        flex-wrap
        items-center
        justify-between
        gap-4
        border-b
        border-border
        py-5
        sm:py-7
      "
    >
      <Branding />

      <SocialLinks className="hidden sm:flex" />
    </header>
  );
}