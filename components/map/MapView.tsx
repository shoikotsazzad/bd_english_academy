"use client";

import dynamic from "next/dynamic";

// Leaflet needs the browser, so it loads on the client only, after the page.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="flex h-full w-full items-center justify-center bg-lavender-50 text-sm text-muted">Loading map…</div>,
});

export function MapView({ lat, lng, label, zoom = 16, className = "" }: { lat: number; lng: number; label: string; zoom?: number; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-lavender-50 ring-1 ring-line ${className}`}>
      <LeafletMap lat={lat} lng={lng} label={label} zoom={zoom} />
    </div>
  );
}
