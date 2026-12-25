import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa6";

import { siteConfig } from "@/config/site";

const socialLinks = [
  {
    name: "GitHub",
    href: siteConfig.socialLinks.github,
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: siteConfig.socialLinks.linkedin,
    icon: Linkedin,
  },
];

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({
  className = "",
}: SocialLinksProps) {
  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      aria-label="Professional profiles"
    >
      {socialLinks.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} profile (opens in a new tab)`}
          title={name}
          className="
            inline-flex
            size-11
            shrink-0
            items-center
            justify-center
            rounded-lg
            border
            border-border
            text-muted
            transition-colors
            hover:border-accent
            hover:bg-surface
            hover:text-foreground
          "
        >
          <Icon
            aria-hidden="true"
            className="size-5"
            strokeWidth={1.5}
          />
        </a>
      ))}
    </div>
  );
}