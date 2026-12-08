"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import { site } from "@/data/site";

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
  return (
    <div className="practice-map">
      <div className="practice-map-frame">
        <PracticeMapCanvas />
        <a
          className="map-chip"
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={14} aria-hidden="true" /> Cómo llegar
        </a>
      </div>
      <p className="map-attribution">
        Mapa ©{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenStreetMap
        </a>{" "}
        · Ubicación referencial; usa «Cómo llegar» para la ruta exacta.
      </p>
    </div>
  );
}
