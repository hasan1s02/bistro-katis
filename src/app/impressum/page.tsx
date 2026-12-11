import type { Metadata } from "next";
import { photoCredits } from "@/data/photos";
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
        {
          heading: "Bildnachweis",
          body: (
            <>
              <p>
                Die Fotos sind Beispielbilder von Wikimedia Commons und werden durch eigene Fotos des Restaurants ersetzt.
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-[13px] leading-snug text-muted">
                {photoCredits
                  .filter((c, i, all) => all.findIndex((x) => x.source === c.source) === i)
                  .map((c) => (
                  <li key={c.file}>
                    <a href={c.source} target="_blank" rel="noopener noreferrer">
                      {c.title}
                    </a>{" "}
                    · {c.author} · {c.license}
                  </li>
                ))}
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}
