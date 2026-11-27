import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md";
  variant?: "primary" | "secondary" | "tertiary";
  href?: string;
};

export default function Button({
  children,
  href,
  className = "",
  type = "button",
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  const sizeClasses =
    size === "sm" ? "!py-1 !px-3 text-sm" : "!py-2 !px-4 text-base";

  const variantClasses =
    variant === "tertiary"
      ? "bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--bg-2)]"
      : variant === "secondary"
        ? "bg-transparent text-[var(--text)] hover:border-[var(--text-3)]"
        : "bg-[var(--accent)] text-[var(--bg)] hover:border-[var(--text-2)]";

  const btnClasses = `inline-flex items-center justify-center rounded border border-[var(--line)] no-underline cursor-pointer ${sizeClasses} ${variantClasses} ${className}`;

  return href ? (
    <Link href={href} className={btnClasses}>
      {children}
    </Link>
  ) : (
    <button type={type} className={btnClasses} {...props}>
      {children}
    </button>
  );
}
