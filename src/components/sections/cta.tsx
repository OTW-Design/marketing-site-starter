import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Cta() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-title"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card px-6 py-14 text-center shadow-sm sm:px-12">
          <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Megaphone className="size-6" aria-hidden="true" />
          </span>

          <h2
            id="cta-title"
            className="mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Ready to make some noise?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
            Drop your email and we&apos;ll send the setup guide plus the launch
            checklist we use internally.
          </p>

          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            action="#"
            method="post"
          >
            <div className="flex-1 text-left">
              <Label htmlFor="cta-email" className="sr-only">
                Work email
              </Label>
              <Input
                id="cta-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
              />
            </div>
            <Button type="submit" size="lg">
              Send it over
            </Button>
          </form>

          <p className="mt-4 text-sm text-muted-foreground">
            One email. Unsubscribe whenever.
          </p>
        </div>
      </div>
    </section>
  );
}
