import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "link";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  type = "button",
  onClick,
  fullWidth = false,
}: ButtonProps) {
  const base = "inline-flex items-center justify-center tracking-[0.02em] transition-all duration-200 font-body font-medium";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "h-14 px-8 text-base bg-brass text-bone rounded-[2px] hover:bg-brass-deep hover:tracking-[0.04em]",
    secondary:
      "h-14 px-8 text-base border border-ink text-ink rounded-[2px] hover:bg-ink hover:text-bone",
    link: "text-base text-brass relative group",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const classes = `${base} ${variants[variant]} ${widthClass} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {variant === "link" && (
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brass transition-all duration-300 group-hover:w-full" />
        )}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {variant === "link" && (
        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brass transition-all duration-300 group-hover:w-full" />
      )}
    </button>
  );
}
