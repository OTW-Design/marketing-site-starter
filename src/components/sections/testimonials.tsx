import { Megaphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/section";

const testimonials = [
  {
    quote:
      "We replaced a three-week landing page project with an afternoon. The SEO defaults alone paid for the switch.",
    name: "Dana Whitfield",
    role: "Head of Growth, Northwind",
  },
  {
    quote:
      "The Playwright suite caught a broken canonical tag before it ever reached production. That never used to happen.",
    name: "Marco Ibarra",
    role: "Staff Engineer, Globex",
  },
  {
    quote:
      "It looks like a design team built it, and I can still read every line of the component code.",
    name: "Priya Raman",
    role: "Founder, Initech",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-muted/30">
      <SectionHeading
        id="testimonials"
        eyebrow="Testimonials"
        title="Loud where it counts"
        description="What teams say after their first launch on the starter."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name} className="h-full">
            <CardContent className="h-full">
              <figure className="flex h-full flex-col gap-6">
                <Megaphone
                  className="size-6 text-primary/60"
                  aria-hidden="true"
                />
                <blockquote className="text-base text-pretty">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-auto">
                  <div className="text-sm font-semibold">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </figcaption>
              </figure>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
