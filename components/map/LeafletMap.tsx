"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const pin = L.divIcon({
  className: "",
  html: `<span style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:9999px 9999px 9999px 4px;transform:rotate(-45deg);background:#5558d0;border:3px solid #fff;box-shadow:0 8px 20px rgba(27,31,59,.35)"><span style="width:14px;height:14px;border-radius:9999px;background:#fff;transform:rotate(45deg)"></span></span>`,
  iconSize: [44, 44],
  iconAnchor: [8, 44],
  popupAnchor: [14, -40],
});

export default function LeafletMap({ lat, lng, label, zoom }: { lat: number; lng: number; label: string; zoom: number }) {
  return (
    <MapContainer center={[lat, lng]} zoom={zoom} scrollWheelZoom={false} className="h-full min-h-[280px] w-full" attributionControl>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[lat, lng]} icon={pin} title={label} alt={label}>
        <Popup><strong>{label}</strong><br />Approximate location, Mirpur 10</Popup>
      </Marker>
    </MapContainer>
  );
}
