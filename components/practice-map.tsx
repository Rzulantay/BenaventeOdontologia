"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { mapsLink, practiceLocations } from "@/data/site";

// Leaflet needs `window`, so the map renders only in the browser.
const PracticeMapCanvas = dynamic(
  () => import("@/components/practice-map-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="practice-map-loading" role="status">
        Cargando mapa…
      </div>
    ),
  },
);

export function PracticeMap() {
  const [selectedLocation, setSelectedLocation] = useState(practiceLocations[0]);

  return (
    <div className="practice-map">
      <div className="map-location-list" role="group" aria-label="Zonas de atención">
        {practiceLocations.map((location) => {
          const selected = selectedLocation.id === location.id;
          return (
            <button
              type="button"
              className={selected ? "map-location-button map-location-selected" : "map-location-button"}
              key={location.id}
              aria-pressed={selected}
              onClick={() => setSelectedLocation(location)}
            >
              <span className="map-location-pin" aria-hidden="true" />
              {location.name}
            </button>
          );
        })}
      </div>
      <div className="practice-map-frame">
        <PracticeMapCanvas
          selectedLocation={selectedLocation}
          onSelectLocation={setSelectedLocation}
        />
        <a
          className="map-chip"
          href={mapsLink(selectedLocation.mapsQuery)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={14} aria-hidden="true" /> Cómo llegar a {selectedLocation.name}
        </a>
      </div>
      <p className="map-attribution" aria-live="polite">
        {selectedLocation.detail} · Mapa ©{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenStreetMap
        </a>
        . Los marcadores indican la zona, no una dirección exacta.
      </p>
    </div>
  );
}
