import type { Metadata } from "next";
import DigitalExperimentsClient from "./DigitalExperimentsClient";

export const metadata: Metadata = {
  title: "Digital Experiments",
  description: "Interactive visual experiments. Particles, gravity, and generative art.",
};

export default function DigitalExperimentsPage() {
  return <DigitalExperimentsClient />;
}
