import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

type LatLng = [number, number];

const DEFAULT_CENTER: LatLng = [51.505, -0.09];

function Recenter({ center }: { center: LatLng }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

export default function MapView() {
  const [center, setCenter] = useState<LatLng>(DEFAULT_CENTER);
  const [hasLocation, setHasLocation] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) return;

    let mounted = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!mounted) return;
        const { latitude, longitude } = pos.coords;
        setCenter([latitude, longitude]);
        setHasLocation(true);
      },
      (err) => {
        // Keep default center on error. Could extend to show a message.
        // eslint-disable-next-line no-console
        console.warn("Geolocation error:", err.message);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <MapContainer
      className="map"
      center={center}
      zoom={13}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Recenter center={center} />
    </MapContainer>
  );
}
