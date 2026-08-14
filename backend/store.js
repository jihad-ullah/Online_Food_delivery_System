/**
 * store.js
 * ------------------------------------------------------------------
 * In-memory data store for the Delivery Route Optimizer.
 *
 * Loads the 100-location seed graph from graph.js, then lets the
 * Admin Panel add, edit, or delete locations and roads on top of it
 * for the lifetime of the server process. Nothing is written to
 * disk - restarting the server resets everything back to the seed
 * data in graph.js. (Swap this file for a real database - SQLite,
 * MongoDB, Postgres - if you want changes to survive a restart.)
 * ------------------------------------------------------------------
 */

const seed = require("./graph");

let nodes = seed.nodes.map((n) => ({ ...n }));
let edges = seed.edges.map((e, i) => ({ ...e, id: `e${i}` }));
let nextEdgeSeq = edges.length;

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getGraph() {
  return { nodes, edges };
}

function nodeExists(id) {
  return nodes.some((n) => n.id === id);
}

function addNode({ name, lat, lng }) {
  if (!name || typeof name !== "string") {
    throw new Error("Location name is required.");
  }
  const id = slugify(name) || `location-${nodes.length + 1}`;
  if (nodeExists(id)) {
    throw new Error("A location with that name already exists.");
  }
  const node = {
    id,
    name: name.trim(),
    // Default to central Dhaka if no coordinates are supplied.
    lat: Number.isFinite(lat) ? lat : 23.777,
    lng: Number.isFinite(lng) ? lng : 90.399,
  };
  nodes.push(node);
  return node;
}

function updateNode(id, updates) {
  const node = nodes.find((n) => n.id === id);
  if (!node) throw new Error("Location not found.");
  if (updates.name) node.name = updates.name.trim();
  if (Number.isFinite(updates.lat)) node.lat = updates.lat;
  if (Number.isFinite(updates.lng)) node.lng = updates.lng;
  return node;
}

function deleteNode(id) {
  if (!nodeExists(id)) throw new Error("Location not found.");
  nodes = nodes.filter((n) => n.id !== id);
  // remove any roads touching this location too
  edges = edges.filter((e) => e.from !== id && e.to !== id);
}

function addEdge({ from, to, time, distanceKm }) {
  if (!nodeExists(from) || !nodeExists(to)) {
    throw new Error("Both locations must exist.");
  }
  if (from === to) {
    throw new Error("A road must connect two different locations.");
  }
  if (!(time > 0) || !(distanceKm > 0)) {
    throw new Error("Time and distance must be positive numbers.");
  }
  const duplicate = edges.some(
    (e) => (e.from === from && e.to === to) || (e.from === to && e.to === from)
  );
  if (duplicate) {
    throw new Error("A road between these two locations already exists.");
  }
  const edge = {
    id: `e${nextEdgeSeq++}`,
    from,
    to,
    time,
    distanceKm,
    money: Math.round(distanceKm * 7),
  };
  edges.push(edge);
  return edge;
}

function updateEdge(id, updates) {
  const edge = edges.find((e) => e.id === id);
  if (!edge) throw new Error("Road not found.");
  if (Number.isFinite(updates.time) && updates.time > 0) edge.time = updates.time;
  if (Number.isFinite(updates.distanceKm) && updates.distanceKm > 0) {
    edge.distanceKm = updates.distanceKm;
    edge.money = Math.round(updates.distanceKm * 7);
  }
  return edge;
}

function deleteEdge(id) {
  const before = edges.length;
  edges = edges.filter((e) => e.id !== id);
  if (edges.length === before) throw new Error("Road not found.");
}

function resetToSeed() {
  nodes = seed.nodes.map((n) => ({ ...n }));
  edges = seed.edges.map((e, i) => ({ ...e, id: `e${i}` }));
  nextEdgeSeq = edges.length;
}

module.exports = {
  getGraph,
  addNode,
  updateNode,
  deleteNode,
  addEdge,
  updateEdge,
  deleteEdge,
  resetToSeed,
};
