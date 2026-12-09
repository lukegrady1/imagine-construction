interface SectionEyebrowProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
  center?: boolean;
}

export function SectionEyebrow({ children, className = "", light = false, center = false }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-2 ${center ? "justify-center" : ""} ${className}`}>
      <span className={`inline-block h-2 w-2 rounded-full ${light ? "bg-sky" : "bg-brass"}`} />
      <span className={`eyebrow ${light ? "text-sky" : "text-sky-deep"}`}>{children}</span>
    </div>
  );
}
