import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Order inquiry",
  description: "Request a tea order. Colin confirms stock and shipping before anything is packed.",
};

export default function OrderLayout({ children }: { children: ReactNode }) {
  return children;
}
