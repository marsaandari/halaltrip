export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  imageColor: string;
  halalCertified: boolean;
  cuisine: string;
  location: string;
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Restaurant A",
    rating: 4,
    imageColor: "#74C02C",
    halalCertified: true,
    cuisine: "Middle Eastern",
    location: "Downtown",
  },
  {
    id: "2",
    name: "Sultan's Kitchen",
    rating: 5,
    imageColor: "#5BA024",
    halalCertified: true,
    cuisine: "Turkish",
    location: "Midtown",
  },
  {
    id: "3",
    name: "Al-Noor Bistro",
    rating: 4,
    imageColor: "#8BC34A",
    halalCertified: true,
    cuisine: "Pakistani",
    location: "West End",
  },
  {
    id: "4",
    name: "Spice Route",
    rating: 3,
    imageColor: "#689F38",
    halalCertified: true,
    cuisine: "Indian",
    location: "East Side",
  },
  {
    id: "5",
    name: "Mediterranean Delight",
    rating: 5,
    imageColor: "#7CB342",
    halalCertified: true,
    cuisine: "Mediterranean",
    location: "Harbor District",
  },
  {
    id: "6",
    name: "Kebab House",
    rating: 4,
    imageColor: "#558B2F",
    halalCertified: true,
    cuisine: "Lebanese",
    location: "Old Town",
  },
];
