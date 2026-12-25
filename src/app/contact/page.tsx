import { contactConfig } from "./config";
import { ContactForm } from "./ContactForm";
import type { Metadata } from "next";

import { SectionHeading } from
  "@/components/ui/SectionHeading";

import { GlassCard } from "@/components/ui/GlassCard";
import { SocialLinks } from "@/components/layout/SocialLinks";

import { MapPin } from "lucide-react";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Info",
  description:
    "Professional contact information and social profiles.",
};

export default function ContactPage() {
  const siteKey = contactConfig()?.siteKey;

  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Professional Portfolio"
        title="Contact Info"
        description="
          Connect with me through my
          professional profiles.
        "
      />

      <div className="grid max-w-5xl items-start gap-6 xl:grid-cols-2">
        <GlassCard>
          <h2 className="text-2xl">
            Professional Connections
          </h2>

          <div className="mt-6 flex items-center gap-3">
            <MapPin
              aria-hidden="true"
              className="size-5 shrink-0 text-accent-secondary"
            />

            <p className="text-muted">
              {siteConfig.location}
            </p>
          </div>

          <SocialLinks className="mt-6" />

        </GlassCard>
        {siteKey && (
          <GlassCard>
            <ContactForm siteKey={siteKey} />
          </GlassCard>
        )}
      </div>
    </section>
  );
}
