import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Imagine Construction",
  description:
    "Book your free in-home consultation. Serving most of Massachusetts from Sterling, MA. Call (978) 660-3629.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
