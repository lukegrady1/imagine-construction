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
  const base = "inline-flex items-center justify-center transition-all duration-200 font-body font-bold";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "h-14 px-8 text-base bg-brass text-ink rounded-full shadow-[0_6px_20px_-8px_rgba(247,148,29,0.7)] hover:bg-[#FFA53A] hover:-translate-y-0.5",
    secondary:
      "h-14 px-8 text-base border-2 border-ink text-ink rounded-full hover:bg-ink hover:text-bone",
    link: "text-base text-brass-deep relative group",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const classes = `${base} ${variants[variant]} ${widthClass} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {variant === "link" && (
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full" />
        )}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {variant === "link" && (
        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full" />
      )}
    </button>
  );
}
