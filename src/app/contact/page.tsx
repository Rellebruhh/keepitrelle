import type { Metadata } from "next";

import { ContactView } from "@/components/contact/ContactView";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for research collaborations, engineering opportunities, or direct correspondence.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <header className="max-w-2xl">
        <SectionHeading
          as="h1"
          eyebrow="I / CORRESPONDENCE"
          title="Leave a"
          accent="sign."
          subtitle="For research collaborations, engineering opportunities, or direct correspondence."
        />
      </header>

      <RuneDivider glyph="ember" className="my-10 sm:my-12" />

      <ContactView />
    </div>
  );
}
