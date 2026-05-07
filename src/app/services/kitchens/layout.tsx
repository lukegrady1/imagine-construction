import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kitchen Remodeling in Central Massachusetts | Imagine Construction",
  description:
    "Custom kitchen design and full remodels in central MA. Cabinetry, countertops, tile, lighting, and layout reconfiguration. Free consultations.",
};

export default function KitchensLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
