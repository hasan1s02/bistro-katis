import type { Metadata } from "next";
import { LegalView } from "@/views/legal";

export const metadata: Metadata = { title: "Datenschutz" };

export default function Page() {
  return (
    <LegalView
      title="Datenschutzerklärung"
      sections={[
        {
          heading: "1. Verantwortlicher",
          body: "Bistro Katis, Inhaber: [Vor- und Nachname], Blissestraße 33, 10713 Berlin. Telefon: +49 30 [Telefonnummer], E-Mail: [E-Mail-Adresse].",
        },
        {
          heading: "2. Hosting und Server-Logfiles",
          body: "Diese Website wird bei [Hosting-Anbieter] betrieben. Beim Aufruf der Seiten werden technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit sowie Browsertyp verarbeitet, um die Website sicher bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Die Logfiles werden nach [Anzahl] Tagen gelöscht.",
        },
        {
          heading: "3. Cookies und Analyse",
          body: "Wir verwenden keine Cookies, keine Analyse- oder Marketing-Tools und kein Tracking. Deine Sprachauswahl wird nur lokal in deinem Browser gespeichert (Local Storage) und nicht an uns übertragen.",
        },
        {
          heading: "4. Kontakt per Telefon oder WhatsApp",
          body: "Wenn du uns anrufst oder per WhatsApp schreibst, verarbeiten wir deine Angaben, um deine Anfrage oder Reservierung zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). WhatsApp ist ein Dienst der WhatsApp Ireland Limited; dabei gelten zusätzlich deren Datenschutzbestimmungen.",
        },
        {
          heading: "5. Externe Links: Google Maps und Wolt",
          body: "Unsere Website verlinkt auf Google Maps und Wolt. Daten werden erst übertragen, wenn du einen dieser Links öffnest. Dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.",
        },
        {
          heading: "6. Schriftarten",
          body: "Die verwendeten Schriftarten werden lokal von unserem Server geladen. Es findet keine Verbindung zu Servern von Google statt.",
        },
        {
          heading: "7. Deine Rechte",
          body: "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit.",
        },
        { heading: "Stand", body: "[Datum]" },
      ]}
    />
  );
}
