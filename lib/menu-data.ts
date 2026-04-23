// Mar de Luz — menu data
// All content structured as i18n-ready records so it can later plug into a CMS.
// Allergen codes follow AESAN / EU Reg. 1169/2011:
//  GL=gluten, CR=crustáceos, HU=huevos, PE=pescado, CA=cacahuetes, SO=soja,
//  LA=lácteos, FR=frutos de cáscara, AP=apio, MO=mostaza, SE=sésamo,
//  SU=sulfitos, AL=altramuces, MOL=moluscos

export type Locale = "es" | "en"

export type Localized = Record<Locale, string>

export type Allergen =
  | "GL" | "CR" | "HU" | "PE" | "CA" | "SO" | "LA"
  | "FR" | "AP" | "MO" | "SE" | "SU" | "AL" | "MOL"

export type Dish = {
  id: string
  name: Localized
  description: Localized
  price: string // €; "—" for no price
  image: string
  tags?: Localized[] // i18n tag list
  signature?: boolean // Especialidad de la casa
  allergens?: Allergen[]
}

export type Category = {
  id: string
  number: string // Roman numeral
  title: Localized
  subtitle: Localized
  dishes: Dish[]
}

export const menuData: Category[] = [
  {
    id: "entrantes",
    number: "I",
    title: { es: "Entrantes", en: "Starters" },
    subtitle: {
      es: "Para empezar",
      en: "To begin",
    },
    dishes: [
      {
        id: "boquerones",
        name: {
          es: "Boquerones victorianos",
          en: "Málaga-style fresh anchovies",
        },
        description: {
          es: "Fritos en harina de garbanzo, flor de sal de Torrevieja y limón de la tierra.",
          en: "Fried in chickpea flour with Torrevieja salt flakes and local lemon.",
        },
        price: "12",
        image: "/mardeluz/plato-boquerones.jpg",
        tags: [{ es: "pescado", en: "fish" }],
        signature: true,
        allergens: ["PE", "GL"],
      },
      {
        id: "ensalada-malaguena",
        name: {
          es: "Ensalada malagueña",
          en: "Málaga salad",
        },
        description: {
          es: "Naranja, bacalao, aceituna aloreña, cebolleta morada y huevo de corral.",
          en: "Orange, salt cod, aloreña olives, red onion and free-range egg.",
        },
        price: "11",
        image: "/mardeluz/plato-boquerones.jpg",
        tags: [{ es: "frío", en: "cold" }],
        allergens: ["PE", "HU"],
      },
      {
        id: "gazpachuelo",
        name: {
          es: "Gazpachuelo",
          en: "Gazpachuelo",
        },
        description: {
          es: "Mayonesa caliente de la abuela, patata y merluza. Un clásico marengo.",
          en: "Traditional warm mayo soup with potato and hake. A Málaga classic.",
        },
        price: "10",
        image: "/mardeluz/plato-boquerones.jpg",
        tags: [{ es: "tradicional", en: "traditional" }],
        allergens: ["PE", "HU"],
      },
      {
        id: "tartar-atun",
        name: {
          es: "Tartar de atún rojo",
          en: "Red tuna tartare",
        },
        description: {
          es: "Con aguacate, yema curada y aceite de sésamo tostado.",
          en: "With avocado, cured egg yolk and toasted sesame oil.",
        },
        price: "18",
        image: "/mardeluz/plato-mariscos.jpg",
        tags: [{ es: "crudo", en: "raw" }],
        allergens: ["PE", "HU", "SE", "SO"],
      },
    ],
  },
  {
    id: "espetos",
    number: "II",
    title: { es: "Espetos", en: "Espetos" },
    subtitle: {
      es: "Al fuego de leña",
      en: "Over olive-wood fire",
    },
    dishes: [
      {
        id: "sardinas-espeto",
        name: {
          es: "Sardinas al espeto",
          en: "Sardines on the espeto",
        },
        description: {
          es: "Seis piezas. Ensartadas a mano, asadas sobre brasas de olivo. El alma de Málaga.",
          en: "Six pieces. Hand-skewered, grilled over olive embers. The soul of Málaga.",
        },
        price: "9",
        image: "/mardeluz/espeto-sardinas.jpg",
        signature: true,
        tags: [{ es: "icónico", en: "iconic" }],
        allergens: ["PE"],
      },
      {
        id: "dorada-entera",
        name: {
          es: "Dorada entera",
          en: "Whole sea bream",
        },
        description: {
          es: "De la lonja de Caleta, abierta y espetada. Con ajada de cilantro.",
          en: "From Caleta market. Butterflied and skewered, with coriander ajada.",
        },
        price: "22",
        image: "/mardeluz/espeto-sardinas.jpg",
        allergens: ["PE"],
      },
      {
        id: "pulpo-brasa",
        name: {
          es: "Pulpo a la brasa",
          en: "Grilled octopus",
        },
        description: {
          es: "Pulpo de roca, pimentón de la Vera y patata violeta asada.",
          en: "Rock octopus, La Vera paprika and roasted purple potato.",
        },
        price: "26",
        image: "/mardeluz/plato-mariscos.jpg",
        signature: true,
        allergens: ["MOL"],
      },
      {
        id: "jibia-calamar",
        name: {
          es: "Jibia y calamar",
          en: "Cuttlefish & squid",
        },
        description: {
          es: "Tinta negra, mojo verde suave y lima del Valle del Guadalhorce.",
          en: "Squid ink, mild green mojo and Guadalhorce valley lime.",
        },
        price: "19",
        image: "/mardeluz/espeto-sardinas.jpg",
        allergens: ["MOL"],
      },
    ],
  },
  {
    id: "mariscos",
    number: "III",
    title: { es: "Mariscos", en: "Shellfish" },
    subtitle: {
      es: "Del mar a la mesa",
      en: "From sea to table",
    },
    dishes: [
      {
        id: "gamba-motril",
        name: {
          es: "Gamba roja de Motril",
          en: "Motril red prawn",
        },
        description: {
          es: "A la plancha con su jugo. Servida por peso, 100 g.",
          en: "Grilled in its own juices. Served by weight, 100 g.",
        },
        price: "26",
        image: "/mardeluz/plato-mariscos.jpg",
        signature: true,
        allergens: ["CR"],
      },
      {
        id: "ostras",
        name: {
          es: "Ostras Gillardeau nº 3",
          en: "Gillardeau oysters no. 3",
        },
        description: {
          es: "Criadas en Francia, afinadas al atlántico. Con mignonette de fino.",
          en: "French-raised, Atlantic-finished. Served with fino mignonette.",
        },
        price: "4.50",
        image: "/mardeluz/plato-mariscos.jpg",
        tags: [{ es: "unidad", en: "each" }],
        allergens: ["MOL", "SU"],
      },
      {
        id: "coquinas",
        name: {
          es: "Coquinas al ajillo",
          en: "Wedge clams with garlic",
        },
        description: {
          es: "De Sanlúcar. Ajo, guindilla cabra y Manzanilla en rama.",
          en: "From Sanlúcar. Garlic, chili and dry Manzanilla sherry.",
        },
        price: "16",
        image: "/mardeluz/plato-mariscos.jpg",
        allergens: ["MOL", "SU"],
      },
      {
        id: "navajas",
        name: {
          es: "Navajas a la plancha",
          en: "Grilled razor clams",
        },
        description: {
          es: "Con picadillo de perejil, ajo y aceite Hojiblanca.",
          en: "With parsley, garlic and Hojiblanca olive oil.",
        },
        price: "15",
        image: "/mardeluz/plato-mariscos.jpg",
        allergens: ["MOL"],
      },
    ],
  },
  {
    id: "arroces",
    number: "IV",
    title: { es: "Arroces", en: "Rice dishes" },
    subtitle: {
      es: "Para compartir · mínimo dos",
      en: "To share · minimum two",
    },
    dishes: [
      {
        id: "arroz-bogavante",
        name: {
          es: "Arroz caldoso de bogavante",
          en: "Brothy lobster rice",
        },
        description: {
          es: "Fumet de morralla, bogavante azul, alioli quemado.",
          en: "Fish fumet, blue lobster, charred alioli.",
        },
        price: "32",
        image: "/mardeluz/plato-arroz.jpg",
        signature: true,
        tags: [{ es: "por persona", en: "per person" }],
        allergens: ["CR", "PE", "MOL", "HU"],
      },
      {
        id: "paella-marinera",
        name: {
          es: "Paella marinera",
          en: "Seafood paella",
        },
        description: {
          es: "Arroz bomba, socarrat, calamar, gamba y rape de la bahía.",
          en: "Bomba rice, socarrat, squid, prawn and bay monkfish.",
        },
        price: "24",
        image: "/mardeluz/plato-arroz.jpg",
        tags: [{ es: "por persona", en: "per person" }],
        allergens: ["CR", "PE", "MOL"],
      },
      {
        id: "arroz-negro",
        name: {
          es: "Arroz negro con sepia",
          en: "Black rice with cuttlefish",
        },
        description: {
          es: "Tinta natural, sepia a la brasa y alioli suave de ajo asado.",
          en: "Natural squid ink, grilled cuttlefish and roasted garlic alioli.",
        },
        price: "22",
        image: "/mardeluz/plato-arroz.jpg",
        tags: [{ es: "por persona", en: "per person" }],
        allergens: ["MOL", "HU"],
      },
    ],
  },
  {
    id: "pescados",
    number: "V",
    title: { es: "Pescados", en: "Fish" },
    subtitle: {
      es: "Del día · según lonja",
      en: "Catch of the day",
    },
    dishes: [
      {
        id: "lubina",
        name: {
          es: "Lubina salvaje",
          en: "Wild sea bass",
        },
        description: {
          es: "A la sal marina, al horno de leña. Con mantequilla de eneldo.",
          en: "In a sea-salt crust, wood-oven baked. With dill butter.",
        },
        price: "34",
        image: "/mardeluz/plato-pescado.jpg",
        signature: true,
        allergens: ["PE", "LA"],
      },
      {
        id: "rodaballo",
        name: {
          es: "Rodaballo entero",
          en: "Whole turbot",
        },
        description: {
          es: "A la parrilla, con refrito de ajos y vinagre de Jerez añejo.",
          en: "Grilled, with garlic refrito and aged Jerez vinegar.",
        },
        price: "38",
        image: "/mardeluz/plato-pescado.jpg",
        allergens: ["PE", "SU"],
      },
      {
        id: "atun-carbon",
        name: {
          es: "Atún rojo al carbón",
          en: "Red tuna over charcoal",
        },
        description: {
          es: "Lomo marcado a fuego vivo, salsa ponzu y jengibre fresco.",
          en: "Loin seared over live fire, ponzu sauce and fresh ginger.",
        },
        price: "29",
        image: "/mardeluz/plato-pescado.jpg",
        allergens: ["PE", "SO", "GL"],
      },
    ],
  },
  {
    id: "carnes",
    number: "VI",
    title: { es: "Carnes", en: "Meats" },
    subtitle: {
      es: "Del valle y la sierra",
      en: "From valley and mountain",
    },
    dishes: [
      {
        id: "solomillo-retinto",
        name: {
          es: "Solomillo de retinto",
          en: "Retinto beef tenderloin",
        },
        description: {
          es: "Vaca retinta gaditana, a la brasa. Con patata ahumada y chimichurri.",
          en: "Cádiz retinto cattle, flame-grilled. Smoked potato and chimichurri.",
        },
        price: "32",
        image: "/mardeluz/plato-pescado.jpg",
        signature: true,
        allergens: ["MO"],
      },
      {
        id: "chuleton",
        name: {
          es: "Chuletón de vaca vieja",
          en: "Aged beef ribeye",
        },
        description: {
          es: "Maduración 45 días. A la piedra, flor de sal y pimienta Timut.",
          en: "45-day aged. Stone-grilled, salt flakes and Timut pepper.",
        },
        price: "72",
        image: "/mardeluz/plato-pescado.jpg",
        tags: [{ es: "kg", en: "kg" }],
      },
      {
        id: "cochinillo",
        name: {
          es: "Cochinillo confitado",
          en: "Slow-cooked suckling pig",
        },
        description: {
          es: "A baja temperatura 12 h, piel crujiente. Puré de manzana reineta.",
          en: "12 h slow-cooked, crispy skin. Reineta apple purée.",
        },
        price: "26",
        image: "/mardeluz/plato-pescado.jpg",
      },
    ],
  },
  {
    id: "postres",
    number: "VII",
    title: { es: "Postres", en: "Desserts" },
    subtitle: {
      es: "Para terminar",
      en: "Sweet finale",
    },
    dishes: [
      {
        id: "torrijas",
        name: {
          es: "Torrijas de leche y miel",
          en: "Milk & honey torrijas",
        },
        description: {
          es: "De nuestro obrador, con helado de canela y miel de caña.",
          en: "House-made, with cinnamon ice cream and cane honey.",
        },
        price: "8",
        image: "/mardeluz/plato-postre.jpg",
        signature: true,
        allergens: ["GL", "LA", "HU"],
      },
      {
        id: "tocino-cielo",
        name: {
          es: "Tocino de cielo",
          en: "Heavenly egg custard",
        },
        description: {
          es: "Yema de huevo, almíbar de azahar y frambuesas del Valle.",
          en: "Egg yolk, orange-blossom syrup and valley raspberries.",
        },
        price: "7",
        image: "/mardeluz/plato-postre.jpg",
        allergens: ["HU"],
      },
      {
        id: "helado-px",
        name: {
          es: "Helado de Pedro Ximénez",
          en: "Pedro Ximénez ice cream",
        },
        description: {
          es: "Artesano, con pasas y crumble de almendra marcona.",
          en: "Artisan, with raisins and marcona almond crumble.",
        },
        price: "6",
        image: "/mardeluz/plato-postre.jpg",
        allergens: ["LA", "HU", "FR", "SU"],
      },
    ],
  },
  {
    id: "bebidas",
    number: "VIII",
    title: { es: "Bodega", en: "Drinks" },
    subtitle: {
      es: "Vinos y coctelería",
      en: "Wine & cocktails",
    },
    dishes: [
      {
        id: "manzanilla",
        name: {
          es: "Manzanilla La Gitana",
          en: "Manzanilla La Gitana",
        },
        description: {
          es: "Sanlúcar de Barrameda. En rama, servida fría.",
          en: "Sanlúcar de Barrameda. Unfiltered, served cold.",
        },
        price: "4",
        image: "/mardeluz/plato-cocktail.jpg",
        tags: [{ es: "copa", en: "glass" }],
        allergens: ["SU"],
      },
      {
        id: "tinto-verano",
        name: {
          es: "Tinto de verano de autor",
          en: "Signature tinto de verano",
        },
        description: {
          es: "Vino del Valle, soda casera de limón y romero.",
          en: "Valley red wine, house-made lemon-rosemary soda.",
        },
        price: "5",
        image: "/mardeluz/plato-cocktail.jpg",
        allergens: ["SU"],
      },
      {
        id: "gintonic",
        name: {
          es: "Gin tonic Mar de Luz",
          en: "Mar de Luz gin & tonic",
        },
        description: {
          es: "Gin Xoriguer, tónica mediterránea, piel de mandarina y tomillo.",
          en: "Xoriguer gin, Mediterranean tonic, mandarin peel and thyme.",
        },
        price: "12",
        image: "/mardeluz/plato-cocktail.jpg",
        signature: true,
      },
      {
        id: "carta-vinos",
        name: {
          es: "Carta de vinos",
          en: "Wine list",
        },
        description: {
          es: "Más de 60 referencias. Sierras de Málaga, Jerez, Ronda y el mundo.",
          en: "60+ references. Málaga, Jerez, Ronda and the world.",
        },
        price: "—",
        image: "/mardeluz/plato-cocktail.jpg",
        allergens: ["SU"],
      },
    ],
  },
]

// Allergen label dictionary (for legend)
export const allergenLabels: Record<Allergen, Localized> = {
  GL: { es: "Gluten", en: "Gluten" },
  CR: { es: "Crustáceos", en: "Crustaceans" },
  HU: { es: "Huevo", en: "Eggs" },
  PE: { es: "Pescado", en: "Fish" },
  CA: { es: "Cacahuetes", en: "Peanuts" },
  SO: { es: "Soja", en: "Soy" },
  LA: { es: "Lácteos", en: "Dairy" },
  FR: { es: "Frutos de cáscara", en: "Tree nuts" },
  AP: { es: "Apio", en: "Celery" },
  MO: { es: "Mostaza", en: "Mustard" },
  SE: { es: "Sésamo", en: "Sesame" },
  SU: { es: "Sulfitos", en: "Sulphites" },
  AL: { es: "Altramuces", en: "Lupin" },
  MOL: { es: "Moluscos", en: "Molluscs" },
}
