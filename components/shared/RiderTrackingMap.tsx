"use client";

import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";

const branchIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// A visually distinct marker (via CSS filter) so the moving rider is easy to
// tell apart from the fixed branch/destination pins.
const riderIcon = L.divIcon({
  className: "",
  html: '<div style="font-size: 28px; transform: translate(-50%, -100%);">🛵</div>',
  iconSize: [28, 28],
});

interface LatLng {
  lat: number;
  lng: number;
}

export function RiderTrackingMap({
  branchPos,
  destinationPos,
  riderPos,
}: {
  branchPos: LatLng;
  destinationPos: LatLng;
  riderPos: LatLng;
}) {
  const bounds: [number, number][] = [
    [branchPos.lat, branchPos.lng],
    [destinationPos.lat, destinationPos.lng],
  ];

  return (
    <MapContainer
      bounds={bounds}
      boundsOptions={{ padding: [40, 40] }}
      scrollWheelZoom={false}
      style={{ height: "280px", width: "100%", borderRadius: "0.75rem", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline
        positions={bounds}
        pathOptions={{ color: "#737373", dashArray: "6 8", weight: 2 }}
      />
      <Marker position={[branchPos.lat, branchPos.lng]} icon={branchIcon} />
      <Marker position={[destinationPos.lat, destinationPos.lng]} icon={branchIcon} />
      <Marker position={[riderPos.lat, riderPos.lng]} icon={riderIcon} />
    </MapContainer>
  );
}
