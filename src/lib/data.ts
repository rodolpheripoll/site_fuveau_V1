/**
 * Données du site POP - Structure prête à être complétée
 * Adresse, horaires, produits seront à injecter ensuite
 */

export const siteConfig = {
  name: "POP",
  tagline: "L'artisanat boulanger dans ce qu'il a de plus vivant",
  description:
    "Boulangerie artisanale à Fuveau. Des produits faits avec soin, pensés pour donner envie. Le goût du beau, du bon et du fait maison.",
};

export const contactInfo = {
  address: "Place de la République, 13710 Fuveau",
  phone: "+33 4 42 00 00 00",
  email: "contact@boulangerie-pop.fr",
  instagram: "https://instagram.com/boulangerie_pop",
  facebook: "https://facebook.com/boulangerie.pop",
  mapsUrl: "https://maps.google.com/?q=Fuveau+Boulangerie",
};

export const openingHours = [
  { days: "Mardi - Vendredi", hours: "7h00 - 19h00" },
  { days: "Samedi", hours: "7h00 - 13h00" },
  { days: "Dimanche - Lundi", hours: "Fermé" },
];

export interface Product {
  id: string;
  name: string;
  category: "pains" | "viennoiseries" | "patisseries" | "snacking" | "boissons" | "specialites";
  description: string;
  image: string;
  featured?: boolean;
  price?: string;
}

export const productCategories = [
  { id: "pains", label: "Pains", description: "Nos pains au levain et à la farine sélectionnée" },
  { id: "viennoiseries", label: "Viennoiseries", description: "Croissants, pains au chocolat et créations du matin" },
  { id: "patisseries", label: "Pâtisseries", description: "Douceurs et desserts faits maison" },
  { id: "snacking", label: "Sandwichs & Snacking", description: "Pause déjeuner gourmande" },
  { id: "boissons", label: "Boissons", description: "Café, jus et rafraîchissements" },
  { id: "specialites", label: "Créations spéciales", description: "Produits de saison et spécialités" },
] as const;

// Produits phares - structure extensible
export const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Pain de campagne",
    category: "pains",
    description: "Notre pain signature au levain naturel, une mie alvéolée et une croûte croustillante.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
    featured: true,
    price: "4,50 €",
  },
  {
    id: "2",
    name: "Croissant pur beurre",
    category: "viennoiseries",
    description: "Feuilletage croustillant, beurre AOP. La perfection du petit-déjeuner.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80",
    featured: true,
    price: "1,60 €",
  },
  {
    id: "3",
    name: "Tarte aux pommes",
    category: "patisseries",
    description: "Pommes françaises, pâte feuilletée maison. Un classique réinventé.",
    image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=800&q=80",
    featured: true,
    price: "4,20 €",
  },
  {
    id: "4",
    name: "Sandwich baguette",
    category: "snacking",
    description: "Baguette fraîche, garniture du jour. Le snack du midi parfait.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80",
    featured: true,
    price: "6,50 €",
  },
];

export const allProducts: Product[] = [
  ...featuredProducts,
  {
    id: "5",
    name: "Baguette tradition",
    category: "pains",
    description: "Baguette au levain, longue fermentation.",
    image: "https://images.unsplash.com/photo-1549931319-a1c8e4d5d4e5?w=800&q=80",
    price: "1,20 €",
  },
  {
    id: "6",
    name: "Pain au chocolat",
    category: "viennoiseries",
    description: "Deux barres de chocolat noir, pâte feuilletée.",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=800&q=80",
    price: "1,70 €",
  },
];

export const savoirFaire = [
  {
    title: "Fabrication maison",
    description: "Tout est préparé dans notre fournil, chaque jour, par nos artisans boulangers.",
    icon: "🍞",
  },
  {
    title: "Ingrédients sélectionnés",
    description: "Farines de qualité, beurre AOP, levain naturel. Nous ne faisons pas de compromis.",
    icon: "🌾",
  },
  {
    title: "Savoir-faire traditionnel",
    description: "Des gestes transmis, des recettes éprouvées, un métier qui nous passionne.",
    icon: "👨‍🍳",
  },
];

export const testimonials = [
  {
    text: "La meilleure boulangerie du coin. Le pain de campagne est exceptionnel.",
    author: "Marie L.",
  },
  {
    text: "Des croissants comme on en fait plus. Bravo à toute l'équipe !",
    author: "Pierre D.",
  },
];
