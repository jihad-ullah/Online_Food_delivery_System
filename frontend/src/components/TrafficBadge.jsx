import { AlarmClockCheck, CarFront, Moon } from "lucide-react";

const ICONS = { rush: CarFront, normal: AlarmClockCheck, light: Moon };

export default function TrafficBadge({ traffic }) {
  if (!traffic) return null;
  const Icon = ICONS[traffic.key] || AlarmClockCheck;

  return (
    <span className={`traffic-badge traffic-badge--${traffic.key}`}>
      <Icon size={13} />
      {traffic.label}
      {traffic.auto && <em>live</em>}
    </span>
  );
}
