import type { Metadata } from "next";
import ExploreClient from "./ExploreClient";

export const metadata: Metadata = {
  title: "Explore",
  description: "Browse all ODDLY experiments. Pick your curiosity.",
};

export default function ExplorePage() {
  return <ExploreClient />;
}
