import {
  Accessibility,
  Gauge,
  Megaphone,
  Palette,
  Search,
  TestTubeDiagonal,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/section";

const features = [
  {
    icon: Search,
    title: "SEO wired in",
    body: "Metadata templates, canonical URLs, Open Graph and Twitter cards, JSON-LD, sitemap and robots — all generated from one config file.",
  },
  {
    icon: Palette,
    title: "shadcn/ui components",
    body: "Accessible primitives you own outright, themed with Tailwind CSS v4 tokens. Restyle without fighting a component library.",
  },
  {
    icon: TestTubeDiagonal,
    title: "QA harness",
    body: "Playwright smoke tests cover navigation, metadata, structured data and responsive layout, so a regression fails CI instead of shipping.",
  },
  {
    icon: Gauge,
    title: "Fast by default",
    body: "Server components, zero client JS on the landing path except where interaction demands it, and fonts self-hosted via next/font.",
  },
  {
    icon: Accessibility,
    title: "Accessible sections",
    body: "Skip link, labelled landmarks, visible focus rings and semantic headings — the boring work already done.",
  },
  {
    icon: Megaphone,
    title: "Sections you reorder",
    body: "Hero, logos, features, testimonials, pricing, FAQ and CTA ship as isolated components. Drop one in or delete it.",
  },
];

export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        id="features"
        eyebrow="Features"
        title="Everything a launch page needs"
        description="Opinionated where it saves you time, unopinionated everywhere else."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="h-full">
            <CardHeader>
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <CardTitle className="mt-4">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
