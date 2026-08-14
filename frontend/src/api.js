const BASE = "/api";

export async function fetchGraph() {
  const res = await fetch(`${BASE}/graph`);
  if (!res.ok) throw new Error("Could not load the road network.");
  return res.json();
}

export async function fetchTraffic(condition) {
  const url = condition && condition !== "auto" ? `${BASE}/traffic?condition=${condition}` : `${BASE}/traffic`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not load traffic conditions.");
  return res.json();
}

export async function fetchShortestPath(from, to, traffic) {
  const res = await fetch(`${BASE}/shortest-path`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, traffic: traffic && traffic !== "auto" ? traffic : undefined }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Could not compute a route.");
  return data;
}

// ------------------------------------------------------------------
// Admin API - every call needs the admin key, sent as x-admin-key
// ------------------------------------------------------------------

async function adminRequest(path, { method = "GET", adminKey, body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* no JSON body, that's fine for some responses */
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status})`);
  }
  return data;
}

export async function adminLogin(adminKey) {
  const res = await fetch(`${BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: adminKey }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed.");
  return data;
}

export function adminAddNode(adminKey, node) {
  return adminRequest("/admin/nodes", { method: "POST", adminKey, body: node });
}

export function adminUpdateNode(adminKey, id, updates) {
  return adminRequest(`/admin/nodes/${encodeURIComponent(id)}`, {
    method: "PUT",
    adminKey,
    body: updates,
  });
}

export function adminDeleteNode(adminKey, id) {
  return adminRequest(`/admin/nodes/${encodeURIComponent(id)}`, { method: "DELETE", adminKey });
}

export function adminAddEdge(adminKey, edge) {
  return adminRequest("/admin/edges", { method: "POST", adminKey, body: edge });
}

export function adminUpdateEdge(adminKey, id, updates) {
  return adminRequest(`/admin/edges/${encodeURIComponent(id)}`, {
    method: "PUT",
    adminKey,
    body: updates,
  });
}

export function adminDeleteEdge(adminKey, id) {
  return adminRequest(`/admin/edges/${encodeURIComponent(id)}`, { method: "DELETE", adminKey });
}

export function adminReset(adminKey) {
  return adminRequest("/admin/reset", { method: "POST", adminKey });
}
