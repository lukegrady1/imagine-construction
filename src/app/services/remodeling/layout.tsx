import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interior & Exterior Remodeling in Massachusetts | Imagine Construction",
  description:
    "Additions, basements, decks, siding, and more. Full-service interior and exterior remodeling throughout Massachusetts.",
};

export default function RemodelingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
