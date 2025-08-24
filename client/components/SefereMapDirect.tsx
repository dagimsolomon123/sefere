// components/SefereMapDirect.tsx

import React, { useRef, useEffect, useState } from 'react';
import maplibregl, { Map } from 'maplibre-gl'; // We import the core library directly

// The data structure stays the same
export interface RoutePlan {
  bus_number: string;
  stops_count: number;
  path: {
    name: string;
    location: { lat: number; lng: number };
  }[];
}

interface SefereMapDirectProps {
  routeData: RoutePlan;
}

export default function SefereMapDirect({ routeData }: SefereMapDirectProps) {
  // A ref to hold the HTML element where the map will be rendered
  const mapContainer = useRef<HTMLDivElement | null>(null);
  // A ref to hold the map instance itself, so we can control it
  const map = useRef<Map | null>(null);
  
  // This is the most important part. useEffect runs after the component's HTML is on the page.
  useEffect(() => {
    // Ensure the container exists and we haven't already created a map
    if (map.current || !mapContainer.current) return;

    // --- Create the map instance ---
    map.current = new maplibregl.Map({
      container: mapContainer.current, // The div element to render the map in
      style: { // The free OpenStreetMap style
        version: 8,
        sources: {
          'osm-tiles': {
            type: 'raster',
            tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          },
        },
        layers: [{ id: 'osm-layer', type: 'raster', source: 'osm-tiles' }],
      },
      center: [routeData.path[0].location.lng, routeData.path[0].location.lat], // Initial center [lng, lat]
      zoom: 13,
    });

    // --- Add data to the map AFTER it has loaded its style ---
    map.current.on('load', () => {
      if (!map.current) return; // Safety check

      const routeCoordinates = routeData.path.map(p => [p.location.lng, p.location.lat]);
      
      // Add the route line
      map.current.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: routeCoordinates,
          },
        },
      });

      map.current.addLayer({
        id: 'route-layer',
        type: 'line',
        source: 'route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#2E7D32', 'line-width': 5 },
      });

      // Add a marker for each stop
      routeData.path.forEach(stop => {
        new maplibregl.Marker({ color: "#2E7D32" })
          .setLngLat([stop.location.lng, stop.location.lat])
          .setPopup(new maplibregl.Popup().setText(stop.name)) // Add a popup on click
          .addTo(map.current!);
      });
    });

    // --- Cleanup function ---
    // This runs when the component is removed, preventing memory leaks
    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [routeData]); // The dependency array ensures this runs only when routeData changes

  // The component just renders a div. The useEffect hook does all the magic.
  return (
    <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
  );
}