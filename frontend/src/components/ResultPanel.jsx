import { useEffect, useState } from "react";
import { AlertTriangle, Clock, Compass, Fuel, Milestone, MapPinned } from "lucide-react";
import TrafficBadge from "./TrafficBadge.jsx";

function useCountUp(target, durationMs = 700) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target == null) {
      setValue(0);
      return;
    }
    let raf;
    const start = performance.now();
    const from = 0;

    function tick(now) {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setValue(Math.round(from + (target - from) * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return value;
}

export default function ResultPanel({ route, error }) {
  const time = useCountUp(route?.totalTime ?? null);
  const money = useCountUp(route?.totalMoney ?? null);
  const distance = route?.totalDistanceKm ?? null;

  if (error) {
    return (
      <div className="result-panel result-panel--error" role="alert">
        <p className="result-panel__error-title">
          <AlertTriangle size={16} /> Route not found
        </p>
        <p>{error}</p>
      </div>
    );
  }

  if (!route) {
    return (
      <div className="result-panel result-panel--empty">
        <Compass size={26} className="result-panel__empty-icon" />
        <p>Pick a pickup point and a drop-off point, then run the optimizer.</p>
        <p className="result-panel__hint">
          The route is calculated with Dijkstra&rsquo;s algorithm, minimising total travel time.
        </p>
      </div>
    );
  }

  return (
    <div className="result-panel">
      {route.traffic && (
        <div className="result-panel__traffic">
          <TrafficBadge traffic={route.traffic} />
        </div>
      )}

      <div className="result-panel__meter">
        <div className="meter-block">
          <span className="meter-block__label">
            <Clock size={12} /> Time
          </span>
          <span className="meter-block__value">
            {time}
            <small>min</small>
          </span>
        </div>
        <div className="meter-block meter-block--distance">
          <span className="meter-block__label">
            <Milestone size={12} /> Distance
          </span>
          <span className="meter-block__value">
            {distance}
            <small>km</small>
          </span>
        </div>
        <div className="meter-block meter-block--accent">
          <span className="meter-block__label">
            <Fuel size={12} /> Fuel cost
          </span>
          <span className="meter-block__value">
            &#2547;{money}
            <small>taka</small>
          </span>
        </div>
      </div>

      <p className="result-panel__stops-heading">
        <MapPinned size={13} /> Stops along the route
      </p>
      <ol className="result-panel__stops">
        {route.stops.map((stop, i) => (
          <li key={stop.id}>
            <span className="result-panel__stop-index">{i + 1}</span>
            <span>{stop.name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
