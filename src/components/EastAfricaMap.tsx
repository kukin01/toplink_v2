"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import {
  setWorkerUrl,
  type Map as MapLibreMap,
} from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";

type EastAfricaMapProps = {
  onReady?: () => void;
};

const LAND_COLOR = "#12161B";
const GOLD = "#f8be20";

const CARTO_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json";

function addApiKey(url: string, key: string) {
  const parsedUrl = new URL(url);
  parsedUrl.searchParams.set("key", key);
  return parsedUrl.toString();
}

function createKigaliMarker() {
  const element = document.createElement("div");

  element.className = "kigali-marker-wrapper";

  element.innerHTML = `
    <div class="kigali-marker">
      <span class="kigali-marker-pulse"></span>
      <span class="kigali-marker-pulse delay"></span>

      <span class="kigali-marker-core">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
            fill="${GOLD}"
            stroke="#FFF1B8"
            stroke-width="1.2"
          />
          <circle
            cx="12"
            cy="10"
            r="2.8"
            fill="${LAND_COLOR}"
          />
        </svg>
      </span>
    </div>
  `;

  return element;
}

export default function EastAfricaMap({
  onReady,
}: EastAfricaMapProps) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_CARTO_KEY;

    if (!apiKey) {
      console.error("NEXT_PUBLIC_CARTO_KEY is missing");
      return;
    }

    if (!mapContainer.current) return;

    let cancelled = false;
    let map: MapLibreMap | null = null;

    async function initializeMap() {
      try {
        const styleUrl = addApiKey(CARTO_STYLE, apiKey!);

        const styleResponse = await fetch(styleUrl);

        if (!styleResponse.ok) {
          throw new Error(
            `CARTO style request failed: ${styleResponse.status}`
          );
        }

        const style = await styleResponse.json();

        if (cancelled) return;

        console.log("CARTO style loaded:", style.name);
        console.log("CARTO sources:", style.sources);

        const cartoSource = style.sources?.carto;

        if (cartoSource?.url) {
          cartoSource.url = addApiKey(
            cartoSource.url,
            apiKey!
          );
        }

        if (cartoSource?.tiles) {
          cartoSource.tiles = cartoSource.tiles.map(
            (url: string) => addApiKey(url, apiKey!)
          );
        }

        style.layers = style.layers.map((layer: any) => {
          const sourceLayer = layer["source-layer"];

          if (layer.type === "background") {
            return {
              ...layer,
              paint: {
                ...layer.paint,
                "background-color": LAND_COLOR,
              },
            };
          }

          if (
            layer.type === "fill" &&
            ["landcover", "landuse", "park"].includes(sourceLayer)
          ) {
            return {
              ...layer,
              paint: {
                ...layer.paint,
                "fill-color": LAND_COLOR,
              },
            };
          }

          return layer;
        });

        if (cancelled || !mapContainer.current) return;

        map = new maplibregl.Map({
          container: mapContainer.current,
          style,
          center: [30.0619, -1.9441],
          zoom: 7.5,
          zoomSnap: 0.25,
          attributionControl: false,
          interactive: false,
          pitch: 0,
          bearing: 0,
        });

        mapRef.current = map;

        map.on("load", async () => {
          try {
            console.log("MapLibre loaded successfully");

            const response = await fetch("/data/rwanda.geojson");

            if (!response.ok) {
              throw new Error(
                `Could not load Rwanda boundary: ${response.status}`
              );
            }

            const rwandaData = await response.json();

            if (!map || cancelled) return;

            map.addSource("rwanda-boundary", {
              type: "geojson",
              data: rwandaData,
            });

            map.addLayer({
              id: "rwanda-fill",
              type: "fill",
              source: "rwanda-boundary",
              paint: {
                "fill-color": GOLD,
                "fill-opacity": 0.12,
              },
            });

            map.addLayer({
              id: "rwanda-outline",
              type: "line",
              source: "rwanda-boundary",
              paint: {
                "line-color": GOLD,
                "line-width": 1,
                "line-opacity": 1,
              },
            });

            new maplibregl.Marker({
              element: createKigaliMarker(),
              anchor: "center",
            })
              .setLngLat([30.0619, -1.9441])
              .addTo(map);

            map.resize();

            onReadyRef.current?.();

            console.log("CARTO vector map loaded successfully");
          } catch (error) {
            console.error(
              "Could not initialize Rwanda map layer:",
              error
            );
          }
        });

        map.on("error", (event) => {
          console.error("MapLibre map error:", event.error);
        });
      } catch (error) {
        console.error(
          "Could not initialize CARTO vector map:",
          error
        );
      }
    }

    setWorkerUrl(
      new URL(
        "maplibre-gl/dist/maplibre-gl-worker.mjs",
        import.meta.url
      ).toString()
    );

    initializeMap();

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="kigali-map-shell">
      <div ref={mapContainer} className="kigali-map" />
      <div className="kigali-map-vignette" />
    </div>
  );
}