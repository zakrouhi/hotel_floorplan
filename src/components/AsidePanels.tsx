import type { EventItem, EventKind, Room } from "../types";
import { fr1, roomPower, STATUS_META } from "../data";
import { I, P } from "./icons";

/* ————— Vue d'ensemble de l'étage ————— */
export function OverviewPanel({
  rooms,
  onSelect,
  kw,
  avg,
  alerts,
}: {
  rooms: Room[];
  onSelect: (id: string) => void;
  kw: number;
  avg: number;
  alerts: number;
}) {
  const occupied = rooms.filter((r) => r.status === "occupied").length;
  const maxW = Math.max(...rooms.map(roomPower), 1);

  return (
    <div className="panel-in flex min-h-0 flex-col overflow-hidden rounded-lg border border-edge bg-panel lg:flex-1">
      <div className="flex items-center justify-between border-b border-edge px-4 py-3">
        <h2 className="font-display text-[15px] font-bold tracking-wide text-fog">
          Vue d’étage
        </h2>
        <span className="rounded border border-amber/30 bg-amber/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber">
          {occupied}/{rooms.length} occupées
        </span>
      </div>

      <div className="border-b border-edge/70 px-4 py-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-abyss">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber/70 to-amber transition-all duration-700"
            style={{ width: `${(occupied / rooms.length) * 100}%` }}
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-md border border-edge bg-panel2/70 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-dim">
              <span className="text-amber"><I d={P.bolt} size={11} /></span> Énergie
            </div>
            <div key={fr1(kw)} className="pop-in font-mono text-[15px] font-semibold text-amber tabular-nums">
              {fr1(kw)} <span className="text-[10px] text-muted">kW</span>
            </div>
          </div>
          <div className="rounded-md border border-edge bg-panel2/70 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-dim">
              <span className="text-jade"><I d={P.thermo} size={11} /></span> T° moy.
            </div>
            <div key={fr1(avg)} className="pop-in font-mono text-[15px] font-semibold text-jade tabular-nums">
              {fr1(avg)} <span className="text-[10px] text-muted">°C</span>
            </div>
          </div>
          <div className="rounded-md border border-edge bg-panel2/70 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-dim">
              <span className={alerts ? "text-alarm" : "text-leaf"}><I d={P.alert} size={11} /></span> Alertes
            </div>
            <div className={`font-mono text-[15px] font-semibold tabular-nums ${alerts ? "text-alarm" : "text-leaf"}`}>
              {alerts}
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-slim min-h-0 flex-1 overflow-y-auto">
        {rooms.map((r) => {
          const m = STATUS_META[r.status];
          const w = roomPower(r);
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelect(r.id)}
              className="group flex w-full cursor-pointer items-center gap-3 border-b border-edge/50 px-4 py-[7px] text-left transition-colors last:border-0 hover:bg-panel2"
            >
              <span
                className="flex h-8 w-9 shrink-0 items-center justify-center rounded-md border border-edge bg-panel2 font-display text-[13px] font-bold"
                style={{ color: m.hex }}
              >
                {r.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-medium text-fog/90">
                  {r.guest ??
                    (r.status === "free"
                      ? r.arrival
                        ? `Arrivée ${r.arrival}`
                        : "Libre"
                      : m.label)}
                </span>
                <span className="block text-[10px] text-dim">
                  {r.type} · {m.label}
                </span>
              </span>
              <span className="w-14 shrink-0">
                <span className="block h-[5px] overflow-hidden rounded-full bg-abyss">
                  <span
                    className="block h-full rounded-full bg-amber/70 transition-all duration-500"
                    style={{ width: `${(w / maxW) * 100}%` }}
                  />
                </span>
                <span className="mt-0.5 block font-mono text-[9px] text-dim">{w} W</span>
              </span>
              <span className="w-11 shrink-0 text-right font-mono text-[12px] font-semibold text-fog tabular-nums">
                {fr1(r.temp)}°
              </span>
              <span className="text-dim transition-colors group-hover:text-amber">
                <I d={P.chevron} size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ————— Journal d'activité ————— */
const KIND_META: Record<EventKind, { icon: string; cls: string }> = {
  motion: { icon: P.motion, cls: "text-jade" },
  door: { icon: P.door, cls: "text-azure" },
  hvac: { icon: P.snow, cls: "text-jade" },
  light: { icon: P.bulb, cls: "text-amber" },
  system: { icon: P.server, cls: "text-muted" },
  alert: { icon: P.alert, cls: "text-alarm" },
  service: { icon: P.sparkle, cls: "text-leaf" },
};

export function ActivityFeed({
  events,
  className = "",
}: {
  events: EventItem[];
  className?: string;
}) {
  return (
    <div className={`flex min-h-0 flex-col overflow-hidden rounded-lg border border-edge bg-panel ${className}`}>
      <div className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
        <span className="blink-soft h-2 w-2 rounded-full bg-leaf" />
        <h2 className="flex-1 font-display text-[14px] font-bold tracking-wide text-fog">
          Activité en direct
        </h2>
        <span className="font-mono text-[10px] text-dim">{events.length} événements</span>
      </div>
      <ul className="scroll-slim min-h-0 flex-1 overflow-y-auto px-2 py-1.5">
        {events.map((e) => (
          <li
            key={e.id}
            className="feed-in flex items-start gap-2.5 rounded px-2 py-[5px] transition-colors hover:bg-panel2"
          >
            <span className={`mt-[2px] shrink-0 ${KIND_META[e.kind].cls}`}>
              <I d={KIND_META[e.kind].icon} size={13} />
            </span>
            <span className="flex-1 text-[12px] leading-snug text-fog/85">{e.text}</span>
            <span className="mt-[2px] shrink-0 font-mono text-[10px] text-dim tabular-nums">{e.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ————— Barre d'état ————— */
export function StatusBar({
  latency,
  devices,
  kwh,
  isFs,
}: {
  latency: number;
  devices: number;
  kwh: number;
  isFs: boolean;
}) {
  return (
    <footer className="relative z-10 border-t border-edge bg-panel">
      <div className="scroll-slim mx-auto flex h-9 w-full max-w-[1560px] items-center gap-x-5 gap-y-1 overflow-x-auto px-3 font-mono text-[11px] text-muted lg:px-5">
        <span className="flex shrink-0 items-center gap-2">
          <span className="blink-soft h-2 w-2 rounded-full bg-leaf" />
          <span className="font-semibold text-fog">Passerelle en ligne</span>
        </span>
        <span className="shrink-0 text-dim tabular-nums">latence {latency} ms</span>
        <span className="hidden shrink-0 text-dim sm:inline">
          {devices} périphériques · KNX/IP + Zigbee 3.0
        </span>
        <span className="ml-auto hidden shrink-0 text-dim md:inline">
          Énergie jour : <span className="font-semibold text-amber tabular-nums">{fr1(kwh)} kWh</span>
        </span>
        <span className="hidden shrink-0 text-dim sm:inline">Kiosque v2.4</span>
        {isFs && (
          <span className="flex shrink-0 items-center gap-1.5 font-bold text-amber">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" /> PLEIN ÉCRAN
          </span>
        )}
      </div>
    </footer>
  );
}
