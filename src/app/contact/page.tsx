import { pageMetadata } from "@/lib/metadata";

import { ContactView } from "@/components/contact/ContactView";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Contact Jonrelle Gabrinao about freelance work, engineering projects or research.",
);

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <header className="max-w-2xl">
        <SectionHeading
          as="h1"
          eyebrow="I / CORRESPONDENCE"
          title="Leave a"
          accent="sign."
          subtitle="Have a project in mind? Tell me what you’re working on and how I can help."
        />
      </header>

      <RuneDivider glyph="ember" className="my-10 sm:my-12" />

      <ContactView />
    </div>
  );
}
