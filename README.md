# Bistro Katis · Demo-Website

Mobile-first Demo für **Bistro Katis**, Blissestraße 33, 10713 Berlin.
Türkisches Streetfood und asiatische Küche: Speisekarte, Öffnungszeiten, Reservierung, Lieferung über Wolt.

> Demo-Entwurf. Fotos, Preise, Telefonnummer, Öffnungszeiten und Rechtstexte sind Platzhalter.

## Seiten

| Pfad | Inhalt |
| --- | --- |
| `/` | Startseite: Hero, „Jetzt geöffnet“, Wolt/Anrufen/Route/Reservieren, Beliebt, Kategorien, Über uns, Galerie, Anfahrt |
| `/speisekarte/` | Speisekarte mit Suche, Kategorie-Chips (Scroll-Spy), Allergene, Gericht als Bottom Sheet |
| `/ueber-uns/` | Geschichte, Fakten, Drinnen/Draußen, Google-Bewertungen |
| `/kontakt/` | Karte, Öffnungszeiten (heute markiert), Reservierung per WhatsApp/Telefon, Wolt |
| `/impressum/`, `/datenschutz/` | Muster mit Platzhaltern |

Sprachen: Deutsch (Standard), English, Türkçe. Umschalten über das Menü oben rechts.

## Entwickeln

```bash
npm install
npm run dev
```

`npm run build` erzeugt eine statische Seite in `out/`. Bei jedem Push auf `main` veröffentlicht GitHub Actions sie auf GitHub Pages.

## Vor dem Livegang ersetzen

- `src/data/site.ts`: Telefonnummer, WhatsApp, Öffnungszeiten
- `src/data/menu.ts`: komplette Karte, Preise, Halal-/Allergen-Angaben
- Fotos: Beispielbilder von Wikimedia Commons (Nachweis im Impressum). Eigene Fotos mit gleichem Dateinamen nach `public/fotos/` legen (z. B. `doener-box.jpg`, `hero.jpg`) und `src/data/photo-credits.json` anpassen
- Logo (`src/components/shell.tsx`), Inhaber-Geschichte und echte Google-Bewertungen (`src/lib/i18n.tsx`)
- Impressum und Datenschutz (`src/app/impressum`, `src/app/datenschutz`) rechtlich prüfen lassen
- `robots: { index: false }` in `src/app/layout.tsx` entfernen, damit Google die Seite findet

## Technik

Next.js (App Router, statischer Export), TypeScript, Tailwind CSS. Keine Cookies, kein Tracking, Schrift lokal eingebunden.
