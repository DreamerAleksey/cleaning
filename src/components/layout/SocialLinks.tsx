import { socialIcons } from "@/components/ui/icons";
import { socials } from "@/lib/content";

type SocialLinksProps = {
  tone?: "light" | "dark";
  className?: string;
};

const tones = {
  light:
    "bg-white/10 text-white hover:bg-[var(--color-accent)] hover:text-[var(--color-ink)]",
  dark: "bg-[var(--color-brand)] text-white hover:bg-[var(--color-accent)] hover:text-[var(--color-ink)]",
} as const;

export function SocialLinks({ tone = "light", className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map((social) => {
        const Icon = socialIcons[social.id];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition duration-300 hover:-translate-y-0.5 ${tones[tone]}`}
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
