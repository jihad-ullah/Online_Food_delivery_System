/**
 * server.js
 * ------------------------------------------------------------------
 * Express API for the Delivery Route Optimizer.
 *
 * Public endpoints
 *   GET  /api/health                -> {status: "ok"}
 *   GET  /api/graph                 -> {nodes, edges}
 *   GET  /api/traffic               -> current traffic condition (auto, by real Dhaka clock time)
 *   POST /api/shortest-path         -> {path, totalTime, totalMoney, totalDistanceKm, stops, traffic}
 *
 * Admin endpoints (require header  x-admin-key: <ADMIN_KEY>)
 *   POST   /api/admin/nodes         -> add a location
 *   PUT    /api/admin/nodes/:id     -> edit a location
 *   DELETE /api/admin/nodes/:id     -> remove a location (+ its roads)
 *   POST   /api/admin/edges         -> add a road
 *   PUT    /api/admin/edges/:id     -> edit a road's time/distance
 *   DELETE /api/admin/edges/:id     -> remove a road
 *   POST   /api/admin/reset         -> wipe runtime edits, restore seed data
 *
 * The admin key defaults to "admin123" for local development. Set
 * the ADMIN_KEY environment variable to change it - see README.
 * ------------------------------------------------------------------
 */

const express = require("express");
const cors = require("cors");
const store = require("./store");
const { findShortestPath } = require("./dijkstra");
const { resolveCondition } = require("./traffic");

const app = express();
const PORT = process.env.PORT || 5000;
const ADMIN_KEY = process.env.ADMIN_KEY || "admin123";

app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------
// Public routes
// ---------------------------------------------------------------
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/graph", (_req, res) => {
  res.json(store.getGraph());
});

app.get("/api/traffic", (req, res) => {
  const override = typeof req.query.condition === "string" ? req.query.condition : null;
  const condition = resolveCondition(override);
  res.json(condition);
});

app.post("/api/shortest-path", (req, res) => {
  const { from, to, traffic } = req.body || {};
  const { nodes, edges } = store.getGraph();

  if (!from || !to) {
    return res.status(400).json({ error: "Both 'from' and 'to' node ids are required." });
  }

  const validIds = new Set(nodes.map((n) => n.id));
  if (!validIds.has(from) || !validIds.has(to)) {
    return res.status(404).json({ error: "Unknown location id." });
  }
  if (from === to) {
    return res.status(400).json({ error: "Pickup and destination must be different locations." });
  }

  const condition = resolveCondition(traffic);
  const result = findShortestPath(nodes, edges, from, to, condition.multiplier);
  if (!result) {
    return res.status(404).json({ error: "No route exists between these two locations." });
  }

  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const stops = result.path.map((id) => nodeById[id]);

  res.json({
    from,
    to,
    path: result.path,
    stops,
    totalTime: result.totalTime,
    totalMoney: result.totalMoney,
    totalDistanceKm: result.totalDistanceKm,
    traffic: condition,
  });
});

// ---------------------------------------------------------------
// Admin auth guard
// ---------------------------------------------------------------
function requireAdmin(req, res, next) {
  const key = req.header("x-admin-key");
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Invalid or missing admin key." });
  }
  next();
}

app.post("/api/admin/login", (req, res) => {
  const { key } = req.body || {};
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Incorrect admin key." });
  }
  res.json({ ok: true });
});

// ---------------------------------------------------------------
// Admin routes - locations
// ---------------------------------------------------------------
app.post("/api/admin/nodes", requireAdmin, (req, res) => {
  try {
    const node = store.addNode(req.body || {});
    res.status(201).json(node);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/admin/nodes/:id", requireAdmin, (req, res) => {
  try {
    const node = store.updateNode(req.params.id, req.body || {});
    res.json(node);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/admin/nodes/:id", requireAdmin, (req, res) => {
  try {
    store.deleteNode(req.params.id);
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---------------------------------------------------------------
// Admin routes - roads
// ---------------------------------------------------------------
app.post("/api/admin/edges", requireAdmin, (req, res) => {
  try {
    const edge = store.addEdge(req.body || {});
    res.status(201).json(edge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/admin/edges/:id", requireAdmin, (req, res) => {
  try {
    const edge = store.updateEdge(req.params.id, req.body || {});
    res.json(edge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/admin/edges/:id", requireAdmin, (req, res) => {
  try {
    store.deleteEdge(req.params.id);
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/admin/reset", requireAdmin, (_req, res) => {
  store.resetToSeed();
  res.json(store.getGraph());
});

app.listen(PORT, () => {
  console.log(`Delivery Route Optimizer API running on http://localhost:${PORT}`);
  console.log(`Admin key: ${ADMIN_KEY} (set ADMIN_KEY env var to change it)`);
});
