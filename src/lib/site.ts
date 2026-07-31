export const siteConfig = {
  name: "Megaphone",
  tagline: "Marketing that actually carries",
  description:
    "Megaphone is a Next.js marketing site starter with SEO, ready-made sections, and a QA harness built in. Ship a landing page you can defend in a design review.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  locale: "en_US",
  twitter: "@megaphone",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  footer: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Changelog", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "Security", href: "#" },
      ],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Absolute URL helper — required for canonical tags, OG images, and sitemaps. */
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
