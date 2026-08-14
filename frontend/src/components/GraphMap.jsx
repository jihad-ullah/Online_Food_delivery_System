import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const DHAKA_CENTER = [23.78, 90.399];

function nodeById(nodes, id) {
  return nodes.find((n) => n.id === id);
}

// Recenters/zooms the map whenever the active route changes, and
// draws + animates a little delivery-rider dot travelling along it.
function RouteController({ nodes, route }) {
  const map = useMap();
  const riderRef = useRef(null);
  const rafRef = useRef(null);

  const pathIds = route?.path || [];
  const latlngs = useMemo(
    () =>
      pathIds
        .map((id) => nodeById(nodes, id))
        .filter(Boolean)
        .map((n) => [n.lat, n.lng]),
    [pathIds, nodes]
  );

  useEffect(() => {
    if (latlngs.length > 1) {
      map.flyToBounds(latlngs, { padding: [60, 60], duration: 0.9, maxZoom: 15 });
    }
  }, [latlngs, map]);

  useEffect(() => {
    if (!riderRef.current) return;
    cancelAnimationFrame(rafRef.current);
    if (latlngs.length < 2) {
      riderRef.current.setStyle({ opacity: 0, fillOpacity: 0 });
      return;
    }

    riderRef.current.setStyle({ opacity: 1, fillOpacity: 1 });
    const durationMs = 2600;
    const start = performance.now();
    const segCount = latlngs.length - 1;

    function tick(now) {
      const t = ((now - start) % durationMs) / durationMs; // 0..1 loop
      const segFloat = t * segCount;
      const segIndex = Math.min(Math.floor(segFloat), segCount - 1);
      const segT = segFloat - segIndex;
      const [lat1, lng1] = latlngs[segIndex];
      const [lat2, lng2] = latlngs[segIndex + 1];
      const lat = lat1 + (lat2 - lat1) * segT;
      const lng = lng1 + (lng2 - lng1) * segT;
      riderRef.current.setLatLng([lat, lng]);
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [latlngs]);

  if (latlngs.length < 2) return null;

  return (
    <CircleMarker
      ref={riderRef}
      center={latlngs[0]}
      radius={6}
      pathOptions={{ color: "#ff8a00", weight: 3, fillColor: "#ffffff", fillOpacity: 1 }}
      className="graph-map__rider-marker"
    />
  );
}

export default function GraphMap({ nodes, edges, route, fromId, toId }) {
  const pathIds = route?.path || [];
  const pathKey = pathIds.join("-");

  const routeLatLngs = pathIds
    .map((id) => nodeById(nodes, id))
    .filter(Boolean)
    .map((n) => [n.lat, n.lng]);

  const highlightedEdgeKeys = new Set();
  for (let i = 0; i < pathIds.length - 1; i++) {
    highlightedEdgeKeys.add(`${pathIds[i]}__${pathIds[i + 1]}`);
    highlightedEdgeKeys.add(`${pathIds[i + 1]}__${pathIds[i]}`);
  }

  return (
    <div className="graph-map">
      <MapContainer
        center={DHAKA_CENTER}
        zoom={11}
        scrollWheelZoom
        className="graph-map__leaflet"
        preferCanvas
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* base road network, drawn as faint straight connectors */}
        {edges.map((e) => {
          const a = nodeById(nodes, e.from);
          const b = nodeById(nodes, e.to);
          if (!a || !b) return null;
          const isHighlighted = highlightedEdgeKeys.has(`${e.from}__${e.to}`);
          if (isHighlighted) return null; // drawn on top separately, brighter
          return (
            <Polyline
              key={`${e.from}-${e.to}`}
              positions={[
                [a.lat, a.lng],
                [b.lat, b.lng],
              ]}
              pathOptions={{ color: "#64748b", weight: 1.6, opacity: 0.6 }}
            />
          );
        })}

        {/* the computed fastest route: a white "casing" underneath a
            bold amber line on top, the same look Google Maps uses so
            the route reads clearly over the colourful streets */}
        {routeLatLngs.length > 1 && (
          <>
            <Polyline
              key={`${pathKey}-casing`}
              positions={routeLatLngs}
              pathOptions={{ color: "#ffffff", weight: 8, opacity: 0.9, lineCap: "round", lineJoin: "round" }}
            />
            <Polyline
              key={pathKey}
              positions={routeLatLngs}
              pathOptions={{ color: "#ff8a00", weight: 5, opacity: 1, lineCap: "round", lineJoin: "round" }}
              className="graph-map__route-line"
            />
          </>
        )}

        {/* every location as a small dot; on-path ones are bigger + labelled */}
        {nodes.map((n) => {
          const isFrom = n.id === fromId;
          const isTo = n.id === toId;
          const onPath = pathIds.includes(n.id);
          const color = isFrom ? "#0f9c94" : isTo ? "#e2790a" : onPath ? "#ff8a00" : "#334155";
          const radius = isFrom || isTo ? 8 : onPath ? 6 : 3.5;

          return (
            <CircleMarker
              key={n.id}
              center={[n.lat, n.lng]}
              radius={radius}
              pathOptions={{
                color: "#ffffff",
                weight: isFrom || isTo ? 3 : onPath ? 2 : 1.4,
                fillColor: color,
                fillOpacity: 0.95,
              }}
            >
              {(onPath || isFrom || isTo) && (
                <Tooltip permanent direction="top" offset={[0, -6]} className="graph-map__label">
                  {n.name}
                </Tooltip>
              )}
              {!(onPath || isFrom || isTo) && <Tooltip>{n.name}</Tooltip>}
            </CircleMarker>
          );
        })}

        <RouteController nodes={nodes} route={route} />
      </MapContainer>
    </div>
  );
}
