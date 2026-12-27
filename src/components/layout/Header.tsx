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

      <div className="flex items-center gap-2">
        <SocialLinks className="hidden sm:flex" />
        <MobileMenu />
      </div>
    </header>
  );
}