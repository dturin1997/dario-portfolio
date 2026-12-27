import { MobileMenu } from "../navigation/MobileMenu";
import { Branding } from "@/components/layout/Branding";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function Header() {
  return (
    <header
      className="
        app-header
        flex
        flex-wrap
        items-center
        justify-between
        gap-4
        border-b
        border-border
      "
    >
      <Branding />

      <SocialLinks className="hidden sm:flex" />
      <MobileMenu />
    </header>
  );
}