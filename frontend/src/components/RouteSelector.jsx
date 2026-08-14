import { ArrowUpDown, Circle, MapPin, Navigation } from "lucide-react";

function LocationInput({ id, label, nodes, value, onChange, icon }) {
  const selected = nodes.find((n) => n.id === value);
  const listId = `${id}-options`;

  return (
    <div className="route-form__field">
      <label htmlFor={id}>{label}</label>
      <div className="route-form__input-wrap">
        <span className="route-form__input-icon">{icon}</span>
        <input
          key={value}
          id={id}
          list={listId}
          type="text"
          placeholder="Type to search…"
          defaultValue={selected ? selected.name : ""}
          onChange={(e) => {
            const match = nodes.find((n) => n.name === e.target.value);
            onChange(match ? match.id : "");
          }}
        />
      </div>
      <datalist id={listId}>
        {nodes.map((n) => (
          <option key={n.id} value={n.name} />
        ))}
      </datalist>
    </div>
  );
}

export default function RouteSelector({
  nodes,
  fromId,
  toId,
  onFromChange,
  onToChange,
  onSubmit,
  onSwap,
  loading,
  trafficOverride,
  onTrafficOverrideChange,
}) {
  return (
    <form
      className="route-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <LocationInput
        id="from"
        label="Pickup point"
        nodes={nodes}
        value={fromId}
        onChange={onFromChange}
        icon={<Circle size={14} />}
      />

      <button
        type="button"
        className="route-form__swap"
        onClick={onSwap}
        aria-label="Swap pickup and destination"
        title="Swap"
      >
        <ArrowUpDown size={17} strokeWidth={2.2} />
      </button>

      <LocationInput
        id="to"
        label="Drop-off point"
        nodes={nodes}
        value={toId}
        onChange={onToChange}
        icon={<MapPin size={14} />}
      />

      <div className="route-form__field route-form__field--traffic">
        <label htmlFor="traffic-condition">Traffic</label>
        <select
          id="traffic-condition"
          value={trafficOverride}
          onChange={(e) => onTrafficOverrideChange(e.target.value)}
        >
          <option value="auto">Auto (current time)</option>
          <option value="rush">Rush hour</option>
          <option value="normal">Normal</option>
          <option value="light">Light (late night)</option>
        </select>
      </div>

      <button type="submit" className="route-form__submit" disabled={loading || !fromId || !toId}>
        <Navigation size={16} strokeWidth={2.4} />
        {loading ? "Calculating…" : "Find fastest route"}
      </button>
    </form>
  );
}
