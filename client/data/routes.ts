// data/routes.ts

// This interface defines the structure of our route data.
// It's like a blueprint to make sure our data is always consistent.
export interface RoutePlan {
  bus_number: string;
  stops_count: number;
  path: {
    name: string;
    location: {
      lat: number;
      lng: number;
    };
  }[];
}

export interface SefereRoute {
  id: number;
  start_location: string;
  end_location: string;
  plan: RoutePlan;
}

// This is your hardcoded "database" of routes.
// For now, it only contains the one route you specified.
export const routes: SefereRoute[] = [
  {
    id: 1,
    start_location: "Merkato Bus Terminal",
    end_location: "Megenagna Roundabout",
    plan: {
      bus_number: "35",
      stops_count: 4,
      path: [
        {
          name: "Merkato Bus Terminal",
          // I'm using the exact coordinates you provided for Merkato.
          location: { lat: 9.0370, lng: 38.7416 }, 
        },
        {
          name: "Arat Kilo Square",
          // This is an approximate location for Arat Kilo, which is on the path.
          location: { lat: 9.0310, lng: 38.7620 }, 
        },
        {
          name: "Sidist Kilo (Yekatit 12)",
          // This is an approximate location for Sidist Kilo, also on the path.
          location: { lat: 9.0335, lng: 38.7655 },
        },
        {
          name: "Megenagna Roundabout",
          // I found more accurate coordinates for Megenagna to make the route path correct on the map.
          location: { lat: 9.0205, lng: 38.8155 },
        },
      ],
    },
  },
];