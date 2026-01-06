import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investor Pitch Deck | CodersHive",
  description:
    "Download the CodersHive investor pitch deck. Learn about our 4-pillar approach to helping Indian businesses expand globally - Incorporation, Payments, Infrastructure, and Marketing.",
  keywords: [
    "CodersHive pitch deck",
    "startup pitch deck",
    "investor presentation",
    "global expansion India",
    "international business India",
  ],
};

export default function PitchDeckLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
