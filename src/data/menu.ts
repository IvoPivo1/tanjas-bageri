// The menu. Edit names, descriptions and prices here.

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number; // in SEK
  unit: string; // e.g. "kg" or "st"
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "salta",
    title: "Salta bakverk",
    subtitle: "Slana peciva",
    items: [
      {
        id: "kiflice",
        name: "Kiflice",
        description: "Små mjuka bullar, ca 25–27 st per kg",
        price: 300,
        unit: "kg",
      },
      {
        id: "grickalice",
        name: "Slane grickalice sa sirom",
        description: "Salta tilltugg med ost – blanda som du vill",
        price: 350,
        unit: "kg",
      },
      {
        id: "rolate",
        name: "Slane rolate",
        description: "Salt rulltårta",
        price: 350,
        unit: "st",
      },
      {
        id: "rolat-kore",
        name: "Slani rolat sa gotovim korama",
        description: "Salt rulle på färdiga degplattor",
        price: 350,
        unit: "st",
      },
      {
        id: "pogaca",
        name: "Pogača",
        description: "Traditionellt balkanbröd",
        price: 350,
        unit: "st",
      },
    ],
  },
  {
    id: "rora",
    title: "Krämiga röror",
    subtitle: "Salate",
    items: [
      {
        id: "cajna",
        name: "Čajna/kulen salata",
        description: "Röra med čajna- eller kulenkorv",
        price: 350,
        unit: "kg",
      },
      {
        id: "urnebes",
        name: "Urnebes salata",
        description: "Kryddig oströra",
        price: 350,
        unit: "kg",
      },
      { id: "grom", name: "Grom salata", price: 350, unit: "kg" },
      {
        id: "ruska",
        name: "Ruska salata",
        description: "Rysk sallad",
        price: 350,
        unit: "kg",
      },
    ],
  },
  {
    id: "desserter",
    title: "Desserter",
    subtitle: "Kolači",
    items: [
      { id: "baklava", name: "Baklava", price: 350, unit: "kg" },
      {
        id: "ekleri",
        name: "Ekleri",
        description: "Små éclairer",
        price: 400,
        unit: "kg",
      },
      {
        id: "sitni",
        name: "Sitni kolači",
        description: "Småkakor – blanda som du vill",
        price: 400,
        unit: "kg",
      },
      {
        id: "orah-stangle",
        name: "Orah štangle",
        description: "Valnötsstänger",
        price: 400,
        unit: "kg",
      },
      {
        id: "coko-orah",
        name: "Čoko-orah tortice",
        description: "Små choklad- och valnötstårtor",
        price: 400,
        unit: "kg",
      },
      {
        id: "cupavci",
        name: "Čupavci",
        description: "Kokosrutor med choklad",
        price: 400,
        unit: "kg",
      },
      {
        id: "rafaelo",
        name: "Rafaelo kocke",
        description: "Kokosrutor",
        price: 400,
        unit: "kg",
      },
      {
        id: "vanilice",
        name: "Vanilice",
        description: "Vaniljkakor med sylt",
        price: 350,
        unit: "kg",
      },
    ],
  },
];

// "Posno meni" – shown in its own section right under the Christmas cookies.
// To hide it, set  posno: false  in src/data/site.ts.
export const posnoMenu: MenuCategory = {
  id: "posno",
  title: "Fastemeny",
  subtitle: "Posno meni",
  items: [
    {
      id: "posne-kiflice",
      name: "Posne kiflice",
      description: "Små mjuka bullar",
      price: 300,
      unit: "kg",
    },
    {
      id: "posne-pogacice",
      name: "Posne pogačice sa maslinama",
      description: "Små bröd med oliver",
      price: 350,
      unit: "kg",
    },
    {
      id: "posni-sitni",
      name: "Posni sitni kolači",
      description: "Småkakor – blanda som du vill",
      price: 400,
      unit: "kg",
    },
  ],
};
