import { useEffect, useState } from "react";
import { LockKeyhole, LogOut, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  fetchGraph,
  adminLogin,
  adminAddNode,
  adminDeleteNode,
  adminAddEdge,
  adminUpdateEdge,
  adminDeleteEdge,
  adminReset,
} from "../api.js";

const SESSION_KEY = "delivery-optimizer-admin-key";

export default function AdminPanel({ onGraphChanged }) {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(SESSION_KEY) || "");
  const [authed, setAuthed] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [graph, setGraph] = useState(null);
  const [banner, setBanner] = useState(null); // {type: 'ok'|'error', text}

  const [newNode, setNewNode] = useState({ name: "", lat: "", lng: "" });
  const [newEdge, setNewEdge] = useState({ from: "", to: "", time: "", distanceKm: "" });

  useEffect(() => {
    if (adminKey) {
      adminLogin(adminKey)
        .then(() => setAuthed(true))
        .catch(() => {
          sessionStorage.removeItem(SESSION_KEY);
          setAdminKey("");
        });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (authed) refreshGraph();
  }, [authed]);

  async function refreshGraph() {
    try {
      const data = await fetchGraph();
      setGraph(data);
    } catch (err) {
      setBanner({ type: "error", text: err.message });
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      await adminLogin(loginInput);
      sessionStorage.setItem(SESSION_KEY, loginInput);
      setAdminKey(loginInput);
      setAuthed(true);
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoginLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAdminKey("");
    setAuthed(false);
    setGraph(null);
  }

  function showResult(promise, successText) {
    return promise
      .then(async () => {
        setBanner({ type: "ok", text: successText });
        await refreshGraph();
        onGraphChanged?.();
      })
      .catch((err) => setBanner({ type: "error", text: err.message }));
  }

  async function handleAddNode(e) {
    e.preventDefault();
    if (!newNode.name.trim()) return;
    await showResult(
      adminAddNode(adminKey, {
        name: newNode.name,
        lat: newNode.lat === "" ? undefined : Number(newNode.lat),
        lng: newNode.lng === "" ? undefined : Number(newNode.lng),
      }),
      `Added "${newNode.name}".`
    );
    setNewNode({ name: "", lat: "", lng: "" });
  }

  async function handleDeleteNode(id, name) {
    if (!confirm(`Delete "${name}"? This also removes every road connected to it.`)) return;
    await showResult(adminDeleteNode(adminKey, id), `Deleted "${name}".`);
  }

  async function handleAddEdge(e) {
    e.preventDefault();
    if (!newEdge.from || !newEdge.to || !newEdge.time || !newEdge.distanceKm) return;
    await showResult(
      adminAddEdge(adminKey, {
        from: newEdge.from,
        to: newEdge.to,
        time: Number(newEdge.time),
        distanceKm: Number(newEdge.distanceKm),
      }),
      "Road added."
    );
    setNewEdge({ from: "", to: "", time: "", distanceKm: "" });
  }

  async function handleDeleteEdge(id) {
    if (!confirm("Delete this road?")) return;
    await showResult(adminDeleteEdge(adminKey, id), "Road deleted.");
  }

  async function handleEditEdge(edge) {
    const time = prompt("New time (minutes):", edge.time);
    if (time === null) return;
    const distanceKm = prompt("New distance (km):", edge.distanceKm);
    if (distanceKm === null) return;
    await showResult(
      adminUpdateEdge(adminKey, edge.id, { time: Number(time), distanceKm: Number(distanceKm) }),
      "Road updated."
    );
  }

  async function handleReset() {
    if (!confirm("Reset the whole graph back to the original 100-location seed data? This discards every admin edit.")) return;
    await showResult(adminReset(adminKey), "Graph reset to seed data.");
  }

  if (!authed) {
    return (
      <div className="admin-login">
        <h2>
          <LockKeyhole size={20} /> Admin Panel
        </h2>
        <p className="admin-login__hint">
          Enter the admin key to add, edit, or remove locations and roads. Default local key is{" "}
          <code>admin123</code> (set the <code>ADMIN_KEY</code> environment variable on the backend to change it).
        </p>
        <form onSubmit={handleLogin} className="admin-login__form">
          <input
            type="password"
            placeholder="Admin key"
            value={loginInput}
            onChange={(e) => setLoginInput(e.target.value)}
            autoFocus
          />
          <button type="submit" disabled={loginLoading || !loginInput}>
            {loginLoading ? "Checking…" : "Unlock"}
          </button>
        </form>
        {loginError && <p className="admin-login__error">{loginError}</p>}
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-panel__topbar">
        <h2>Admin Panel</h2>
        <div className="admin-panel__topbar-actions">
          <button type="button" className="admin-panel__ghost-btn" onClick={handleReset}>
            <RotateCcw size={14} /> Reset to seed data
          </button>
          <button type="button" className="admin-panel__ghost-btn" onClick={handleLogout}>
            <LogOut size={14} /> Log out
          </button>
        </div>
      </div>

      {banner && (
        <div className={banner.type === "error" ? "admin-banner admin-banner--error" : "admin-banner"}>
          {banner.text}
        </div>
      )}

      {!graph ? (
        <p>Loading graph…</p>
      ) : (
        <div className="admin-grid">
          <section className="admin-card">
            <h3>Add a location ({graph.nodes.length} total)</h3>
            <form onSubmit={handleAddNode} className="admin-form">
              <input
                type="text"
                placeholder="Location name (e.g. Bashabo)"
                value={newNode.name}
                onChange={(e) => setNewNode({ ...newNode, name: e.target.value })}
              />
              <div className="admin-form__row">
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Latitude (e.g. 23.78)"
                  value={newNode.lat}
                  onChange={(e) => setNewNode({ ...newNode, lat: e.target.value })}
                />
                <input
                  type="number"
                  step="0.0001"
                  placeholder="Longitude (e.g. 90.40)"
                  value={newNode.lng}
                  onChange={(e) => setNewNode({ ...newNode, lng: e.target.value })}
                />
              </div>
              <button type="submit">
                <Plus size={15} /> Add location
              </button>
            </form>

            <div className="admin-list">
              {graph.nodes.map((n) => (
                <div key={n.id} className="admin-list__row">
                  <span>{n.name}</span>
                  <button type="button" onClick={() => handleDeleteNode(n.id, n.name)} aria-label={`Delete ${n.name}`}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-card">
            <h3>Add a road ({graph.edges.length} total)</h3>
            <form onSubmit={handleAddEdge} className="admin-form">
              <div className="admin-form__row">
                <select value={newEdge.from} onChange={(e) => setNewEdge({ ...newEdge, from: e.target.value })}>
                  <option value="">From…</option>
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name}
                    </option>
                  ))}
                </select>
                <select value={newEdge.to} onChange={(e) => setNewEdge({ ...newEdge, to: e.target.value })}>
                  <option value="">To…</option>
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="admin-form__row">
                <input
                  type="number"
                  placeholder="Time (min)"
                  value={newEdge.time}
                  onChange={(e) => setNewEdge({ ...newEdge, time: e.target.value })}
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="Distance (km)"
                  value={newEdge.distanceKm}
                  onChange={(e) => setNewEdge({ ...newEdge, distanceKm: e.target.value })}
                />
              </div>
              <button type="submit">
                <Plus size={15} /> Add road
              </button>
            </form>

            <div className="admin-list">
              {graph.edges.map((e) => {
                const fromName = graph.nodes.find((n) => n.id === e.from)?.name || e.from;
                const toName = graph.nodes.find((n) => n.id === e.to)?.name || e.to;
                return (
                  <div key={e.id} className="admin-list__row admin-list__row--edge">
                    <span>
                      {fromName} &harr; {toName}
                      <em>
                        {e.time} min &middot; {e.distanceKm} km &middot; &#2547;{e.money}
                      </em>
                    </span>
                    <span className="admin-list__row-actions">
                      <button type="button" onClick={() => handleEditEdge(e)} aria-label="Edit road">
                        <Pencil size={13} />
                      </button>
                      <button type="button" onClick={() => handleDeleteEdge(e.id)} aria-label="Delete road">
                        <Trash2 size={13} />
                      </button>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
