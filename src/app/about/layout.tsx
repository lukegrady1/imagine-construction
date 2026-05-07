import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Imagine Construction",
  description:
    "A small Massachusetts remodeling crew with a long memory for detail. Learn about our story, values, and the team behind Imagine Construction.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
