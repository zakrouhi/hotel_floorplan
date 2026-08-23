import type { Room, RoomStatus } from "../types";
import { fr1, STATUS_META } from "../data";
import { I, P } from "./icons";

/* Petit glyphe SVG positionné sur le plan */
function G({
  d,
  x,
  y,
  s = 0.58,
  color,
  sw = 2.2,
}: {
  d: string;
  x: number;
  y: number;
  s?: number;
  color: string;
  sw?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={color}
      strokeWidth={sw}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.95}
      pointerEvents="none"
    >
      <path d={d} />
    </g>
  );
}

function RoomShape({
  r,
  selected,
  onSelect,
}: {
  r: Room;
  selected: boolean;
  onSelect: (id: string | null) => void;
}) {
  const m = STATUS_META[r.status];
  const { x, y, w, h } = r;
  const top = r.side === "top";
  const lightsOn = Object.values(r.lights).filter(Boolean).length;
  const hx = x + w - 54; // gond de porte
  const wallY = top ? y + h : y;

  const icons: { d: string; c: string }[] = [];
  if (r.hvac === "cool") icons.push({ d: P.snow, c: "#45D6C4" });
  if (r.hvac === "heat") icons.push({ d: P.flame, c: "#FF7A59" });
  if (r.hvac === "auto") icons.push({ d: P.leaf, c: "#7CD992" });
  if (r.dnd) icons.push({ d: P.moon, c: "#FFB454" });
  if (r.tv) icons.push({ d: P.tv, c: "#6FB1FF" });
  if (r.service) icons.push({ d: P.sparkle, c: "#7CD992" });
  if (lightsOn > 0) icons.push({ d: P.bulb, c: "#FFB454" });

  return (
    <g className="room-g" onClick={() => onSelect(selected ? null : r.id)}>
      <rect
        className="room-bg"
        x={x + 1.5}
        y={y + 1.5}
        width={w - 3}
        height={h - 3}
        rx={4}
        fill={m.fill}
        stroke={selected ? "#FFB454" : m.stroke}
        strokeWidth={selected ? 2.4 : 1.4}
      />
      {r.status === "maintenance" && (
        <rect
          x={x + 1.5}
          y={y + 1.5}
          width={w - 3}
          height={h - 3}
          rx={4}
          fill="url(#hatch)"
          pointerEvents="none"
        />
      )}
      {lightsOn > 0 && (
        <ellipse
          cx={x + w / 2}
          cy={top ? y + 54 : y + h - 54}
          rx={w * 0.36}
          ry={56}
          fill="url(#lampGlow)"
          className="lamp-glow"
          pointerEvents="none"
        />
      )}

      {/* Fenêtre + store (jade = fermé) */}
      <rect
        x={x + 22}
        y={top ? y + 2 : y + h - 6.5}
        width={w - 44}
        height={4.5}
        rx={2}
        fill="rgba(111,177,255,0.18)"
        pointerEvents="none"
      />
      <rect
        x={x + 22}
        y={top ? y + 2 : y + h - 6.5}
        width={((w - 44) * r.blinds) / 100}
        height={4.5}
        rx={2}
        fill="rgba(69,214,196,0.6)"
        pointerEvents="none"
      />

      {/* Porte : ouverture dans le mur + arc + battant */}
      <rect
        x={hx}
        y={top ? y + h - 2 : y - 2}
        width={38}
        height={4}
        fill="#101927"
        pointerEvents="none"
      />
      <path
        d={
          top
            ? `M ${hx} ${y + h - 38} A 38 38 0 0 1 ${hx + 38} ${y + h}`
            : `M ${hx} ${y + 38} A 38 38 0 0 0 ${hx + 38} ${y}`
        }
        fill="none"
        stroke="rgba(140,160,184,0.35)"
        strokeWidth={1.2}
        strokeDasharray="3 3"
        pointerEvents="none"
      />
      <line
        x1={hx}
        y1={wallY}
        x2={r.doorOpen ? hx + 27 : hx}
        y2={r.doorOpen ? (top ? y + h - 27 : y + 27) : top ? y + h - 38 : y + 38}
        stroke={r.doorOpen ? "#FF7A59" : "rgba(140,160,184,0.6)"}
        strokeWidth={r.doorOpen ? 2.2 : 1.6}
        pointerEvents="none"
      />
      {r.doorOpen && (
        <text
          x={x + w - 13}
          y={y + 58}
          textAnchor="end"
          fontSize={7.5}
          letterSpacing={1}
          fill="#FF7A59"
          fontWeight={700}
          pointerEvents="none"
        >
          PORTE OUVERTE
        </text>
      )}

      {/* Lit */}
      <g opacity={r.status === "free" ? 0.4 : 0.85} pointerEvents="none">
        <rect
          x={x + 16}
          y={y + h - 96}
          width={56}
          height={72}
          rx={3}
          fill="rgba(140,160,184,0.06)"
          stroke="rgba(140,160,184,0.42)"
          strokeWidth={1.2}
        />
        <rect
          x={x + 22}
          y={y + h - 89}
          width={44}
          height={15}
          rx={2.5}
          fill="none"
          stroke="rgba(140,160,184,0.42)"
          strokeWidth={1.2}
        />
      </g>

      {/* Textes */}
      <text x={x + 13} y={y + 33} fontSize={21} fontWeight={700} fill="#E9EFF7" className="font-display" pointerEvents="none">
        {r.number}
      </text>
      <text x={x + 13} y={y + 47} fontSize={8} letterSpacing={2} fontWeight={700} fill={m.hex} pointerEvents="none">
        {m.label.toUpperCase()}
      </text>
      {r.arrival && r.status === "free" && (
        <text x={x + 13} y={y + 60} fontSize={8} letterSpacing={1} fontWeight={600} fill="#45D6C4" pointerEvents="none">
          ARRIVÉE {r.arrival}
        </text>
      )}
      <text
        x={x + w - 13}
        y={y + 31}
        textAnchor="end"
        fontSize={13}
        fontWeight={600}
        fill="#E9EFF7"
        fontFamily="IBM Plex Mono, monospace"
        pointerEvents="none"
      >
        {fr1(r.temp)}
        <tspan fontSize={8} fill="#8CA0B8" dx={2}>
          °C
        </tspan>
      </text>
      <text
        x={x + w - 13}
        y={y + 44}
        textAnchor="end"
        fontSize={8}
        fill="#5E7390"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing={0.5}
        pointerEvents="none"
      >
        {r.hvac === "off" ? "CVC OFF" : `CIBLE ${fr1(r.target)}°`}
      </text>

      {/* Rangée d'états */}
      {icons.map((ic, i) => (
        <G key={i} d={ic.d} x={x + 13 + i * 20} y={y + h - 27} color={ic.c} />
      ))}

      {/* Capteur de présence */}
      {r.motion && (
        <g pointerEvents="none">
          <circle cx={x + w - 16} cy={y + h - 16} r={3.4} fill="#7CD992" />
          <circle
            cx={x + w - 16}
            cy={y + h - 16}
            r={3.4}
            fill="none"
            stroke="#7CD992"
            strokeWidth={1.5}
            className="pulse-halo"
          />
        </g>
      )}

      {selected && (
        <rect
          x={x + 5}
          y={y + 5}
          width={w - 10}
          height={h - 10}
          rx={3}
          fill="none"
          stroke="#FFB454"
          strokeWidth={1.6}
          className="sel-dash"
          pointerEvents="none"
        />
      )}
    </g>
  );
}

export default function FloorPlan({
  rooms,
  selectedId,
  onSelect,
}: {
  rooms: Room[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const countBy = (s: RoomStatus) => rooms.filter((r) => r.status === s).length;

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-2.5">
      <div className="blueprint relative min-h-[440px] flex-1 overflow-hidden rounded-lg border border-edge bg-panel lg:min-h-0">
        <div className="scanline" />
        <span className="absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-edge2" />
        <span className="absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-edge2" />
        <span className="absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-edge2" />
        <span className="absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-edge2" />

        <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded border border-edge bg-abyss/85 px-2.5 py-1.5">
          <span className="blink-soft h-2 w-2 rounded-full bg-alarm" />
          <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-muted">
            PLAN LIVE · ÉTAGE 1
          </span>
        </div>

        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-3 text-dim">
          <span className="font-mono text-[10px] tracking-widest">0 ── 2 m</span>
          <span className="flex items-center gap-1 font-mono text-[10px] font-semibold">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M7 1l3.2 9.5L7 8.4l-3.2 2.1Z" />
            </svg>
            N
          </span>
        </div>

        <svg viewBox="0 0 1040 640" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
          <defs>
            <radialGradient id="lampGlow">
              <stop offset="0%" stopColor="rgba(255,180,84,0.4)" />
              <stop offset="100%" stopColor="rgba(255,180,84,0)" />
            </radialGradient>
            <pattern id="hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(255,95,86,0.22)" strokeWidth="3" />
            </pattern>
          </defs>

          {/* Enveloppe du bâtiment */}
          <rect x={16} y={16} width={1008} height={608} fill="rgba(11,17,27,0.55)" stroke="#33475F" strokeWidth={3} rx={6} />

          {/* Couloir central */}
          <rect x={136} y={272} width={768} height={96} fill="rgba(111,177,255,0.035)" />
          <line x1={136} y1={272} x2={904} y2={272} stroke="#24344C" strokeWidth={1.5} />
          <line x1={136} y1={368} x2={904} y2={368} stroke="#24344C" strokeWidth={1.5} />
          <line
            x1={150}
            y1={320}
            x2={890}
            y2={320}
            stroke="rgba(140,160,184,0.4)"
            strokeWidth={2}
            strokeDasharray="3 16"
            strokeLinecap="round"
            className="corridor-dash"
          />
          <text x={520} y={346} textAnchor="middle" fontSize={10} letterSpacing={5} fill="#5E7390" className="font-display" fontWeight={600}>
            COULOIR · ÉTAGE 1
          </text>

          {/* Réception */}
          <rect x={16} y={16} width={120} height={256} fill="rgba(255,180,84,0.04)" stroke="#24344C" strokeWidth={1.5} />
          <path d="M38 156a38 38 0 0 1 76 0" fill="none" stroke="rgba(255,180,84,0.6)" strokeWidth={2} />
          <G d={P.key} x={65} y={88} s={0.95} color="#FFB454" />
          <text x={76} y={190} textAnchor="middle" fontSize={9} letterSpacing={2.5} fill="#8CA0B8" fontWeight={700}>
            RÉCEPTION
          </text>
          <text x={76} y={204} textAnchor="middle" fontSize={7.5} fill="#5E7390">
            Conciergerie 24/7
          </text>

          {/* Local technique */}
          <rect x={16} y={368} width={120} height={256} fill="rgba(69,214,196,0.03)" stroke="#24344C" strokeWidth={1.5} />
          <G d={P.server} x={62} y={458} s={1.15} color="#45D6C4" />
          <text x={76} y={508} textAnchor="middle" fontSize={9} letterSpacing={2.5} fill="#8CA0B8" fontWeight={700}>
            LOCAL TECH
          </text>
          <text x={76} y={522} textAnchor="middle" fontSize={7.5} fill="#5E7390">
            KNX · Zigbee · IP
          </text>
          <circle cx={52} cy={546} r={3} fill="#7CD992" className="blink-soft" />
          <circle cx={64} cy={546} r={3} fill="#FFB454" className="blink-soft" style={{ animationDelay: "0.7s" }} />
          <circle cx={76} cy={546} r={3} fill="#33475F" />

          {/* Ascenseurs */}
          <rect x={904} y={16} width={120} height={256} fill="rgba(111,177,255,0.03)" stroke="#24344C" strokeWidth={1.5} />
          <rect x={924} y={64} width={34} height={150} fill="none" stroke="#33475F" strokeWidth={1.5} rx={2} />
          <rect x={966} y={64} width={34} height={150} fill="none" stroke="#33475F" strokeWidth={1.5} rx={2} />
          <rect x={929} y={70} width={24} height={20} rx={2} fill="rgba(255,180,84,0.28)" stroke="rgba(255,180,84,0.7)" strokeWidth={1.2} className="lift-car" />
          <rect x={971} y={186} width={24} height={20} rx={2} fill="rgba(51,71,95,0.6)" stroke="#33475F" strokeWidth={1.2} />
          <path d="M941 42l-6 9h12Z" fill="rgba(69,214,196,0.75)" />
          <path d="M983 51l-6-9h12Z" fill="rgba(140,160,184,0.6)" />
          <text x={964} y={240} textAnchor="middle" fontSize={9} letterSpacing={2.5} fill="#8CA0B8" fontWeight={700}>
            ASCENSEURS
          </text>

          {/* Escaliers */}
          <rect x={904} y={368} width={120} height={256} fill="rgba(140,160,184,0.03)" stroke="#24344C" strokeWidth={1.5} />
          <text x={964} y={468} textAnchor="middle" fontSize={9} letterSpacing={2.5} fill="#8CA0B8" fontWeight={700}>
            ESCALIERS
          </text>
          <path
            d="M918 588h21v-21h21v-21h21v-21h21v-21h18"
            fill="none"
            stroke="#33475F"
            strokeWidth={2}
          />
          <path d="M918 560 L1020 483" stroke="rgba(140,160,184,0.4)" strokeWidth={1.5} />

          {/* Les 10 chambres */}
          {rooms.map((r) => (
            <RoomShape key={r.id} r={r} selected={r.id === selectedId} onSelect={onSelect} />
          ))}
        </svg>
      </div>

      {/* Légende */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-md border border-edge bg-panel px-3 py-2">
        {(Object.keys(STATUS_META) as RoomStatus[]).map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: STATUS_META[s].hex }} />
            <span className="text-[11px] font-medium text-muted">{STATUS_META[s].label}</span>
            <span className="font-mono text-[11px] font-semibold text-fog">{countBy(s)}</span>
          </span>
        ))}
        <span className="ml-auto hidden items-center gap-1.5 text-[11px] font-medium text-dim sm:flex">
          Touchez une chambre pour la piloter
          <span className="text-amber"><I d={P.chevron} size={13} /></span>
        </span>
      </div>
    </section>
  );
}
