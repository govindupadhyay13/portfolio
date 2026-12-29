import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--color-lime)] text-[#080D0B] font-semibold hover:bg-[#d6fa85] active:scale-[0.98] shadow-[0_0_24px_rgba(199,243,107,0.2)]",
  secondary:
    "bg-[var(--color-surface-raised)] text-[var(--color-text)] border border-white/15 hover:border-[var(--color-lime)]/60 hover:text-[var(--color-lime)] active:scale-[0.98]",
  ghost:
    "bg-transparent text-[var(--color-muted)] border border-white/10 hover:text-[var(--color-text)] hover:border-white/25",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ActionLink({
  variant = "secondary",
  className = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <a
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
