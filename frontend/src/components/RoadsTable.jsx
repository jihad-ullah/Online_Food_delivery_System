import { useState } from "react";

export default function RoadsTable({ nodes, edges }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const nameOf = (id) => nodes.find((n) => n.id === id)?.name || id;

  const filtered = filter.trim()
    ? edges.filter((e) => {
        const text = `${nameOf(e.from)} ${nameOf(e.to)}`.toLowerCase();
        return text.includes(filter.trim().toLowerCase());
      })
    : edges;

  return (
    <details className="roads-table" open={open} onToggle={(e) => setOpen(e.target.open)}>
      <summary>All roads &amp; costs ({edges.length})</summary>

      {open && (
        <input
          type="text"
          className="roads-table__filter"
          placeholder="Filter by location name…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      )}

      <div className="roads-table__scroll">
        <table>
          <thead>
            <tr>
              <th>Road</th>
              <th>Time</th>
              <th>Distance</th>
              <th>Fuel</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id || `${e.from}-${e.to}`}>
                <td>
                  {nameOf(e.from)} <span className="roads-table__arrow">&harr;</span> {nameOf(e.to)}
                </td>
                <td>{e.time} min</td>
                <td>{e.distanceKm} km</td>
                <td>&#2547;{e.money}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="roads-table__empty">No roads match &ldquo;{filter}&rdquo;.</p>}
      </div>
    </details>
  );
}
