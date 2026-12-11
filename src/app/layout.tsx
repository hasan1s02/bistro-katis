import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { BottomBar, Footer, Header } from "@/components/shell";
import { DishSheetProvider } from "@/components/dish-sheet";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

// next/font downloads the font at build time and serves it from this site,
// so visitors never connect to Google (matches the Datenschutz text).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bistro Katis · Türkisches Streetfood & asiatische Küche in Berlin",
    template: "%s · Bistro Katis",
  },
  description:
    "Döner, Lahmacun, Falafel und Wok-Nudeln in Berlin-Wilmersdorf. Speisekarte, Öffnungszeiten, Reservierung und Lieferung über Wolt.",
  // Demo draft: keep it out of search engines until the owners approve it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={jakarta.variable}>
      <body>
        <LangProvider>
          <DishSheetProvider>
            <div className="relative mx-auto min-h-dvh max-w-[560px] bg-white md:shadow-[0_0_40px_rgba(0,0,0,0.06)]">
              <Header />
              <main>{children}</main>
              <Footer />
              <BottomBar />
            </div>
          </DishSheetProvider>
        </LangProvider>
      </body>
    </html>
  );
}
