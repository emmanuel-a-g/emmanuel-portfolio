import { LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Github, Linkedin, Mail } from "lucide-react";

const socialItems = [
  {
    href: LINKS.github,
    label: "GitHub",
    icon: Github,
    external: true,
  },
  {
    href: LINKS.linkedin,
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: `mailto:${LINKS.email}`,
    label: "Email",
    icon: Mail,
    external: false,
  },
];

type SocialLinksProps = {
  className?: string;
  showLabels?: boolean;
};

export function SocialLinks({
  className,
  showLabels = false,
}: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socialItems.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={cn(
                "text-muted-foreground hover:border-copper/40 hover:text-foreground focus-visible:ring-ring border-border inline-flex items-center justify-center gap-2 rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none",
                showLabels ? "h-10 px-4 text-sm" : "size-11"
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {showLabels ? (
                <span>{item.label}</span>
              ) : (
                <span className="sr-only">{item.label}</span>
              )}
              {item.external ? (
                <span className="sr-only"> (opens in a new tab)</span>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
