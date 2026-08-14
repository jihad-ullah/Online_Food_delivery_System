/**
 * dijkstra.js
 * ------------------------------------------------------------------
 * Dijkstra's shortest-path algorithm, factored out so it can run
 * against whatever nodes/edges the store currently holds (seed data
 * plus any Admin Panel additions/edits), not just a fixed graph
 * built once at startup.
 * ------------------------------------------------------------------
 */

function buildAdjacency(nodes, edges) {
  const adj = new Map();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach(({ from, to, time, money, distanceKm }) => {
    if (!adj.has(from) || !adj.has(to)) return; // ignore stale refs defensively
    adj.get(from).push({ to, time, money, distanceKm });
    adj.get(to).push({ to: from, time, money, distanceKm });
  });
  return adj;
}

/**
 * Minimises total time. `trafficMultiplier` scales every road's time
 * weight (e.g. 1.6 during rush hour, 0.75 late at night) - distance
 * and money are unaffected. Returns null if no path exists.
 */
function findShortestPath(nodes, edges, sourceId, targetId, trafficMultiplier = 1) {
  const adjacency = buildAdjacency(nodes, edges);
  if (!adjacency.has(sourceId) || !adjacency.has(targetId)) return null;

  const dist = new Map();
  const prev = new Map();
  const moneySoFar = new Map();
  const distanceSoFar = new Map();
  const visited = new Set();

  nodes.forEach((n) => {
    dist.set(n.id, Infinity);
    moneySoFar.set(n.id, 0);
    distanceSoFar.set(n.id, 0);
  });
  dist.set(sourceId, 0);

  // O(V^2) selection - fine for a graph of ~100 nodes.
  while (visited.size < nodes.length) {
    let current = null;
    let best = Infinity;
    for (const n of nodes) {
      if (!visited.has(n.id) && dist.get(n.id) < best) {
        best = dist.get(n.id);
        current = n.id;
      }
    }
    if (current === null) break;
    visited.add(current);

    for (const edge of adjacency.get(current)) {
      if (visited.has(edge.to)) continue;
      const weightedTime = edge.time * trafficMultiplier;
      const candidate = dist.get(current) + weightedTime;
      if (candidate < dist.get(edge.to)) {
        dist.set(edge.to, candidate);
        prev.set(edge.to, current);
        moneySoFar.set(edge.to, moneySoFar.get(current) + edge.money);
        distanceSoFar.set(edge.to, distanceSoFar.get(current) + edge.distanceKm);
      }
    }
  }

  if (dist.get(targetId) === Infinity) return null;

  const path = [];
  let step = targetId;
  while (step !== undefined) {
    path.unshift(step);
    if (step === sourceId) break;
    step = prev.get(step);
  }

  return {
    path,
    totalTime: Math.round(dist.get(targetId)),
    totalMoney: moneySoFar.get(targetId),
    totalDistanceKm: Math.round(distanceSoFar.get(targetId) * 10) / 10,
  };
}

module.exports = { findShortestPath };
