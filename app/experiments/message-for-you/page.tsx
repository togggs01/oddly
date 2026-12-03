import type { Metadata } from "next";
import MessageClient from "./MessageClient";

export const metadata: Metadata = {
  title: "A Message For You",
  description: "You didn't know you needed this. Here it is.",
};

export default function MessageForYouPage() {
  return <MessageClient />;
}
