export interface Destination {
  id?: number;
  name: string;
  city: string;
  category: "Beach" | "Hill Station" | "Heritage" | "Wildlife";
  image: string;
  rating: number;
  priceRange: string;
  description: string;
  bestTime: string;
}
