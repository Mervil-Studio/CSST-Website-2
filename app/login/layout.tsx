import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal — Colorado Springs School of Technology",
  description: "The CSST student and partner portal is in development.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
