import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply — Colorado Springs School of Technology",
  description:
    "Interest form for the 2027–2028 school year at Colorado Springs School of Technology. Tuition is free.",
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
