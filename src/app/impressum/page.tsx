import type { Metadata } from "next";
import { LegalView } from "@/views/legal";

export const metadata: Metadata = { title: "Impressum" };

export default function Page() {
  return (
    <LegalView
      title="Impressum"
      sections={[
        {
          heading: "Angaben gemäß § 5 DDG",
          body: (
            <>
              Bistro Katis
              <br />
              Inhaber: [Vor- und Nachname]
              <br />
              Blissestraße 33
              <br />
              10713 Berlin
            </>
          ),
        },
        {
          heading: "Kontakt",
          body: (
            <>
              Telefon: +49 30 [Telefonnummer]
              <br />
              E-Mail: [E-Mail-Adresse]
            </>
          ),
        },
        {
          heading: "Umsatzsteuer-ID",
          body: "Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: [USt-IdNr.]",
        },
        {
          heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
          body: (
            <>
              [Vor- und Nachname]
              <br />
              Anschrift wie oben
            </>
          ),
        },
        {
          heading: "Verbraucherstreitbeilegung",
          body: "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        },
        { heading: "Bildnachweis", body: "Fotos: [Quelle bzw. Fotograf angeben]" },
      ]}
    />
  );
}
