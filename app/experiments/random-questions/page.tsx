import type { Metadata } from "next";
import RandomQuestionsClient from "./RandomQuestionsClient";

export const metadata: Metadata = {
  title: "Random Questions",
  description: "Questions for conversations you haven't had yet.",
};

export default function RandomQuestionsPage() {
  return <RandomQuestionsClient />;
}
