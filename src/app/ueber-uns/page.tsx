import type { Metadata } from "next";
import { AboutView } from "@/views/about";

export const metadata: Metadata = { title: "Über uns & Ambiente" };

export default function Page() {
  return <AboutView />;
}
