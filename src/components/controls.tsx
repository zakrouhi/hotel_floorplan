import type { CSSProperties, ReactNode } from "react";

/* ————— Interrupteur ————— */
export function Toggle({
  on,
  onChange,
  accent = "var(--color-amber)",
}: {
  on: boolean;
  onChange: () => void;
  accent?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onChange}
      className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border transition-all duration-200 active:scale-90 ${
        on ? "border-transparent shadow-[0_0_14px_rgba(255,180,84,0.25)]" : "border-edge bg-panel2"
      }`}
      style={on ? { background: accent } : undefined}
    >
      <span
        className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-fog shadow-md transition-all duration-200 ${
          on ? "left-[25px]" : "left-[3px] opacity-60"
        }`}
      />
    </button>
  );
}

/* ————— Curseur ————— */
export function RangeSlider({
  value,
  min,
  max,
  step = 1,
  accent = "#FFB454",
  onChange,
  onCommit,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  accent?: string;
  onChange: (v: number) => void;
  onCommit?: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      className="ctl"
      min={min}
      max={max}
      step={step}
      value={value}
      style={{ "--fill": `${pct}%`, "--acc": accent } as CSSProperties}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      onPointerUp={(e) =>
        onCommit?.(parseFloat((e.target as HTMLInputElement).value))
      }
    />
  );
}

/* ————— Choix segmenté ————— */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; icon?: ReactNode; tint?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-md border border-edge bg-abyss/70 p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded text-[11px] font-bold uppercase tracking-wide transition-all duration-150 active:scale-95 ${
              active
                ? "bg-panel2 text-fog ring-1 ring-edge2"
                : "text-dim hover:text-muted"
            }`}
            style={active && o.tint ? { color: o.tint } : undefined}
          >
            {o.icon}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ————— Puce ————— */
export function Chip({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${className}`}
    >
      {children}
    </span>
  );
}

/* ————— Section de panneau ————— */
export function Section({
  icon,
  title,
  right,
  children,
}: {
  icon?: ReactNode;
  title: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-edge/70 px-4 py-3 last:border-0">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
          {icon}
          {title}
        </h3>
        {right}
      </div>
      {children}
    </div>
  );
}

/* ————— Bouton ————— */
export function Btn({
  children,
  onClick,
  tone = "default",
  className = "",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "default" | "amber" | "alarm" | "leaf";
  className?: string;
  disabled?: boolean;
}) {
  const tones: Record<string, string> = {
    default:
      "border-edge bg-panel2 text-fog hover:border-edge2 hover:bg-panel2/60",
    amber: "border-amber/40 bg-amber/10 text-amber hover:bg-amber/20",
    alarm: "border-alarm/40 bg-alarm/10 text-alarm hover:bg-alarm/20",
    leaf: "border-leaf/40 bg-leaf/10 text-leaf hover:bg-leaf/20",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-3 py-2 text-[12px] font-semibold transition-all duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

/* ————— Bouton carré +/- ————— */
export function StepBtn({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-edge bg-panel2 font-mono text-lg font-bold text-muted transition-all duration-150 hover:border-amber/50 hover:text-amber active:scale-90"
    >
      {children}
    </button>
  );
}
