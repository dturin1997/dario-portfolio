import { pageMetadata } from "@/config/search";
import { Globe, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteConfig } from "@/config/site";
import { contactConfig } from "./config";
import { ContactForm } from "./ContactForm";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Discuss junior software and full-stack roles with Dario Turin in Tulsa, Oklahoma. Send a message in English or Spanish.",
);

function ContactLink({ icon: Icon, label, href, value }: {
  icon: LucideIcon;
  label: string;
  href: string;
  value: string;
}) {
  return (
    <a href={href} className="flex items-center gap-4 py-2 sm:py-4 hover:text-focus">
      <Icon aria-hidden="true" className="size-5 shrink-0 text-focus" />
      <span className="min-w-0">
        <span className="block text-sm text-muted">{label}</span>
        <span className="wrap-anywhere underline underline-offset-4">{value}</span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  const siteKey = contactConfig()?.siteKey;

  return (
    <section data-swipe-region className="space-y-5 sm:space-y-8">
      <SectionHeading
        eyebrow="Contact Info"
        title="Get in touch"
        description="I’m looking for junior software and full-stack developer roles. You can reach me in English or Spanish."
      />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <GlassCard>
          <h2 className="sr-only sm:not-sr-only sm:text-2xl">{siteConfig.name}</h2>
          <p className="flex items-center sm:mt-2 gap-3 text-muted">
            <MapPin aria-hidden="true" className="size-5 shrink-0" />
            {siteConfig.location}
          </p>
          <address className="mt-3 sm:mt-5 divide-y divide-border border-y border-border not-italic">
            <ContactLink icon={Mail} label="Email" href={`mailto:${siteConfig.email}`} value={siteConfig.email} />
            <ContactLink icon={Phone} label="Phone" href={`tel:${siteConfig.phone}`} value="+1 (918) 855-0180" />
            <ContactLink icon={Globe} label="Website" href={siteConfig.url} value="djturin.dev" />
          </address>
          <div className="mt-1 sm:mt-3 flex flex-wrap gap-x-6">
            <a href={siteConfig.socialLinks.linkedin} className="flex items-center gap-2 py-3 hover:text-focus">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={siteConfig.socialLinks.github} className="flex items-center gap-2 py-3 hover:text-focus">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </GlassCard>
        <GlassCard className="min-w-0">
          <ContactForm siteKey={siteKey} />
        </GlassCard>
      </div>
    </section>
  );
}
