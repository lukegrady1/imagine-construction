"use client";

interface PhoneLinkProps {
  className?: string;
  children?: React.ReactNode;
}

export function PhoneLink({ className = "", children }: PhoneLinkProps) {
  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "phone_call_click", {
        event_category: "contact",
        event_label: "(978) 660-3629",
      });
    }
  };

  return (
    <a
      href="tel:9786603629"
      onClick={handleClick}
      className={className}
    >
      {children || "(978) 660-3629"}
    </a>
  );
}
