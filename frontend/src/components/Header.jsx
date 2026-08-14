import { Bike, MapPin, Route, Zap } from "lucide-react";
import TrafficBadge from "./TrafficBadge.jsx";

export default function Header({ view, onViewChange, locationCount, roadCount, traffic }) {
  return (
    <header className="site-header">
      <div className="site-header__top">
        <div className="site-header__brand">
          <div className="site-header__mark" aria-hidden="true">
            <Bike size={22} strokeWidth={2.2} />
          </div>
          <div className="site-header__titles">
            <p className="site-header__eyebrow">Dhaka City Delivery Network</p>
            <h1 className="site-header__title">Delivery Route Optimizer</h1>
          </div>
        </div>

        <nav className="site-header__nav">
          <button
            type="button"
            className={view === "optimizer" ? "site-header__tab site-header__tab--active" : "site-header__tab"}
            onClick={() => onViewChange("optimizer")}
          >
            Optimizer
          </button>
          <button
            type="button"
            className={view === "admin" ? "site-header__tab site-header__tab--active" : "site-header__tab"}
            onClick={() => onViewChange("admin")}
          >
            Admin
          </button>
        </nav>
      </div>

      <div className="site-header__stats">
        <span className="stat-pill">
          <MapPin size={14} />
          {locationCount ?? "—"} locations
        </span>
        <span className="stat-pill">
          <Route size={14} />
          {roadCount ?? "—"} roads mapped
        </span>
        <span className="stat-pill stat-pill--accent">
          <Zap size={14} />
          Powered by Dijkstra&rsquo;s algorithm
        </span>
        <TrafficBadge traffic={traffic} />
      </div>
    </header>
  );
}
