import { Megaphone } from "lucide-react";

const companies = ["Northwind", "Acme", "Globex", "Initech", "Umbrella", "Hooli"];

export function Logos() {
  return (
    <section aria-labelledby="logos-title" className="border-b border-border/60 py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2
          id="logos-title"
          className="text-center text-sm font-medium tracking-wide text-muted-foreground uppercase"
        >
          Trusted by teams that ship
        </h2>
        <ul className="mt-8 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <li
              key={company}
              className="flex items-center gap-2 text-muted-foreground/70"
            >
              <Megaphone className="size-4" aria-hidden="true" />
              <span className="text-base font-semibold tracking-tight">
                {company}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
