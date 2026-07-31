import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-primary)/12%,transparent_70%)]"
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="gap-1.5">
            <Megaphone className="size-3.5" aria-hidden="true" />
            New — v1.0 is live
          </Badge>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {siteConfig.tagline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" render={<Link href="#cta" />}>
              Get started free
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="#features" />}
            >
              See what&apos;s inside
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required · Deploy in under a minute
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-border/60 bg-card p-2 shadow-sm">
            <div className="flex aspect-[16/9] items-center justify-center rounded-xl bg-gradient-to-br from-muted to-muted/40">
              <Megaphone
                className="size-16 text-muted-foreground/40"
                aria-hidden="true"
              />
              <span className="sr-only">Product screenshot placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
