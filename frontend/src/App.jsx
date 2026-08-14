import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import RouteSelector from "./components/RouteSelector.jsx";
import GraphMap from "./components/GraphMap.jsx";
import ResultPanel from "./components/ResultPanel.jsx";
import RoadsTable from "./components/RoadsTable.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import { fetchGraph, fetchShortestPath, fetchTraffic } from "./api.js";

export default function App() {
  const [view, setView] = useState("optimizer"); // "optimizer" | "admin"

  const [graph, setGraph] = useState(null);
  const [graphError, setGraphError] = useState(null);

  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");

  const [route, setRoute] = useState(null);
  const [routeError, setRouteError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [trafficOverride, setTrafficOverride] = useState("auto");
  const [currentTraffic, setCurrentTraffic] = useState(null);

  function loadGraph() {
    fetchGraph()
      .then((data) => {
        setGraph(data);
        setGraphError(null);
      })
      .catch((err) => setGraphError(err.message));
  }

  useEffect(() => {
    loadGraph();
  }, []);

  // Keep the header's traffic badge in sync with the real clock (or
  // the manual override), refreshing every minute so "Auto" reflects
  // rush hour starting/ending without needing a page reload.
  useEffect(() => {
    let cancelled = false;
    function refresh() {
      fetchTraffic(trafficOverride)
        .then((data) => !cancelled && setCurrentTraffic(data))
        .catch(() => {});
    }
    refresh();
    const interval = setInterval(refresh, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [trafficOverride]);

  async function handleSubmit() {
    if (!fromId || !toId) return;
    setLoading(true);
    setRouteError(null);
    try {
      const data = await fetchShortestPath(fromId, toId, trafficOverride);
      setRoute(data);
    } catch (err) {
      setRoute(null);
      setRouteError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSwap() {
    setFromId(toId);
    setToId(fromId);
  }

  // When the admin panel changes the graph, refresh it and clear any
  // stale route that may reference a now-deleted location/road.
  function handleGraphChanged() {
    loadGraph();
    setRoute(null);
    setRouteError(null);
  }

  if (graphError) {
    return (
      <div className="app-shell app-shell--error">
        <p>Could not reach the backend API. Is it running on port 5000?</p>
        <p className="app-shell__detail">{graphError}</p>
      </div>
    );
  }

  if (!graph) {
    return (
      <div className="app-shell app-shell--loading">
        <div className="loader" aria-label="Loading" />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header
        view={view}
        onViewChange={setView}
        locationCount={graph.nodes.length}
        roadCount={graph.edges.length}
        traffic={currentTraffic}
      />

      {view === "admin" ? (
        <AdminPanel onGraphChanged={handleGraphChanged} />
      ) : (
        <main className="layout">
          <section className="layout__map">
            <GraphMap nodes={graph.nodes} edges={graph.edges} route={route} fromId={fromId} toId={toId} />
            <RoadsTable nodes={graph.nodes} edges={graph.edges} />
          </section>

          <section className="layout__panel">
            <RouteSelector
              nodes={graph.nodes}
              fromId={fromId}
              toId={toId}
              onFromChange={setFromId}
              onToChange={setToId}
              onSubmit={handleSubmit}
              onSwap={handleSwap}
              loading={loading}
              trafficOverride={trafficOverride}
              onTrafficOverrideChange={setTrafficOverride}
            />
            <ResultPanel route={route} error={routeError} />
          </section>
        </main>
      )}

      <footer className="site-footer">
        <p>Built with React &amp; Express &middot; route weights minimise total travel time via Dijkstra&rsquo;s algorithm, scaled for real-time-of-day traffic.</p>
      </footer>
    </div>
  );
}
