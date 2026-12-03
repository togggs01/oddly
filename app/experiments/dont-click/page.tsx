import type { Metadata } from "next";
import DontClickClient from "./DontClickClient";

export const metadata: Metadata = {
  title: "Don't Click This",
  description: "Whatever you do, don't click this button.",
};

export default function DontClickPage() {
  return <DontClickClient />;
}
