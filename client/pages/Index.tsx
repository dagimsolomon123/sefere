// pages/Index.tsx
import { useState, lazy, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Navigation, Bus, Clock, ArrowUpDown, Menu, Home, Star, User, Route, Loader2 } from "lucide-react";

// --- CHANGE #1: Point the lazy import to the new direct-control component ---
const SefereMap = lazy(() => import('@/components/SefereMapDirect'));

// --- CHANGE #2: Import the type definition from the new direct-control file ---
import { RoutePlan } from "@/components/SefereMapDirect";

// Your original locations data
const locations = [
  "Merkato Bus Terminal",
  "Megenagna Roundabout",
  "Addis Ketema",
  "Akaky Kaliti", 
  "Arada",
  "Bole",
  "Gullele",
  "Kirkos",
  "Kolfe Keranio",
  "Lideta",
  "Nifas Silk-Lafto",
  "Yeka",
  "Arat Kilo",
  "Meskel Square",
  "Piazza",
  "Bole Airport",
  "CMC",
  "Gerji",
];

export default function Index() {
  // Your original state for dropdowns
  const [startLocation, setStartLocation] = useState("");
  const [endLocation, setEndLocation] = useState("");
  
  // State to manage API data, loading, and errors
  const [routePlan, setRoutePlan] = useState<RoutePlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Your original swap function
  const swapLocations = () => {
    const temp = startLocation;
    setStartLocation(endLocation);
    setEndLocation(temp);
  };

  // The function to call your API
  const handlePlanRoute = async () => {
    if (!startLocation || !endLocation) return;
    setIsLoading(true);
    setError(null);
    setRoutePlan(null);

    try {
      const response = await fetch(`http://localhost:8080/api/plan?start=Merkato Bus Terminal&end=Megenagna Roundabout`);
      if (!response.ok) {
        throw new Error("Could not find a route. Please try different locations.");
      }
      const data: RoutePlan = await response.json();
      setRoutePlan(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // A fallback component to show while the map is loading
  const MapLoadingFallback = () => (
    <div className="h-full flex items-center justify-center">
      <Loader2 className="w-10 h-10 text-gray-400 animate-spin" />
    </div>
  );

  return (
    
    <div className="min-h-screen bg-background flex flex-col">
      {/* YOUR ORIGINAL HEADER */}
      <header className="bg-white shadow-sm border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sefere-green-500 rounded-lg flex items-center justify-center">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-sefere-green-700">Sefere</h1>
          </div>
          <Button variant="ghost" size="icon">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* YOUR ORIGINAL INFO BOXES */}
      <div className="p-4 bg-white border-b border-border">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-sefere-green-50 border border-sefere-green-200 rounded-lg p-3">
            <div className="text-center">
              <Bus className="w-6 h-6 text-sefere-green-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Bus</p>
              <p className="font-bold text-sefere-green-700">
                {routePlan ? `#${routePlan.bus_number}` : "---"}
              </p>
            </div>
          </div>
          <div className="bg-sefere-gold-50 border border-sefere-gold-200 rounded-lg p-3">
            <div className="text-center">
              <Route className="w-6 h-6 text-sefere-gold-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Stops</p>
              <p className="font-bold text-sefere-gold-600">
                {routePlan ? `${routePlan.stops_count}` : "---"}
              </p>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="text-center">
              <Clock className="w-6 h-6 text-blue-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Time</p>
              <p className="font-bold text-blue-600">~25 min</p>
            </div>
          </div>
        </div>
      </div>

      {/* THE MAP CONTAINER (using the new component) */}
      <div className="flex-1 mx-4 my-4 bg-gray-100 rounded-lg border border-gray-200 overflow-hidden shadow-inner" >
        {routePlan ? (
          <Suspense fallback={<MapLoadingFallback />}>
            <SefereMap routeData={routePlan} />
          </Suspense>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-3 p-8">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center mx-auto">
                {isLoading ? <Loader2 className="w-10 h-10 text-gray-400 animate-spin" /> : <MapPin className="w-10 h-10 text-gray-400" />}
              </div>
              <div>
                <p className="text-xl font-semibold text-gray-600">
                  {isLoading ? "Finding Route..." : error ? "Error" : "Plan Your Journey"}
                </p>
                <p className="text-sm text-gray-500">
                  {error ? error : "Select start and end points to see your route"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* YOUR ORIGINAL LOCATION SELECTORS */}
      <div className="p-4 bg-white border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-3">Plan Your Journey</h2>
        <div className="space-y-3">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10"><div className="w-3 h-3 bg-sefere-green-500 rounded-full"></div></div>
            <Select value={startLocation} onValueChange={setStartLocation}>
              <SelectTrigger className="pl-9"><SelectValue placeholder="From where?" /></SelectTrigger>
              <SelectContent>{locations.map((loc) => (<SelectItem key={loc} value={loc}>{loc}</SelectItem>))}</SelectContent>
            </Select>
          </div>
          <div className="flex justify-center"><Button variant="outline" size="icon" onClick={swapLocations} className="rounded-full"><ArrowUpDown className="w-4 h-4" /></Button></div>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10"><MapPin className="w-3 h-3 text-sefere-red-500" fill="currentColor" /></div>
            <Select value={endLocation} onValueChange={setEndLocation}>
              <SelectTrigger className="pl-9"><SelectValue placeholder="To where?" /></SelectTrigger>
              <SelectContent>{locations.map((loc) => (<SelectItem key={loc} value={loc}>{loc}</SelectItem>))}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button onClick={handlePlanRoute} className="bg-sefere-green-500 hover:bg-sefere-green-600 text-white" disabled={!startLocation || !endLocation || isLoading}>
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin"/> : <Navigation className="w-4 h-4 mr-2" />}
              {isLoading ? "Searching..." : "Find Route"}
            </Button>
            {routePlan && (<div className="bg-sefere-green-50 border border-sefere-green-200 rounded-md flex items-center justify-center"><span className="text-lg font-bold text-sefere-green-600">12 ETB</span></div>)}
          </div>
        </div>
      </div>

      {/* YOUR ORIGINAL BOTTOM NAVIGATION */}
      <nav className="bg-white border-t border-border p-2">
        <div className="flex justify-around">
            <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2"><Home className="w-5 h-5" /><span className="text-xs">Home</span></Button>
            <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2"><Star className="w-5 h-5" /><span className="text-xs">Favorites</span></Button>
            <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2"><User className="w-5 h-5" /><span className="text-xs">Profile</span></Button>
        </div>
      </nav>
    </div>
  );
}