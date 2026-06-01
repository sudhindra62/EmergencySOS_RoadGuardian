import React, { useEffect, memo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Incident } from "../types";

// Static defaults to avoid array reference matching issues
const DEFAULT_CENTER: [number, number] = [11.1271, 78.6569];
const DEFAULT_ZOOM = 7;

// Simulated resource placement helper (static to avoid recreation overhead)
const getSimulatedResourceLocation = (
  lat: number,
  lng: number,
  offsetLat: number,
  offsetLng: number,
): [number, number] => {
  return [lat + offsetLat, lng + offsetLng];
};

// Icons setup
const createCustomIcon = (
  color: string,
  letter: string,
  isPulsing: boolean = false
) => {
  const pulseClass = isPulsing ? "leaflet-marker-pulse-rose" : "";
  return L.divIcon({
    html: `
      <div class="${pulseClass}" style="
        background-color: ${color}; 
        width: 24px; 
        height: 24px; 
        border-radius: 50%; 
        border: 2px solid #020617; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        color: white; 
        font-weight: bold; 
        font-size: 12px;
        box-shadow: 0 0 ${isPulsing ? "15px" : "5px"} ${color};
      ">
        ${letter}
      </div>
    `,
    className: "custom-leaflet-icon",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const iconMapping = {
  incident: createCustomIcon("#e11d48", "!", true), // rose-600
  ambulance: createCustomIcon("#14b8a6", "A"), // teal-500
  hospital: createCustomIcon("#3b82f6", "H"), // blue-500
  police: createCustomIcon("#8b5cf6", "P"), // purple-500
  rescue: createCustomIcon("#f59e0b", "R"), // amber-500
};

// Component to dynamically fly to incident
const MapUpdater: React.FC<{ lat: number; lng: number; zoom: number }> = memo(({
  lat,
  lng,
  zoom,
}) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], zoom, { duration: 1.5 });
  }, [lat, lng, zoom, map]);
  return null;
});

MapUpdater.displayName = "MapUpdater";

interface TamilNaduLiveMapProps {
  selectedIncident: Incident | null;
}

function TamilNaduLiveMapInner({
  selectedIncident,
}: TamilNaduLiveMapProps) {
  // Derive target center with safe robust validation checks
  const center: [number, number] = selectedIncident && selectedIncident.location && typeof selectedIncident.location.lat === 'number' && typeof selectedIncident.location.lng === 'number'
    ? [selectedIncident.location.lat, selectedIncident.location.lng]
    : DEFAULT_CENTER;

  const zoom = selectedIncident && selectedIncident.location ? 12 : DEFAULT_ZOOM;

  const isDispatching =
    selectedIncident?.status === "dispatching" ||
    selectedIncident?.status === "en-route" ||
    selectedIncident?.status === "on-scene";

  return (
    <div className="relative h-full w-full bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden flex flex-col justify-between">
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        <MapUpdater lat={center[0]} lng={center[1]} zoom={zoom} />

        {/* Selected Incident Marker */}
        {selectedIncident && selectedIncident.location && typeof selectedIncident.location.lat === 'number' && typeof selectedIncident.location.lng === 'number' && (
          <Marker
            position={[
              selectedIncident.location.lat,
              selectedIncident.location.lng,
            ]}
            icon={iconMapping.incident}
          >
            <Popup className="bg-slate-900 border border-slate-800 text-slate-200">
              <div className="font-bold text-rose-500 mb-1">
                Target Incident: {selectedIncident.id}
              </div>
              <div className="text-xs">{selectedIncident.description}</div>
            </Popup>
          </Marker>
        )}

        {/* Render simulated dispatched resources if an incident is active */}
        {selectedIncident && isDispatching && (
          <>
            {/* Hospital Marker */}
            {selectedIncident.traumaCenter && (
              <Marker
                position={getSimulatedResourceLocation(
                  selectedIncident.location.lat,
                  selectedIncident.location.lng,
                  0.02,
                  0.03,
                )}
                icon={iconMapping.hospital}
              >
                <Popup className="bg-slate-900 border border-slate-800 text-slate-200">
                  <div className="font-bold text-blue-500 mb-1">
                    {selectedIncident.traumaCenter.name}
                  </div>
                  <div className="text-xs">Level 1 Trauma Care</div>
                </Popup>
              </Marker>
            )}

            {/* Ambulance Marker */}
            {selectedIncident.ambulance && (
              <Marker
                position={getSimulatedResourceLocation(
                  selectedIncident.location.lat,
                  selectedIncident.location.lng,
                  0.01,
                  0.015,
                )}
                icon={iconMapping.ambulance}
              >
                <Popup className="bg-slate-900 border border-slate-800 text-slate-200">
                  <div className="font-bold text-teal-400 mb-1">
                    {selectedIncident.ambulance.id}
                  </div>
                  <div className="text-xs">
                    ETA: {selectedIncident.ambulance.eta}
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Police Marker */}
            {selectedIncident.policeUnit && (
              <Marker
                position={getSimulatedResourceLocation(
                  selectedIncident.location.lat,
                  selectedIncident.location.lng,
                  -0.015,
                  -0.01,
                )}
                icon={iconMapping.police}
              >
                <Popup className="bg-slate-900 border border-slate-800 text-slate-200">
                  <div className="font-bold text-purple-400 mb-1">
                    {selectedIncident.policeUnit.patrolId}
                  </div>
                  <div className="text-xs">
                    Highway Patrol ETA: {selectedIncident.policeUnit.eta}
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Draw Green Corridor Lines */}
            {selectedIncident.traumaCenter && selectedIncident.ambulance && (
              <>
                {/* Ambulance to Incident Corridor */}
                <Polyline
                  positions={[
                    [
                      selectedIncident.location.lat,
                      selectedIncident.location.lng,
                    ],
                    getSimulatedResourceLocation(
                      selectedIncident.location.lat,
                      selectedIncident.location.lng,
                      0.01,
                      0.015,
                    ), // From Ambulance
                  ]}
                  color="#14b8a6"
                  weight={3.5}
                  dashArray="6, 10"
                  className="animated-ambulance-line"
                  pathOptions={{ className: "animated-ambulance-line" }}
                />

                {/* Incident to Hospital Corridor */}
                <Polyline
                  positions={[
                    [
                      selectedIncident.location.lat,
                      selectedIncident.location.lng,
                    ],
                    getSimulatedResourceLocation(
                      selectedIncident.location.lat,
                      selectedIncident.location.lng,
                      0.02,
                      0.03,
                    ), // To Hospital
                  ]}
                  color="#06b6d4"
                  weight={4}
                  dashArray="8, 12"
                  className="animated-corridor-line"
                  pathOptions={{ className: "animated-corridor-line" }}
                />

                {/* Police Unit to Incident Corridor */}
                {selectedIncident.policeUnit && (
                  <Polyline
                    positions={[
                      [
                        selectedIncident.location.lat,
                        selectedIncident.location.lng,
                      ],
                      getSimulatedResourceLocation(
                        selectedIncident.location.lat,
                        selectedIncident.location.lng,
                        -0.015,
                        -0.01,
                      ), // From Police Patrol
                    ]}
                    color="#8b5cf6"
                    weight={3}
                    dashArray="6, 10"
                    className="animated-corridor-line"
                    pathOptions={{ className: "animated-corridor-line" }}
                  />
                )}
              </>
            )}
          </>
        )}
      </MapContainer>

      {/* Map Header Indicators */}
      <div className="absolute top-4 left-4 right-4 z-[400] flex items-center justify-between text-[10px] text-slate-200 font-mono pointer-events-none">
        <span className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded shadow-lg backdrop-blur">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          TMS-GIS OVERLAY: ACTIVE
        </span>
        <span className="bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded shadow-lg backdrop-blur">
          OSM: {zoom === DEFAULT_ZOOM ? "STATE WIDE" : "TACTICAL ZOOM"}
        </span>
      </div>

      {/* Map Bottom Legends overlay */}
      <div className="absolute bottom-4 left-4 z-[400] pointer-events-none">
        <div className="flex flex-col gap-3 text-xs font-mono text-slate-300 bg-slate-900/80 border border-slate-800 px-4 py-3 rounded-lg shadow-lg backdrop-blur">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Incident
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Hospital
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500" /> Ambulance
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Police
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-teal-400 inline-block" /> Corridor Route
          </span>
        </div>
      </div>
    </div>
  );
}

// Memoize TamilNaduLiveMap based on custom state tracker comparison
const TamilNaduLiveMap = memo(TamilNaduLiveMapInner, (prevProps, nextProps) => {
  // If incident ids match, and overall properties that affect map representation are identical, skip redraw
  if (prevProps.selectedIncident === nextProps.selectedIncident) return true;
  if (!prevProps.selectedIncident || !nextProps.selectedIncident) return false;
  
  return (
    prevProps.selectedIncident.id === nextProps.selectedIncident.id &&
    prevProps.selectedIncident.status === nextProps.selectedIncident.status &&
    prevProps.selectedIncident.location.lat === nextProps.selectedIncident.location.lat &&
    prevProps.selectedIncident.location.lng === nextProps.selectedIncident.location.lng &&
    prevProps.selectedIncident.traumaCenter?.name === nextProps.selectedIncident.traumaCenter?.name &&
    prevProps.selectedIncident.ambulance?.eta === nextProps.selectedIncident.ambulance?.eta &&
    prevProps.selectedIncident.policeUnit?.patrolId === nextProps.selectedIncident.policeUnit?.patrolId
  );
});

TamilNaduLiveMap.displayName = "TamilNaduLiveMap";

export default TamilNaduLiveMap;
