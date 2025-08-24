import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo"; // This can stay if you still use it

// --- START: Sefere App Hardcoded Data ---
// We define the data structure and the actual route data right here.

interface RoutePlan {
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

interface SefereRoute {
  id: number;
  start_location: string;
  end_location: string;
  plan: RoutePlan;
}

// The hardcoded "database" of routes, living inside this file.
const sefereRoutes: SefereRoute[] = [
  {
    id: 1,
    start_location: "Merkato Bus Terminal",
    end_location: "Megenagna Roundabout",
    plan: {
      bus_number: "35",
      stops_count: 4,
      path: [
        { name: "Merkato Bus Terminal", location: { lat: 9.0370, lng: 38.7416 } },
        { name: "Arat Kilo Square", location: { lat: 9.0310, lng: 38.7620 } },
        { name: "Sidist Kilo (Yekatit 12)", location: { lat: 9.0335, lng: 38.7655 } },
        { name: "Megenagna Roundabout", location: { lat: 9.0205, lng: 38.8155 } },
      ],
    },
  },
  // You can add more routes here by copying the object above and changing the details
];
// --- END: Sefere App Hardcoded Data ---


export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // --- Your Existing API routes ---
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);


  // --- START: New Sefere App API Route ---
  // This is the "brain" for your Sefere app.
  app.get("/api/plan", (req, res) => {
    // Get the start and end locations from the request URL
    // e.g., /api/plan?start=Merkato Bus Terminal&end=Megenagna Roundabout
    const { start, end } = req.query;

    // Search through our hardcoded 'sefereRoutes' array
    const foundRoute = sefereRoutes.find(
      (route) => route.start_location === start && route.end_location === end
    );

    // If we found a matching route, send it back
    if (foundRoute) {
      res.status(200).json(foundRoute.plan);
    } else {
      // If no route matches, send a "Not Found" error
      res.status(404).json({ error: "No direct route found between these locations." });
    }
  });
  // --- END: New Sefere App API Route ---

  return app;
}