import { Bus, MapPin } from "lucide-react";

interface RouteData {
  id: number;
  number: string;
  stations: string[];
  price: number;
}

interface SimpleMapProps {
  selectedRoute: RouteData | null;
  startLocation: string;
  endLocation: string;
}

// Mock coordinates for Addis Ababa locations (relative positions)
const locationCoords: Record<string, { x: number; y: number }> = {
  "Merkato": { x: 20, y: 60 },
  "Arat Kilo": { x: 40, y: 45 },
  "6 Kilo": { x: 55, y: 35 },
  "Bole": { x: 70, y: 55 },
  "Meskel Square": { x: 50, y: 50 },
  "4 Kilo": { x: 45, y: 40 },
  "Piazza": { x: 45, y: 30 },
  "CMC": { x: 75, y: 40 },
  "Gerji": { x: 80, y: 45 },
  "Bole Airport": { x: 85, y: 60 },
  "Addis Ketema": { x: 35, y: 35 },
  "Akaky Kaliti": { x: 25, y: 75 },
  "Arada": { x: 42, y: 38 },
  "Gullele": { x: 30, y: 25 },
  "Kirkos": { x: 48, y: 55 },
  "Kolfe Keranio": { x: 15, y: 50 },
  "Lideta": { x: 35, y: 45 },
  "Nifas Silk-Lafto": { x: 60, y: 70 },
  "Yeka": { x: 65, y: 30 },
  "Megenagna": { x: 75, y: 50 }
};

export default function SimpleMap({ selectedRoute, startLocation, endLocation }: SimpleMapProps) {
  const getLocationCoord = (location: string) => {
    return locationCoords[location] || { x: 50, y: 50 };
  };

  const startCoord = startLocation ? getLocationCoord(startLocation) : null;
  const endCoord = endLocation ? getLocationCoord(endLocation) : null;

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-sefere-green-50 to-white">
      {/* Map Background */}
      <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100">
        {/* City boundary outline */}
        <ellipse
          cx="50"
          cy="50"
          rx="45"
          ry="35"
          fill="none"
          stroke="#10b981"
          strokeWidth="0.5"
          strokeDasharray="2,2"
          opacity="0.3"
        />
        
        {/* Major roads */}
        <line x1="10" y1="50" x2="90" y2="50" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.6" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.6" />
        <line x1="20" y1="30" x2="80" y2="70" stroke="#cbd5e1" strokeWidth="0.6" opacity="0.4" />
        <line x1="20" y1="70" x2="80" y2="30" stroke="#cbd5e1" strokeWidth="0.6" opacity="0.4" />

        {/* Route line when selected */}
        {selectedRoute && startCoord && endCoord && (
          <g>
            <line
              x1={startCoord.x}
              y1={startCoord.y}
              x2={endCoord.x}
              y2={endCoord.y}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5,3"
              opacity="0.8"
            />
            
            {/* Route stations */}
            {selectedRoute.stations.map((station, index) => {
              const coord = getLocationCoord(station);
              return (
                <g key={station}>
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r="2"
                    fill={index === 0 ? "#10b981" : index === selectedRoute.stations.length - 1 ? "#ef4444" : "#f59e0b"}
                    stroke="white"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* All location markers */}
        {Object.entries(locationCoords).map(([location, coord]) => {
          const isStart = location === startLocation;
          const isEnd = location === endLocation;
          const isHighlighted = isStart || isEnd;
          
          return (
            <g key={location}>
              <circle
                cx={coord.x}
                cy={coord.y}
                r={isHighlighted ? "1.5" : "0.8"}
                fill={isStart ? "#10b981" : isEnd ? "#ef4444" : "#6b7280"}
                opacity={isHighlighted ? "1" : "0.4"}
                stroke="white"
                strokeWidth="0.5"
              />
              
              {/* Location labels for highlighted points */}
              {isHighlighted && (
                <text
                  x={coord.x}
                  y={coord.y - 3}
                  textAnchor="middle"
                  fontSize="2.5"
                  fill="#1f2937"
                  fontWeight="600"
                  className="pointer-events-none"
                >
                  {location}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Overlay markers for start/end points */}
      {startCoord && (
        <div 
          className="absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center"
          style={{ 
            left: `${startCoord.x}%`, 
            top: `${startCoord.y}%` 
          }}
        >
          <div className="w-6 h-6 bg-sefere-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <Bus className="w-3 h-3 text-white" />
          </div>
        </div>
      )}

      {endCoord && (
        <div 
          className="absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center"
          style={{ 
            left: `${endCoord.x}%`, 
            top: `${endCoord.y}%` 
          }}
        >
          <div className="w-6 h-6 bg-sefere-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin className="w-3 h-3 text-white" fill="currentColor" />
          </div>
        </div>
      )}

      {/* Default state when no route selected */}
      {!selectedRoute && (!startLocation || !endLocation) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2">
            <MapPin className="w-12 h-12 text-sefere-green-300 mx-auto" />
            <p className="text-sefere-green-600 font-medium">Select locations to view route</p>
            <p className="text-sm text-muted-foreground">Choose your starting point and destination</p>
          </div>
        </div>
      )}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-sefere-green-500 rounded-full"></div>
          <span>Start</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-sefere-red-500 rounded-full"></div>
          <span>Destination</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 bg-sefere-gold-400"></div>
          <span>Route</span>
        </div>
      </div>
    </div>
  );
}
