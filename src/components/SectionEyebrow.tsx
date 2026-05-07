interface SectionEyebrowProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function SectionEyebrow({ children, className = "", light = false }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`eyebrow ${light ? "text-bone/70" : "text-stone"}`}>
        {children}
      </span>
      <span
        className={`inline-block w-6 border-t ${
          light ? "border-bone/30" : "border-hairline"
        } align-middle`}
      />
    </div>
  );
}
