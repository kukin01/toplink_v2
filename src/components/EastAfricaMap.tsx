
"use client";

import { useEffect, useMemo, useState } from "react";
import L from "leaflet";
import {
  Circle,
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  GeoJSON
} from "react-leaflet";

type EastAfricaMapProps = {
  onReady?: () => void;
};

function MapReady({ onReady }: EastAfricaMapProps) {
  const map = useMap();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      map.invalidateSize();
      onReady?.();
    });

    return () => cancelAnimationFrame(frame);
  }, [map, onReady]);

  return null;
}

function KigaliMarker() {
  const icon = useMemo(
    () =>
      L.divIcon({
        className: "kigali-marker-wrapper",
        html: `
          <div class="kigali-marker">
            <span class="kigali-marker-pulse"></span>
            <span class="kigali-marker-pulse delay"></span> 
            <span class="kigali-marker-core">
            <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                  fill="#FFC400"
                  stroke="#FFF1B8"
                  stroke-width="1.2"
                />
                <circle cx="12" cy="10" r="2.8" fill="#030912"/>
              </svg>
            </span>
          </div>
        `,
        iconSize: [110, 100],
        iconAnchor: [55, 48],
      }),
    [],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      const element = document.querySelector(".leaflet-container");
  
      console.log("MAP DIMENSIONS:", {
        exists: !!element,
        width: element?.clientWidth,
        height: element?.clientHeight,
      });
    }, 1500);
  
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* <Circle
        center={[-1.9441, 30.0619]}
        radius={18000}
        pathOptions={{
          color: "#FFC400",
          weight: 1,
          opacity: 0.65,
          fillColor: "#FFC400",
          fillOpacity: 0.07,
        }}
      /> */}
      <Marker position={[-1.9441, 30.0619]} icon={icon} />
    </>
  );
}

export default function EastAfricaMap({ onReady }: EastAfricaMapProps) {
  const cartoKey = process.env.NEXT_PUBLIC_CARTO_KEY;
  const [rwandaData, setRwandaData] = useState<any>(null);
  const [mapKey, setMapKey] = useState(0);

  useEffect(()=>{
    setMapKey((currentKey)=>currentKey +1)
  }, [])

  useEffect(() => {
    if (!cartoKey) {
      console.error("NEXT_PUBLIC_CARTO_KEY is missing");
    }
  }, [cartoKey]);


  useEffect(() => {
    fetch("/data/rwanda.geojson")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load Rwanda boundary");
        }
        return response.json();
      })
      .then(setRwandaData)
      .catch(console.error);
  }, []);

  return (
    <div className="kigali-map-shell">
      <MapContainer
        key={mapKey}
        center={[-1.9441, 30.0619]}
        zoom={8.25}
        zoomSnap={0.25}
        zoomControl={false}
        scrollWheelZoom={false}
        dragging={false}
        attributionControl
        className="kigali-map"
        style={{ width: "100%", height: "100%", minHeight:"420px" }}
      >
        <TileLayer
          url={`https://basemaps.cartocdn.com/rastertiles/dark_nolabels/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoKey ?? "")}`}
          maxZoom={20}
          eventHandlers={{
            tileerror: () => {
              console.error("CARTO tile request failed");
            },
            load: () => {
              console.log("CARTO tiles loaded successfully");
            },
          }}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {rwandaData && (
          <GeoJSON
            data={rwandaData}
            style={{
              color:"#FFC400",
              weight: 0.5,
              opacity: 1,
              fillColor: "#FFC400",
              fillOpacity: 0.12
            }}
          />
        )}

        <KigaliMarker />
        <MapReady onReady={onReady} />
      </MapContainer>

      <div className="kigali-map-vignette" />

      <div className="kigali-map-coordinate">
        <span className="kigali-map-coordinate-dot" />
        RWANDA · EAST AFRICA
      </div>
    </div>
  );
}
