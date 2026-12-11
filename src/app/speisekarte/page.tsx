import type { Metadata } from "next";
import { MenuView } from "@/views/menu";

export const metadata: Metadata = { title: "Speisekarte" };

export default function Page() {
  return <MenuView />;
}
