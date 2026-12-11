// Facts about the restaurant. Everything marked PLATZHALTER must be replaced
// with the owner's real data before the site goes live.

export const site = {
  name: "Bistro Katis",
  street: "Blissestraße 33",
  zip: "10713",
  city: "Berlin",
  district: "Wilmersdorf",
  transit: "U7 Blissestraße",
  rating: "4,4",
  ratingCount: 233,
  priceRange: "10–20 €",

  // PLATZHALTER: real phone number
  phoneDisplay: "+49 30 [Telefonnummer]",
  phoneHref: "tel:+49300000000",
  whatsappHref: "https://wa.me/49300000000",

  woltHref: "https://wolt.com/de/deu/berlin/restaurant/bistro-katis",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Bistro+Katis+Blissestra%C3%9Fe+33+10713+Berlin",
  reviewsHref: "https://www.google.com/maps/search/?api=1&query=Bistro+Katis+Blissestra%C3%9Fe+33+10713+Berlin",
} as const;

// PLATZHALTER: real opening hours. Index 0 = Monday … 6 = Sunday.
// null means closed that day.
export const openingHours: ({ open: string; close: string } | null)[] = [
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
  { open: "11:00", close: "22:00" },
];
