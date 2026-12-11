import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { ArrowRightIcon } from "@/components/ui/icons";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-brand)] text-white shadow-[0_10px_30px_-12px_rgba(63,74,56,0.7)] hover:bg-[var(--color-brand-strong)] hover:shadow-[0_14px_34px_-12px_rgba(63,74,56,0.85)]",
  secondary:
    "bg-[var(--color-card)] text-[var(--color-ink)] border border-[var(--color-ink)]/12 hover:border-[var(--color-ink)]/30 hover:bg-white",
  ghost:
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-ink)]/20 hover:bg-[var(--color-ink)]/5",
  light:
    "bg-[var(--color-card)] text-[var(--color-brand-strong)] hover:bg-white",
};

const arrowTones: Record<Variant, string> = {
  primary: "bg-white/15",
  secondary: "bg-[var(--color-brand)] text-white",
  ghost: "bg-[var(--color-ink)]/8",
  light: "bg-[var(--color-brand)] text-white",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    children,
    variant = "primary",
    withArrow = false,
    className = "",
    ...rest
  } = props;
  const classes = [
    "group/btn inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]",
    withArrow ? "py-1.5 pl-6 pr-1.5" : "px-6 py-3",
    variants[variant],
    className,
  ].join(" ");

  const content = (
    <>
      {children}
      {withArrow ? (
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full transition duration-300 group-hover/btn:translate-x-0.5 ${arrowTones[variant]}`}
        >
          <ArrowRightIcon className="h-4 w-4 transition duration-300 group-hover/btn:-rotate-45" />
        </span>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as Omit<ComponentProps<"button">, "className" | "children">)}
    >
      {content}
    </button>
  );
}
