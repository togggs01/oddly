import type { Metadata } from "next";
import RandomDiscoveryClient from "./RandomDiscoveryClient";

export const metadata: Metadata = {
  title: "Random Discovery",
  description: "Strange facts, unexpected questions, and thoughts you didn't know you needed.",
};

export default function RandomDiscoveryPage() {
  return <RandomDiscoveryClient />;
}
