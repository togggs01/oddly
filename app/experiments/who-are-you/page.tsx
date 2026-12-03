import type { Metadata } from "next";
import WhoAreYouClient from "./WhoAreYouClient";

export const metadata: Metadata = {
  title: "Who Are You, Really?",
  description: "Seven unusual questions. One unexpectedly accurate result.",
};

export default function WhoAreYouPage() {
  return <WhoAreYouClient />;
}
