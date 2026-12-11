"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { L, Lang } from "@/data/menu";

const de = {
  tagline: "Türkisches Streetfood trifft asiatische Küche – mitten in Wilmersdorf.",
  footerTagline: "Türkisches Streetfood & asiatische Küche in Berlin-Wilmersdorf.",
  reviews: "Bewertungen",
  orderWolt: "Bei Wolt bestellen",
  call: "Anrufen",
  route: "Route",
  reserve: "Reservieren",
  menu: "Menü",
  chipTerrace: "Terrasse mit Blumen",
  chipReserve: "Reservierung möglich",
  chipDelivery: "Lieferung über Wolt",
  popularTitle: "Beliebt bei unseren Gästen",
  all: "Alle",
  whatTitle: "Was darf’s sein?",
  fullMenu: "Ganze Speisekarte ansehen",
  aboutKicker: "Über uns",
  aboutTeaserTitle: "Ein Bistro für die Nachbarschaft",
  aboutTeaser:
    "Bei uns stehen Dönerspieß und Wok in derselben Küche. Drinnen rote Backsteinwände und karierte Tischdecken, draußen eine Terrasse voller Blumen.",
  moreAbout: "Mehr über uns",
  insideOutside: "Drinnen & draußen",
  findUs: "So findest du uns",
  nearTransit: "Nähe",
  today: "Heute",
  allHours: "Alle Öffnungszeiten",
  openNow: "Jetzt geöffnet",
  until: "bis",
  closedNow: "Geschlossen",
  opensAt: "öffnet um",
  opensTomorrow: "öffnet morgen um",
  closedToday: "Heute geschlossen",

  navHome: "Startseite",
  navMenu: "Speisekarte",
  navAbout: "Über uns & Ambiente",
  navAboutShort: "Über uns",
  navVisit: "Besuch & Kontakt",
  openMenu: "Menü öffnen",
  closeMenu: "Menü schließen",
  language: "Sprache",
  switchLanguage: "Sprache wechseln, aktuell Deutsch",
  imprint: "Impressum",
  privacy: "Datenschutz",
  pages: "Seiten",
  legal: "Rechtliches",
  quickAccess: "Schnellzugriff",
  tel: "Tel.",
  demoNote: "Demo-Entwurf · Fotos, Preise und Zeiten sind Platzhalter",
  deliveryNote: "Lieferung über Wolt",

  menuTitle: "Speisekarte",
  menuIntro: "Döner, Wok und mehr – frisch zubereitet. Tippe auf ein Gericht für Details.",
  search: "Gericht suchen",
  clearSearch: "Suche löschen",
  categories: "Kategorien",
  popular: "Beliebt",
  noResults: "Kein Gericht gefunden",
  noResultsHint: "Versuch es mit einem anderen Wort, z. B. „Döner“ oder „vegan“.",
  results: "Treffer",
  allergens: "Allergene",
  allergenNote: "Bei Fragen hilft unser Team gern. Preise inkl. MwSt.",
  photo: "Foto",

  close: "Schließen",
  inRestaurant: "Im Restaurant? Bestell direkt bei unserem Team.",
  spicyOnRequest: "Scharf auf Wunsch",

  aboutTitle: "Döner-Grill und Wok unter einem Dach",
  storyKicker: "Unsere Geschichte",
  story1:
    "Bistro Katis ist ein Nachbarschaftsbistro in Wilmersdorf. Auf unserer Karte stehen türkische Klassiker wie Döner, Lahmacun und Pide direkt neben Gerichten aus dem Wok – von Frühlingsrollen bis zu gebratenen Nudeln mit knuspriger Ente.",
  story2: "Frisch zubereitet, zu fairen Preisen – zum Hiersitzen, zum Mitnehmen oder per Lieferung über Wolt.",
  storyPlaceholder:
    "Platzhalter: Hier die Geschichte der Inhaber ergänzen – seit wann es Katis gibt, wer dahintersteht und was ihnen wichtig ist.",
  fact1: "Türkisch & Asiatisch",
  fact1Sub: "Zwei Küchen, eine Karte",
  fact2: "Über 180 Gerichte",
  fact2Sub: "Von Salat bis Wok",
  fact3: "Blumenterrasse",
  fact3Sub: "Bei gutem Wetter geöffnet",
  fact4: "4,4 ★ bei Google",
  fact4Sub: "233 Bewertungen",
  inside: "Drinnen",
  insideText: "Rote Backsteinwände, kleine Tische mit karierten Decken und ein bisschen Festtagsdeko.",
  outside: "Draußen",
  outsideText: "Unsere Terrasse mit Blumen und Pflanzen – im Sommer der schönste Platz im Kiez.",
  guestsSay: "Das sagen unsere Gäste",
  googleReviews: "Google-Bewertungen",
  reviewPlaceholder: "[Hier eine echte Google-Bewertung einfügen, ca. 2–3 Sätze.]",
  allReviews: "Alle Bewertungen auf Google",
  fiveStars: "5 von 5 Sternen",
  hungry: "Hunger bekommen?",
  hungryText: "Komm vorbei oder lass dir dein Essen nach Hause bringen.",

  visitTitle: "Besuch & Kontakt",
  planRoute: "Route planen",
  hoursTitle: "Öffnungszeiten",
  day: "Tag",
  time: "Uhrzeit",
  closed: "Geschlossen",
  hoursNote: "Platzhalter – bitte durch die echten Öffnungszeiten ersetzen. An Feiertagen können die Zeiten abweichen.",
  reserveTitle: "Reservieren & Kontakt",
  reserveText: "Reserviere einen Tisch telefonisch oder per WhatsApp – wir melden uns schnell zurück.",
  reserveWhatsapp: "Per WhatsApp reservieren",
  terraceTitle: "Unsere Terrasse",
  terraceText: "Bei gutem Wetter sitzt du draußen zwischen Blumen und Pflanzen.",
  homeTitle: "Lieber zu Hause essen?",
  homeText: "Wir liefern über Wolt – die ganze Karte, direkt zu dir.",
  back: "Zurück",
  legalNote: "Rechtstexte sind nur auf Deutsch verbindlich.",

  photoLabels: {
    hero: "Döner & Wok-Nudeln am Tisch",
    brick: "Backsteinwand & karierte Tische",
    room: "Gastraum",
    terrace: "Terrasse",
    deco: "Deko",
    tables: "Tische",
    flowers: "Blumen",
    map: "Karte",
  },
  slideshow: { region: "Eindrücke aus dem Bistro", slide: "Bild {n} von {total}", pause: "Bilder anhalten", play: "Bilder abspielen" },
  weekdays: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  tags: { vegan: "Vegan", vegetarisch: "Vegetarisch", scharf: "Scharf", halal: "Halal" },
};

export type Dict = typeof de;

const en: Dict = {
  tagline: "Turkish street food meets Asian kitchen – right in Wilmersdorf.",
  footerTagline: "Turkish street food & Asian kitchen in Berlin-Wilmersdorf.",
  reviews: "reviews",
  orderWolt: "Order on Wolt",
  call: "Call",
  route: "Directions",
  reserve: "Reserve",
  menu: "Menu",
  chipTerrace: "Terrace with flowers",
  chipReserve: "Reservations welcome",
  chipDelivery: "Delivery via Wolt",
  popularTitle: "Guest favourites",
  all: "All",
  whatTitle: "What are you craving?",
  fullMenu: "See the full menu",
  aboutKicker: "About us",
  aboutTeaserTitle: "A bistro for the neighbourhood",
  aboutTeaser:
    "Here the döner spit and the wok share one kitchen. Inside: red brick walls and checkered tablecloths. Outside: a terrace full of flowers.",
  moreAbout: "More about us",
  insideOutside: "Inside & outside",
  findUs: "How to find us",
  nearTransit: "Near",
  today: "Today",
  allHours: "All opening hours",
  openNow: "Open now",
  until: "until",
  closedNow: "Closed",
  opensAt: "opens at",
  opensTomorrow: "opens tomorrow at",
  closedToday: "Closed today",

  navHome: "Home",
  navMenu: "Menu",
  navAbout: "About & ambience",
  navAboutShort: "About us",
  navVisit: "Visit & contact",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  language: "Language",
  switchLanguage: "Change language, currently English",
  imprint: "Imprint",
  privacy: "Privacy",
  pages: "Pages",
  legal: "Legal",
  quickAccess: "Quick access",
  tel: "Tel.",
  demoNote: "Demo draft · photos, prices and hours are placeholders",
  deliveryNote: "Delivery via Wolt",

  menuTitle: "Menu",
  menuIntro: "Döner, wok and more – freshly made. Tap a dish for details.",
  search: "Search dishes",
  clearSearch: "Clear search",
  categories: "Categories",
  popular: "Popular",
  noResults: "No dish found",
  noResultsHint: "Try another word, e.g. “döner” or “vegan”.",
  results: "results",
  allergens: "Allergens",
  allergenNote: "Our team is happy to help with any questions. Prices incl. VAT.",
  photo: "Photo",

  close: "Close",
  inRestaurant: "At the restaurant? Just order with our team.",
  spicyOnRequest: "Spicy on request",

  aboutTitle: "Döner grill and wok under one roof",
  storyKicker: "Our story",
  story1:
    "Bistro Katis is a neighbourhood bistro in Wilmersdorf. Our menu puts Turkish classics like döner, lahmacun and pide right next to dishes from the wok – from spring rolls to fried noodles with crispy duck.",
  story2: "Freshly made at fair prices – to eat in, take away or get delivered via Wolt.",
  storyPlaceholder:
    "Placeholder: add the owners’ story here – how long Katis has been around, who runs it and what matters to them.",
  fact1: "Turkish & Asian",
  fact1Sub: "Two kitchens, one menu",
  fact2: "180+ dishes",
  fact2Sub: "From salads to wok",
  fact3: "Flower terrace",
  fact3Sub: "Open in good weather",
  fact4: "4.4 ★ on Google",
  fact4Sub: "233 reviews",
  inside: "Inside",
  insideText: "Red brick walls, small tables with checkered cloths and a touch of festive decoration.",
  outside: "Outside",
  outsideText: "Our terrace with flowers and plants – the nicest spot in the neighbourhood in summer.",
  guestsSay: "What our guests say",
  googleReviews: "Google reviews",
  reviewPlaceholder: "[Insert a real Google review here, about 2–3 sentences.]",
  allReviews: "All reviews on Google",
  fiveStars: "5 out of 5 stars",
  hungry: "Feeling hungry?",
  hungryText: "Drop by or have your food delivered to your door.",

  visitTitle: "Visit & contact",
  planRoute: "Get directions",
  hoursTitle: "Opening hours",
  day: "Day",
  time: "Hours",
  closed: "Closed",
  hoursNote: "Placeholder – replace with the real opening hours. Hours may differ on public holidays.",
  reserveTitle: "Reservations & contact",
  reserveText: "Book a table by phone or WhatsApp – we’ll get back to you quickly.",
  reserveWhatsapp: "Reserve via WhatsApp",
  terraceTitle: "Our terrace",
  terraceText: "In good weather you sit outside among flowers and plants.",
  homeTitle: "Rather eat at home?",
  homeText: "We deliver via Wolt – the whole menu, straight to you.",
  back: "Back",
  legalNote: "Legal texts are binding in German only.",

  photoLabels: {
    hero: "Döner & wok noodles on the table",
    brick: "Brick wall & checkered tables",
    room: "Dining room",
    terrace: "Terrace",
    deco: "Decoration",
    tables: "Tables",
    flowers: "Flowers",
    map: "Map",
  },
  slideshow: { region: "A look inside the bistro", slide: "Photo {n} of {total}", pause: "Pause photos", play: "Play photos" },
  weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  tags: { vegan: "Vegan", vegetarisch: "Vegetarian", scharf: "Spicy", halal: "Halal" },
};

const tr: Dict = {
  tagline: "Türk sokak lezzetleri Asya mutfağıyla buluşuyor – Wilmersdorf’un tam ortasında.",
  footerTagline: "Berlin-Wilmersdorf’ta Türk sokak lezzetleri & Asya mutfağı.",
  reviews: "değerlendirme",
  orderWolt: "Wolt’tan sipariş ver",
  call: "Ara",
  route: "Yol tarifi",
  reserve: "Rezervasyon",
  menu: "Menü",
  chipTerrace: "Çiçekli teras",
  chipReserve: "Rezervasyon yapılır",
  chipDelivery: "Wolt ile teslimat",
  popularTitle: "Misafirlerimizin favorileri",
  all: "Tümü",
  whatTitle: "Canın ne çekiyor?",
  fullMenu: "Tüm menüyü gör",
  aboutKicker: "Hakkımızda",
  aboutTeaserTitle: "Mahallenin bistrosu",
  aboutTeaser:
    "Bizde döner şişi ve wok aynı mutfakta. İçeride kırmızı tuğla duvarlar ve kareli masa örtüleri, dışarıda çiçeklerle dolu bir teras.",
  moreAbout: "Hakkımızda daha fazlası",
  insideOutside: "İçeride & dışarıda",
  findUs: "Bize nasıl ulaşırsın",
  nearTransit: "Yakını:",
  today: "Bugün",
  allHours: "Tüm çalışma saatleri",
  openNow: "Şu an açık",
  until: "kapanış",
  closedNow: "Kapalı",
  opensAt: "açılış",
  opensTomorrow: "yarın açılış",
  closedToday: "Bugün kapalı",

  navHome: "Ana sayfa",
  navMenu: "Menü",
  navAbout: "Hakkımızda & ortam",
  navAboutShort: "Hakkımızda",
  navVisit: "Ziyaret & iletişim",
  openMenu: "Menüyü aç",
  closeMenu: "Menüyü kapat",
  language: "Dil",
  switchLanguage: "Dili değiştir, şu an Türkçe",
  imprint: "Künye",
  privacy: "Gizlilik",
  pages: "Sayfalar",
  legal: "Yasal",
  quickAccess: "Hızlı erişim",
  tel: "Tel.",
  demoNote: "Demo taslak · fotoğraflar, fiyatlar ve saatler yer tutucudur",
  deliveryNote: "Wolt ile teslimat",

  menuTitle: "Menü",
  menuIntro: "Döner, wok ve daha fazlası – taze hazırlanır. Detaylar için bir yemeğe dokun.",
  search: "Yemek ara",
  clearSearch: "Aramayı temizle",
  categories: "Kategoriler",
  popular: "Popüler",
  noResults: "Yemek bulunamadı",
  noResultsHint: "Başka bir kelime dene, ör. “döner” veya “vegan”.",
  results: "sonuç",
  allergens: "Alerjenler",
  allergenNote: "Sorularında ekibimiz memnuniyetle yardımcı olur. Fiyatlara KDV dahildir.",
  photo: "Fotoğraf",

  close: "Kapat",
  inRestaurant: "Restoranda mısın? Siparişini doğrudan ekibimize ver.",
  spicyOnRequest: "İsteğe göre acılı",

  aboutTitle: "Döner ocağı ve wok aynı çatı altında",
  storyKicker: "Hikâyemiz",
  story1:
    "Bistro Katis, Wilmersdorf’ta bir mahalle bistrosu. Menümüzde döner, lahmacun ve pide gibi Türk klasikleri, bahar böreğinden çıtır ördekli eriştelere kadar wok yemeklerinin hemen yanında.",
  story2: "Taze hazırlanır, uygun fiyatlıdır – burada otur, paket al ya da Wolt ile eve getirt.",
  storyPlaceholder:
    "Yer tutucu: Buraya işletme sahiplerinin hikâyesi gelecek – Katis ne zamandan beri var, arkasında kim var, onlar için ne önemli.",
  fact1: "Türk & Asya",
  fact1Sub: "İki mutfak, tek menü",
  fact2: "180’den fazla yemek",
  fact2Sub: "Salatadan woka",
  fact3: "Çiçekli teras",
  fact3Sub: "Hava güzelken açık",
  fact4: "Google’da 4,4 ★",
  fact4Sub: "233 değerlendirme",
  inside: "İçeride",
  insideText: "Kırmızı tuğla duvarlar, kareli örtülü küçük masalar ve biraz da bayram süsü.",
  outside: "Dışarıda",
  outsideText: "Çiçekli ve yeşillikli terasımız – yazın mahallenin en güzel köşesi.",
  guestsSay: "Misafirlerimiz ne diyor",
  googleReviews: "Google değerlendirmesi",
  reviewPlaceholder: "[Buraya gerçek bir Google yorumu ekle, 2–3 cümle.]",
  allReviews: "Tüm yorumlar Google’da",
  fiveStars: "5 üzerinden 5 yıldız",
  hungry: "Acıktın mı?",
  hungryText: "Uğra ya da yemeğini kapına getirtelim.",

  visitTitle: "Ziyaret & iletişim",
  planRoute: "Yol tarifi al",
  hoursTitle: "Çalışma saatleri",
  day: "Gün",
  time: "Saat",
  closed: "Kapalı",
  hoursNote: "Yer tutucu – gerçek çalışma saatleriyle değiştirilecek. Resmî tatillerde saatler değişebilir.",
  reserveTitle: "Rezervasyon & iletişim",
  reserveText: "Telefonla ya da WhatsApp’tan masa ayırt – hemen dönüş yaparız.",
  reserveWhatsapp: "WhatsApp ile rezervasyon",
  terraceTitle: "Terasımız",
  terraceText: "Hava güzelken çiçeklerin ve bitkilerin arasında dışarıda oturursun.",
  homeTitle: "Evde mi yemek istersin?",
  homeText: "Wolt ile teslim ediyoruz – tüm menü, doğrudan sana.",
  back: "Geri",
  legalNote: "Yasal metinler yalnızca Almanca olarak bağlayıcıdır.",

  photoLabels: {
    hero: "Masada döner & wok erişte",
    brick: "Tuğla duvar & kareli masalar",
    room: "Salon",
    terrace: "Teras",
    deco: "Dekorasyon",
    tables: "Masalar",
    flowers: "Çiçekler",
    map: "Harita",
  },
  slideshow: { region: "Bistrodan kareler", slide: "Fotoğraf {n} / {total}", pause: "Fotoğrafları durdur", play: "Fotoğrafları oynat" },
  weekdays: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"],
  tags: { vegan: "Vegan", vegetarisch: "Vejetaryen", scharf: "Acılı", halal: "Helal" },
};

const dicts: Record<Lang, Dict> = { de, en, tr };

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "en", label: "English", short: "EN" },
  { code: "tr", label: "Türkçe", short: "TR" },
];

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void; pick: (v: L) => string };

const LangContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "katis-lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en" || saved === "tr") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after hydration; the static HTML is German
      setLangState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, t: dicts[lang], setLang, pick: (v: L) => v[lang] }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}

export function formatPrice(value: number, lang: Lang): string {
  const n = value.toLocaleString(lang === "en" ? "en-GB" : lang === "tr" ? "tr-TR" : "de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${n} €`;
}
