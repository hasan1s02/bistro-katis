// Demo menu: a realistic selection of the restaurant's ~180 items.
import { photoFor } from "./photos";

// PLATZHALTER: prices, halal/allergen marks and photos must be checked with the owner.

export type Lang = "de" | "en" | "tr";
export type L = Record<Lang, string>;

export type Tag = "vegan" | "vegetarisch" | "scharf" | "halal";
export type Allergen = "A" | "C" | "D" | "F" | "G" | "I" | "K";

export type Dish = {
  id: string;
  name: L;
  /** standalone name used outside the category list, e.g. on the dish sheet */
  title?: L;
  short: L;
  long?: L;
  price: number;
  tags?: Tag[];
  allergens?: Allergen[];
  popular?: boolean;
  /** mild by default, made spicy on request */
  spicyOnRequest?: boolean;
  /** file in /public/fotos, e.g. "ente.jpg"; without it a drawn placeholder shows */
  photo?: string;
};

export type Drink = { id: string; name: L; size: L; price: number };

export type Category = {
  id: string;
  name: L;
  icon: IconKind;
  dishes: Dish[];
};

export type IconKind = "salad" | "doner" | "pide" | "falafel" | "dumpling" | "noodles" | "drink";

export const allergenNames: Record<Allergen, L> = {
  A: { de: "Gluten", en: "Gluten", tr: "Gluten" },
  C: { de: "Ei", en: "Egg", tr: "Yumurta" },
  D: { de: "Fisch", en: "Fish", tr: "Balık" },
  F: { de: "Soja", en: "Soy", tr: "Soya" },
  G: { de: "Milch", en: "Milk", tr: "Süt" },
  I: { de: "Sellerie", en: "Celery", tr: "Kereviz" },
  K: { de: "Sesam", en: "Sesame", tr: "Susam" },
};

export const categories: Category[] = [
  {
    id: "salate",
    name: { de: "Salate", en: "Salads", tr: "Salatalar" },
    icon: "salad",
    dishes: [
      {
        id: "gemischter-salat",
        name: { de: "Gemischter Salat", en: "Mixed salad", tr: "Karışık salata" },
        short: {
          de: "Blattsalat, Tomate, Gurke, Paprika, Hausdressing",
          en: "Leaf salad, tomato, cucumber, pepper, house dressing",
          tr: "Yeşillik, domates, salatalık, biber, ev sosu",
        },
        price: 10,
        tags: ["vegan"],
      },
      {
        id: "hirtensalat",
        name: { de: "Hirtensalat", en: "Shepherd's salad", tr: "Çoban salata" },
        short: {
          de: "Mit Schafskäse, Oliven und Zwiebeln",
          en: "With sheep's cheese, olives and onions",
          tr: "Beyaz peynir, zeytin ve soğan ile",
        },
        price: 11.5,
        tags: ["vegetarisch"],
        allergens: ["G"],
      },
      {
        id: "thunfischsalat",
        name: { de: "Thunfischsalat", en: "Tuna salad", tr: "Ton balıklı salata" },
        short: {
          de: "Thunfisch, Ei, Mais, Blattsalat",
          en: "Tuna, egg, sweetcorn, leaf salad",
          tr: "Ton balığı, yumurta, mısır, yeşillik",
        },
        price: 12,
        allergens: ["C", "D"],
      },
      {
        id: "haehnchensalat",
        name: {
          de: "Salat mit Hähnchenstreifen",
          en: "Salad with chicken strips",
          tr: "Tavuk şeritli salata",
        },
        short: {
          de: "Gebratenes Hähnchen, Blattsalat, Joghurtdressing",
          en: "Pan-fried chicken, leaf salad, yoghurt dressing",
          tr: "Izgara tavuk, yeşillik, yoğurtlu sos",
        },
        price: 13.5,
        tags: ["halal"],
        allergens: ["C", "G"],
      },
    ],
  },
  {
    id: "doener",
    name: { de: "Döner & Kebab", en: "Döner & kebab", tr: "Döner & kebap" },
    icon: "doner",
    dishes: [
      {
        id: "doener-brot",
        name: { de: "Döner im Brot", en: "Döner in bread", tr: "Ekmek arası döner" },
        short: {
          de: "Fladenbrot, Salat, Tomate, Joghurtsoße",
          en: "Flatbread, salad, tomato, yoghurt sauce",
          tr: "Pide ekmeği, salata, domates, yoğurtlu sos",
        },
        price: 8,
        tags: ["halal"],
        allergens: ["A", "C", "G", "K"],
      },
      {
        id: "dueruem",
        name: { de: "Dürüm", en: "Dürüm wrap", tr: "Dürüm" },
        short: {
          de: "Im Yufka gerollt, mit Salat und Soße",
          en: "Rolled in yufka, with salad and sauce",
          tr: "Yufkaya sarılı, salata ve sos ile",
        },
        price: 9,
        tags: ["halal"],
        allergens: ["A", "C", "G"],
      },
      {
        id: "doener-box",
        name: { de: "Döner Box", en: "Döner box", tr: "Döner kutu" },
        short: {
          de: "Mit Pommes, Salat und Soße",
          en: "With fries, salad and sauce",
          tr: "Patates kızartması, salata ve sos ile",
        },
        long: {
          de: "Saftiges Dönerfleisch auf knusprigen Pommes, dazu frischer Salat und unsere Joghurtsoße. Perfekt zum Mitnehmen.",
          en: "Juicy döner meat on crispy fries with fresh salad and our yoghurt sauce. Perfect to take away.",
          tr: "Çıtır patates üzerinde sulu döner, taze salata ve yoğurtlu sosumuz. Paket için ideal.",
        },
        price: 10,
        tags: ["halal"],
        allergens: ["C", "G"],
        popular: true,
      },
      {
        id: "doener-teller",
        name: { de: "Döner Teller", en: "Döner plate", tr: "Döner tabağı" },
        short: {
          de: "Reis oder Pommes, Salat, Joghurtsoße",
          en: "Rice or fries, salad, yoghurt sauce",
          tr: "Pilav veya patates, salata, yoğurtlu sos",
        },
        long: {
          de: "Eine große Portion Döner mit Reis oder Pommes, frischem Salat und hausgemachter Joghurtsoße.",
          en: "A big portion of döner with rice or fries, fresh salad and homemade yoghurt sauce.",
          tr: "Pilav veya patates, taze salata ve ev yapımı yoğurtlu sos ile bol porsiyon döner.",
        },
        price: 15.5,
        tags: ["halal"],
        allergens: ["G"],
        popular: true,
      },
    ],
  },
  {
    id: "pide",
    name: { de: "Lahmacun & Pide", en: "Lahmacun & pide", tr: "Lahmacun & pide" },
    icon: "pide",
    dishes: [
      {
        id: "lahmacun",
        name: { de: "Lahmacun", en: "Lahmacun", tr: "Lahmacun" },
        short: {
          de: "Dünner Teig, würziges Hackfleisch, Salat, Zitrone",
          en: "Thin dough, spiced minced meat, salad, lemon",
          tr: "İnce hamur, baharatlı kıyma, salata, limon",
        },
        price: 6.5,
        tags: ["halal"],
        allergens: ["A"],
      },
      {
        id: "lahmacun-doener",
        name: { de: "Lahmacun mit Döner", en: "Lahmacun with döner", tr: "Dönerli lahmacun" },
        short: {
          de: "Gerollt mit Dönerfleisch, Salat und Soße",
          en: "Rolled with döner meat, salad and sauce",
          tr: "Döner, salata ve sos ile dürülmüş",
        },
        price: 9.5,
        tags: ["halal"],
        allergens: ["A", "G"],
      },
      {
        id: "pide-kaese",
        name: { de: "Pide mit Käse", en: "Cheese pide", tr: "Kaşarlı pide" },
        short: {
          de: "Frisch aus dem Ofen, mit geschmolzenem Käse",
          en: "Fresh from the oven, with melted cheese",
          tr: "Fırından taze, eritilmiş kaşar ile",
        },
        price: 9,
        tags: ["vegetarisch"],
        allergens: ["A", "G"],
      },
      {
        id: "pide-sucuk",
        name: { de: "Pide mit Sucuk", en: "Sucuk pide", tr: "Sucuklu pide" },
        short: {
          de: "Knoblauchwurst, Käse, Ei",
          en: "Garlic sausage, cheese, egg",
          tr: "Sucuk, kaşar, yumurta",
        },
        price: 10.5,
        tags: ["halal"],
        allergens: ["A", "C", "G"],
      },
    ],
  },
  {
    id: "falafel",
    name: { de: "Falafel", en: "Falafel", tr: "Falafel" },
    icon: "falafel",
    dishes: [
      {
        id: "falafel-teller",
        name: { de: "Falafel Teller", en: "Falafel plate", tr: "Falafel tabağı" },
        short: {
          de: "Hummus, Salat, Tahinsoße",
          en: "Hummus, salad, tahini sauce",
          tr: "Humus, salata, tahin sosu",
        },
        long: {
          de: "Hausgemachte Falafel, knusprig ausgebacken, mit cremigem Hummus, frischem Salat und Tahinsoße. Komplett vegan.",
          en: "Homemade falafel, fried until crisp, with creamy hummus, fresh salad and tahini sauce. Fully vegan.",
          tr: "Çıtır kızartılmış ev yapımı falafel, kremamsı humus, taze salata ve tahin sosu. Tamamen vegan.",
        },
        price: 14,
        tags: ["vegan"],
        allergens: ["A", "K"],
        popular: true,
      },
      {
        id: "falafel-dueruem",
        name: { de: "Falafel Dürüm", en: "Falafel wrap", tr: "Falafel dürüm" },
        short: {
          de: "Im Yufka mit Salat und Tahin",
          en: "In yufka with salad and tahini",
          tr: "Yufkada salata ve tahin ile",
        },
        price: 8.5,
        tags: ["vegan"],
        allergens: ["A", "K"],
      },
      {
        id: "falafel-box",
        name: { de: "Falafel Box", en: "Falafel box", tr: "Falafel kutu" },
        short: {
          de: "Mit Pommes, Salat und Soße",
          en: "With fries, salad and sauce",
          tr: "Patates, salata ve sos ile",
        },
        price: 9,
        tags: ["vegan"],
        allergens: ["K"],
      },
    ],
  },
  {
    id: "vorspeisen",
    name: { de: "Asiatische Vorspeisen", en: "Asian starters", tr: "Asya başlangıçları" },
    icon: "dumpling",
    dishes: [
      {
        id: "fruehlingsrollen",
        name: { de: "Frühlingsrollen", en: "Spring rolls", tr: "Bahar böreği" },
        short: {
          de: "4 Stück, knusprig, mit Chilisoße",
          en: "4 pieces, crispy, with chilli sauce",
          tr: "4 adet, çıtır, acı sos ile",
        },
        price: 6.5,
        tags: ["vegetarisch"],
        allergens: ["A", "F"],
      },
      {
        id: "wan-tan",
        name: { de: "Wan Tan", en: "Wonton", tr: "Wonton" },
        short: {
          de: "6 Stück, frittiert, mit Hähnchen",
          en: "6 pieces, fried, with chicken",
          tr: "6 adet, kızarmış, tavuklu",
        },
        price: 7.5,
        allergens: ["A", "C", "F"],
      },
      {
        id: "linsensuppe",
        name: { de: "Indische Linsensuppe", en: "Indian lentil soup", tr: "Hint usulü mercimek çorbası" },
        short: {
          de: "Rote Linsen, Ingwer, Kurkuma",
          en: "Red lentils, ginger, turmeric",
          tr: "Kırmızı mercimek, zencefil, zerdeçal",
        },
        price: 6.9,
        tags: ["vegan", "scharf"],
        allergens: ["I"],
      },
      {
        id: "peking-suppe",
        name: { de: "Peking-Suppe", en: "Peking soup", tr: "Pekin çorbası" },
        short: {
          de: "Sauer-scharf, mit Gemüse und Ei",
          en: "Hot and sour, with vegetables and egg",
          tr: "Ekşi-acı, sebze ve yumurta ile",
        },
        price: 6.5,
        tags: ["scharf"],
        allergens: ["A", "C", "F"],
      },
    ],
  },
  {
    id: "nudeln",
    name: { de: "Gebratene Nudeln", en: "Fried noodles", tr: "Kızarmış erişte" },
    icon: "noodles",
    dishes: [
      {
        id: "nudeln-gemuese",
        title: { de: "Gebratene Nudeln mit Gemüse", en: "Fried noodles with vegetables", tr: "Sebzeli kızarmış erişte" },
        name: { de: "Mit Gemüse", en: "With vegetables", tr: "Sebzeli" },
        short: {
          de: "Wok-Nudeln, Gemüse, Sojasoße",
          en: "Wok noodles, vegetables, soy sauce",
          tr: "Wok erişte, sebze, soya sosu",
        },
        price: 12.9,
        tags: ["vegan"],
        allergens: ["A", "F"],
      },
      {
        id: "nudeln-haehnchen",
        title: { de: "Gebratene Nudeln mit knusprigem Hähnchen", en: "Fried noodles with crispy chicken", tr: "Çıtır tavuklu kızarmış erişte" },
        name: { de: "Mit knusprigem Hähnchen", en: "With crispy chicken", tr: "Çıtır tavuklu" },
        short: {
          de: "Wok-Nudeln, Gemüse, Sojasoße",
          en: "Wok noodles, vegetables, soy sauce",
          tr: "Wok erişte, sebze, soya sosu",
        },
        price: 15.9,
        allergens: ["A", "C", "F", "K"],
      },
      {
        id: "nudeln-ente",
        title: { de: "Gebratene Nudeln mit knuspriger Ente", en: "Fried noodles with crispy duck", tr: "Çıtır ördekli kızarmış erişte" },
        name: {
          de: "Mit knuspriger Ente",
          en: "With crispy duck",
          tr: "Çıtır ördekli",
        },
        short: {
          de: "Wok-Nudeln, Gemüse, Hoisinsoße",
          en: "Wok noodles, vegetables, hoisin sauce",
          tr: "Wok erişte, sebze, hoisin sosu",
        },
        long: {
          de: "Eiernudeln aus dem Wok mit knusprig ausgebackener Ente, frischem Gemüse und Hoisinsoße. Auf Wunsch extra scharf.",
          en: "Egg noodles from the wok with crispy fried duck, fresh vegetables and hoisin sauce. Extra spicy on request.",
          tr: "Çıtır kızartılmış ördek, taze sebze ve hoisin soslu wok yumurtalı erişte. İsteğe göre ekstra acı.",
        },
        price: 18,
        tags: ["scharf"],
        allergens: ["A", "C", "F", "K"],
        popular: true,
        spicyOnRequest: true,
      },
    ],
  },
];

export const drinks: Drink[] = [
  { id: "ayran", name: { de: "Ayran", en: "Ayran", tr: "Ayran" }, size: { de: "0,25 l", en: "0.25 l", tr: "0,25 l" }, price: 3 },
  { id: "cay", name: { de: "Çay", en: "Çay", tr: "Çay" }, size: { de: "türkischer Tee", en: "Turkish tea", tr: "bardak" }, price: 2.5 },
  { id: "soft", name: { de: "Softdrinks", en: "Soft drinks", tr: "Meşrubat" }, size: { de: "0,33 l", en: "0.33 l", tr: "0,33 l" }, price: 3.5 },
  { id: "bier", name: { de: "Bier", en: "Beer", tr: "Bira" }, size: { de: "0,33 l", en: "0.33 l", tr: "0,33 l" }, price: 4 },
  { id: "wasser", name: { de: "Wasser", en: "Water", tr: "Su" }, size: { de: "0,75 l", en: "0.75 l", tr: "0,75 l" }, price: 5 },
];

export const drinksCategory = {
  id: "getraenke",
  name: { de: "Getränke", en: "Drinks", tr: "İçecekler" } as L,
};

export const allDishes: Dish[] = categories.flatMap((c) => c.dishes);

// Attach a photo to every dish that has one in /public/fotos.
for (const dish of allDishes) dish.photo ??= photoFor(dish.id);

export function findDish(id: string): { dish: Dish; category: Category } | undefined {
  for (const category of categories) {
    const dish = category.dishes.find((d) => d.id === id);
    if (dish) return { dish, category };
  }
  return undefined;
}

export const popularDishIds = ["nudeln-ente", "doener-teller", "doener-box", "falafel-teller"];
