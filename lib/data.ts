import type { Restaurant } from "@/components/RestaurantCard";

export const categories = [
  "Popular",
  "Nearby",
  "Brunch",
  "Pizza",
  "Sushi",
  "Burgers",
  "Healthy",
  "Dessert",
];

export const restaurants: Restaurant[] = [
  { id: "1", name: "Ember & Oak", cuisine: "Modern American", eta: "20?30 min", price: "$$", rating: 4.7, tags: ["Fast", "Popular"] },
  { id: "2", name: "Sora Sushi", cuisine: "Sushi", eta: "25?35 min", price: "$$$", rating: 4.8, tags: ["Fresh", "Top Rated"] },
  { id: "3", name: "Nonna's", cuisine: "Italian", eta: "30?40 min", price: "$$", rating: 4.6, tags: ["Pasta", "Pizza"] },
  { id: "4", name: "Green Bowl", cuisine: "Healthy", eta: "15?25 min", price: "$", rating: 4.5, tags: ["Vegan", "Bowls"] },
];
