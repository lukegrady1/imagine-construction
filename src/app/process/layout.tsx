import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Process | Imagine Construction",
  description:
    "From free consultation to final walkthrough — see the five steps of working with Imagine Construction on your kitchen or bathroom remodel.",
};

export default function ProcessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
