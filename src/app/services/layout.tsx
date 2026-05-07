import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Imagine Construction",
  description:
    "Kitchen remodels, bathroom renovations, and interior & exterior remodeling throughout Massachusetts. See what Imagine Construction can build for you.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
