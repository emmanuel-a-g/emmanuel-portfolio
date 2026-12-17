import { Heart } from "lucide-react";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-tight">
            Emmanuel Garcia
          </p>
          <p className="text-muted-foreground mt-1 text-sm">
            Full stack software developer
          </p>
        </div>

        <SocialLinks />

        <div className="text-muted-foreground space-y-2 text-sm md:text-right">
          <p className="flex items-center gap-1 md:justify-end">
            Built with{" "}
            <Heart className="text-copper size-4" aria-hidden="true" />
            <span className="sr-only">love</span> by Emmanuel Garcia
          </p>
          <p>© {currentYear} Emmanuel Garcia. All rights reserved.</p>
          <a
            href="#hero"
            className="text-foreground hover:text-copper focus-visible:ring-ring inline-flex rounded-full pt-1 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
