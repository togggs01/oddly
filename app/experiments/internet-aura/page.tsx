import type { Metadata } from "next";
import InternetAuraClient from "./InternetAuraClient";

export const metadata: Metadata = {
  title: "Your Internet Aura",
  description: "Answer 10 questions. Discover your internet aura.",
};

export default function InternetAuraPage() {
  return <InternetAuraClient />;
}
