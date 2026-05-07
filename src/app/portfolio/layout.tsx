import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Before & After Remodels | Imagine Construction",
  description:
    "See the transformations. Drag the divider on any project to compare before and after. Kitchen and bathroom remodels in central Massachusetts.",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
