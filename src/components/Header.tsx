import { fr1 } from "../data";
import { I, P } from "./icons";

function Stat({
  label,
  value,
  unit,
  tint,
}: {
  label: string;
  value: string;
  unit?: string;
  tint: string;
}) {
  return (
    <div className="flex flex-col rounded-md border border-edge bg-panel2/70 px-3 py-1.5 min-w-[86px]">
      <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-dim">
        {label}
      </span>
      <span
        key={value}
        className="pop-in font-mono text-[15px] font-semibold leading-tight"
        style={{ color: tint }}
      >
        {value}
        {unit && <span className="ml-0.5 text-[10px] text-muted">{unit}</span>}
      </span>
    </div>
  );
}

export default function Header({
  now,
  occupied,
  total,
  avg,
  kw,
  alerts,
  outside,
  isFs,
  onToggleFs,
  onGlobalEco,
  onGlobalOff,
}: {
  now: number;
  occupied: number;
  total: number;
  avg: number;
  kw: number;
  alerts: number;
  outside: number;
  isFs: boolean;
  onToggleFs: () => void;
  onGlobalEco: () => void;
  onGlobalOff: () => void;
}) {
  const d = new Date(now);
  const clock = d.toLocaleTimeString("fr-FR", { hour12: false });
  const date = d
    .toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })
    .replace(/^./, (c) => c.toUpperCase());

  const btn =
    "flex h-9 cursor-pointer items-center gap-2 rounded-md border border-edge bg-panel2 px-3 text-[11px] font-bold uppercase tracking-wider text-muted transition-all duration-150 hover:border-amber/50 hover:text-amber active:scale-95";

  return (
    <header className="relative z-10 border-b border-edge bg-panel">
      <div className="h-[3px] w-full bg-gradient-to-r from-amber via-amber/35 to-transparent" />
      <div className="mx-auto flex w-full max-w-[1560px] flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2.5 lg:px-5">
        {/* Identité */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-amber/40 bg-amber/10 text-amber">
            <I d={P.key} size={19} />
          </div>
          <div>
            <div className="font-display text-lg font-extrabold leading-none tracking-[0.22em] text-fog">
              AMBRE
            </div>
            <div className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-dim">
              Hôtel &amp; Suites · Domotique étage 1
            </div>
          </div>
        </div>

        {/* Indicateurs */}
        <div className="hidden items-center gap-2 md:flex">
          <Stat label="Occupation" value={`${occupied}/${total}`} tint="#FFB454" />
          <Stat label="T° moyenne" value={fr1(avg)} unit="°C" tint="#45D6C4" />
          <Stat label="Puissance" value={fr1(kw)} unit="kW" tint="#6FB1FF" />
          <Stat
            label="Alertes"
            value={String(alerts)}
            tint={alerts > 0 ? "#FF5F56" : "#7CD992"}
          />
        </div>

        <div className="flex-1" />

        {/* Horloge */}
        <div className="text-right">
          <div key={clock} className="pop-in font-mono text-[22px] font-semibold leading-none tracking-wide text-fog tabular-nums">
            {clock}
          </div>
          <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-dim">
            {date}
          </div>
        </div>

        <div className="hidden items-center gap-1.5 rounded-md border border-edge bg-panel2/70 px-2.5 py-2 sm:flex">
          <span className="text-amber">
            <I d={P.sun} size={15} />
          </span>
          <span className="font-mono text-[12px] font-semibold text-fog tabular-nums">
            {fr1(outside)} °C
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-dim">ext.</span>
        </div>

        {/* Actions globales */}
        <div className="flex items-center gap-2">
          <button type="button" onClick={onGlobalEco} className={btn} title="Mode éco global">
            <span className="text-leaf"><I d={P.leaf} size={15} /></span>
            <span className="hidden lg:inline">Éco</span>
          </button>
          <button type="button" onClick={onGlobalOff} className={btn} title="Extinction générale">
            <span className="text-amber"><I d={P.power} size={15} /></span>
            <span className="hidden lg:inline">Extinction</span>
          </button>
          <button
            type="button"
            onClick={onToggleFs}
            className={`${btn} ${isFs ? "border-amber/50 text-amber" : ""}`}
            title="Mode kiosque plein écran"
          >
            <I d={isFs ? P.compress : P.expand} size={15} />
            <span className="hidden lg:inline">{isFs ? "Quitter" : "Kiosque"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
