"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { divIcon } from "leaflet";
import { site } from "@/data/site";

const locationIcon = divIcon({
  className: "practice-map-leaflet-icon",
  html: '<span class="practice-map-pin" aria-hidden="true"></span>',
  iconSize: [28, 36],
  iconAnchor: [14, 34],
  popupAnchor: [0, -32],
});

export default function PracticeMapCanvas() {
  const { latitude, longitude, zoom } = site.mapLocation;

  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={zoom}
      minZoom={10}
      maxZoom={18}
      scrollWheelZoom={false}
      aria-label={`Mapa de ubicación de ${site.name}`}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <Marker position={[latitude, longitude]} icon={locationIcon}>
        <Popup>
          <strong>{site.name}</strong>
          <br />
          {site.address.street}, {site.address.city}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
