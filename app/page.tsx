import type { Metadata } from "next";
import HeroSection from "@/components/homepage/HeroSection";
import FeaturedExperiment from "@/components/homepage/FeaturedExperiment";
import ExploreSection from "@/components/homepage/ExploreSection";
import RandomDiscoverySection from "@/components/homepage/RandomDiscoverySection";

export const metadata: Metadata = {
  title: "ODDLY — A little strange. A little unexpected.",
  description:
    "A collection of unexpected digital experiences, curious experiments, and things you didn't know you needed to discover.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedExperiment />
      <ExploreSection />
      <RandomDiscoverySection />
    </>
  );
}
