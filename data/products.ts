export interface Product {
  id: number;
  name: string;
  step: string;
  price: number;
  oldPrice?: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Baby Diapers",
    step: "Premium comfort",
    price: 1200,
    oldPrice: 1500,
    image: "/images/diapers.jpg",
  },
  {
    id: 2,
    name: "Baby Lotion",
    step: "Gentle on skin",
    price: 450,
    oldPrice: 550,
    image: "/images/lotion.jpg",
  },
  {
    id: 3,
    name: "Baby Shampoo",
    step: "Tear-free formula",
    price: 350,
    oldPrice: 400,
    image: "/images/shampoo.jpg",
  },
  {
    id: 4,
    name: "Baby Wipes",
    step: "Alcohol-free",
    price: 250,
    oldPrice: 300,
    image: "/images/wipes.jpg",
  },
];