import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bathroom Remodeling in Central Massachusetts | Imagine Construction",
  description:
    "Complete bathroom renovations in central MA. Showers, tile, vanities, plumbing, and accessibility. Free in-home consultations.",
};

export default function BathroomsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
