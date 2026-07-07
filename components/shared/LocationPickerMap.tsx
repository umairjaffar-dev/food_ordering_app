"use client";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";

// react-leaflet doesn't ship marker images in a way that bundlers resolve
// automatically, so the default marker silently renders broken. Pointing the
// icon at the same CDN version we installed sidesteps that entirely.
const pinIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface LocationPickerMapProps {
  center: { lat: number; lng: number };
  markerPosition: { lat: number; lng: number };
  onPick: (coords: { lat: number; lng: number }) => void;
}

/** Renders nothing visually — just listens for map clicks and reports them up. */
function ClickListener({ onPick }: { onPick: LocationPickerMapProps["onPick"] }) {
  useMapEvents({
    click(event) {
      onPick({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });
  return null;
}

export function LocationPickerMap({ center, markerPosition, onPick }: LocationPickerMapProps) {
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={14}
      scrollWheelZoom={false}
      style={{ height: "280px", width: "100%", borderRadius: "0.75rem", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[markerPosition.lat, markerPosition.lng]} icon={pinIcon} />
      <ClickListener onPick={onPick} />
    </MapContainer>
  );
}
