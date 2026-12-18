import { Heart } from "lucide-react";
import { SocialLinks } from "@/components/social-links";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xl font-bold tracking-tight uppercase">
            Emmanuel Garcia
          </p>
          <p className="text-muted-foreground mt-1 text-sm">
            Full stack software developer · El Paso, TX
          </p>
          <ul className="mt-4 flex flex-wrap gap-4 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-display focus-visible:ring-ring rounded-sm focus-visible:ring-2 focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <SocialLinks />
        <div className="text-muted-foreground space-y-2 text-sm md:text-right">
          <p className="flex items-center gap-1 md:justify-end">
            Built with{" "}
            <Heart className="text-display size-4" aria-hidden="true" />
            <span className="sr-only">love</span> by Emmanuel Garcia
          </p>
          <p>© {year} Emmanuel Garcia. All rights reserved.</p>
          <a
            href="#hero"
            className="text-foreground hover:text-display focus-visible:ring-ring inline-flex min-h-11 items-center font-medium focus-visible:ring-2 focus-visible:outline-none"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
