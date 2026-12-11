import type { Metadata } from "next";
import { VisitView } from "@/views/visit";

export const metadata: Metadata = { title: "Besuch & Kontakt" };

export default function Page() {
  return <VisitView />;
}
