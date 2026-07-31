import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeading } from "@/components/section";
import { FaqJsonLd } from "@/components/seo/json-ld";

export const faqItems = [
  {
    question: "What is in the starter?",
    answer:
      "A Next.js App Router project with Tailwind CSS v4, shadcn/ui components, seven marketing sections, full SEO metadata including sitemap and structured data, and a Playwright QA suite.",
  },
  {
    question: "Do I own the component code?",
    answer:
      "Yes. shadcn/ui copies components into your repository rather than installing them as a dependency, so you can edit or delete anything without a fork.",
  },
  {
    question: "How do I change the branding?",
    answer:
      "Edit src/lib/site.ts for names and navigation, and the design tokens in src/app/globals.css for colour, radius and typography. Both flow through every section.",
  },
  {
    question: "How is SEO handled?",
    answer:
      "Metadata is generated from a single config with canonical URLs, Open Graph and Twitter cards. Sitemap and robots routes are generated at build time, and JSON-LD is emitted for the organisation, site and this FAQ.",
  },
  {
    question: "What does the QA suite cover?",
    answer:
      "Playwright specs assert that every section renders, navigation anchors resolve, metadata and structured data are present, and the mobile menu works at a small viewport.",
  },
];

export function Faq() {
  return (
    <Section id="faq" className="bg-muted/30">
      <SectionHeading
        id="faq"
        eyebrow="FAQ"
        title="Questions, answered"
        description="Still unsure? Ask us anything before you commit."
      />

      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion>
          {faqItems.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <FaqJsonLd items={faqItems} />
    </Section>
  );
}
