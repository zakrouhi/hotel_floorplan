import type { ReactNode } from "react";
import type { HvacMode, LightKey, LogInput, Room, SceneKey } from "../types";
import { fr1, HVAC_LABEL, SCENES, STATUS_META } from "../data";
import { Btn, RangeSlider, Section, Segmented, StepBtn, Toggle } from "./controls";
import { I, P } from "./icons";

const LIGHT_ROWS: { key: LightKey; label: string; watts: string }[] = [
  { key: "ceiling", label: "Plafonnier", watts: "42 W" },
  { key: "bed", label: "Têtes de lit", watts: "14 W" },
  { key: "bath", label: "Salle de bain", watts: "28 W" },
  { key: "entry", label: "Entrée", watts: "9 W" },
];

const HVAC_OPTS: { value: HvacMode; label: string; icon: ReactNode; tint?: string }[] = [
  { value: "cool", label: "Froid", icon: <I d={P.snow} size={13} />, tint: "#45D6C4" },
  { value: "heat", label: "Chaud", icon: <I d={P.flame} size={13} />, tint: "#FF7A59" },
  { value: "auto", label: "Auto", icon: <I d={P.leaf} size={13} />, tint: "#7CD992" },
  { value: "off", label: "Arrêt", icon: <I d={P.power} size={13} /> },
];

export default function RoomPanel({
  room,
  remaining,
  onClose,
  onPatch,
  onScene,
}: {
  room: Room;
  remaining: number | null;
  onClose: () => void;
  onPatch: (id: string, patch: Partial<Room>, log?: LogInput) => void;
  onScene: (id: string, key: SceneKey) => void;
}) {
  const meta = STATUS_META[room.status];
  const anyLight = Object.values(room.lights).some(Boolean);
  const ch = `Ch. ${room.number}`;

  const light = (key: LightKey) => {
    const on = !room.lights[key];
    onPatch(
      room.id,
      { lights: { ...room.lights, [key]: on } },
      { kind: "light", text: `${LIGHT_ROWS.find((r) => r.key === key)?.label} ${on ? "allumé" : "éteint"} — ${ch}`, room: room.id }
    );
  };

  const setTarget = (v: number, commit = false) => {
    const val = Math.min(28, Math.max(16, Math.round(v * 2) / 2));
    onPatch(
      room.id,
      { target: val },
      commit ? { kind: "hvac", text: `Consigne réglée sur ${fr1(val)} °C — ${ch}`, room: room.id } : undefined
    );
  };

  return (
    <div className="panel-in flex min-h-0 flex-col overflow-hidden rounded-lg border border-amber/25 bg-panel lg:flex-1">
      {/* En-tête */}
      <div className="flex items-start justify-between gap-3 border-b border-edge px-4 py-3.5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-[38px] font-extrabold leading-none text-amber">
              {room.number}
            </span>
            <span className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${meta.chip}`}>
              {meta.label}
            </span>
          </div>
          <div className="mt-1.5 text-[13px] font-medium text-fog">
            {room.type}
            {room.guest ? ` · ${room.guest}` : ""}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-dim">
            {room.stay
              ? `Séjour du ${room.stay}`
              : room.arrival
                ? `Arrivée prévue à ${room.arrival}`
                : "En attente d’attribution"}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-md border border-edge bg-panel2 p-2 text-muted transition-all hover:border-edge2 hover:text-fog active:scale-90"
          title="Retour au plan"
        >
          <I d={P.x} size={15} />
        </button>
      </div>

      <div className="scroll-slim min-h-0 flex-1 overflow-y-auto">
        {/* Bannières d'état */}
        {room.status === "maintenance" && (
          <div className="mx-4 mt-3 rounded-md border border-alarm/40 bg-alarm/10 p-3">
            <div className="flex items-center gap-2 text-[12px] font-bold text-alarm">
              <I d={P.alert} size={15} />
              Défaut climatisation — intervention requise
            </div>
            <p className="mt-1 text-[11px] text-alarm/80">
              Unité intérieure en erreur E4. La chambre est bloquée à la vente.
            </p>
            <Btn
              tone="alarm"
              className="mt-2 w-full"
              onClick={() =>
                onPatch(room.id, { status: "free", hvac: "off" }, { kind: "alert", text: `Alerte acquittée — ${ch} remise en service`, room: room.id })
              }
            >
              <I d={P.check} size={14} /> Acquitter &amp; remettre en service
            </Btn>
          </div>
        )}
        {room.status === "cleaning" && (
          <div className="mx-4 mt-3 rounded-md border border-leaf/40 bg-leaf/10 p-3">
            <div className="flex items-center gap-2 text-[12px] font-bold text-leaf">
              <I d={P.sparkle} size={15} />
              Ménage en cours — équipe étage 1
            </div>
            <Btn
              tone="leaf"
              className="mt-2 w-full"
              onClick={() =>
                onPatch(
                  room.id,
                  { status: "free", service: false, lights: { ceiling: false, bed: false, bath: false, entry: false }, blinds: 100 },
                  { kind: "service", text: `Ménage terminé — ${ch} prête à la vente`, room: room.id }
                )
              }
            >
              <I d={P.check} size={14} /> Marquer la chambre prête
            </Btn>
          </div>
        )}

        {/* Climat */}
        <Section icon={<I d={P.thermo} size={14} />} title="Climat">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="font-mono text-[42px] font-semibold leading-none text-fog tabular-nums">
                {fr1(room.temp)}
                <span className="text-lg text-muted"> °C</span>
              </div>
              <div className="mt-1.5 font-mono text-[11px] text-dim">
                {HVAC_LABEL[room.hvac]} · cible {fr1(room.target)} °C
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5 pb-1">
              <span className="flex items-center gap-1.5 rounded border border-edge bg-panel2/70 px-2 py-1 font-mono text-[11px] text-jade">
                <I d={P.drop} size={12} /> {room.humidity} %
              </span>
              <span
                className={`flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[11px] ${
                  room.motion
                    ? "border-leaf/40 bg-leaf/10 text-leaf"
                    : "border-edge bg-panel2/70 text-dim"
                }`}
              >
                <I d={P.motion} size={12} /> {room.motion ? "Présence" : "Inoccupée"}
              </span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            <StepBtn onClick={() => setTarget(room.target - 0.5, true)}>−</StepBtn>
            <div className="flex-1">
              <div className="mb-1.5 flex justify-between text-[10px] font-bold uppercase tracking-wider text-dim">
                <span>Consigne</span>
                <span className="font-mono text-amber">{fr1(room.target)} °C</span>
              </div>
              <RangeSlider
                value={room.target}
                min={16}
                max={28}
                step={0.5}
                onChange={(v) => setTarget(v)}
                onCommit={(v) => setTarget(v, true)}
              />
            </div>
            <StepBtn onClick={() => setTarget(room.target + 0.5, true)}>+</StepBtn>
          </div>

          <div className="mt-3">
            <Segmented
              options={HVAC_OPTS}
              value={room.hvac}
              onChange={(m) =>
                onPatch(room.id, { hvac: m }, { kind: "hvac", text: `CVC passé en « ${HVAC_LABEL[m]} » — ${ch}`, room: room.id })
              }
            />
          </div>
        </Section>

        {/* Scènes */}
        <Section icon={<I d={P.grid} size={14} />} title="Scènes">
          <div className="grid grid-cols-4 gap-1.5">
            {(Object.keys(SCENES) as SceneKey[]).map((k) => (
              <button
                key={k}
                type="button"
                title={SCENES[k].note}
                onClick={() => onScene(room.id, k)}
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-md border border-edge bg-panel2 py-2.5 text-muted transition-all duration-150 hover:border-amber/50 hover:text-amber active:scale-95"
              >
                <I d={P[SCENES[k].icon]} size={17} />
                <span className="text-[10px] font-bold uppercase tracking-wide">{SCENES[k].label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Éclairage */}
        <Section
          icon={<I d={P.bulb} size={14} />}
          title="Éclairage"
          right={
            anyLight ? (
              <button
                type="button"
                onClick={() =>
                  onPatch(
                    room.id,
                    { lights: { ceiling: false, bed: false, bath: false, entry: false } },
                    { kind: "light", text: `Extinction complète — ${ch}`, room: room.id }
                  )
                }
                className="cursor-pointer text-[10px] font-bold uppercase tracking-wider text-amber transition hover:text-fog"
              >
                Tout éteindre
              </button>
            ) : (
              <span className="font-mono text-[10px] text-dim">tout est éteint</span>
            )
          }
        >
          <div className="flex flex-col">
            {LIGHT_ROWS.map((row) => (
              <div key={row.key} className="flex items-center gap-2.5 py-[7px]">
                <span className={room.lights[row.key] ? "text-amber" : "text-dim"}>
                  <I d={P.bulb} size={15} />
                </span>
                <span className="flex-1 text-[13px] font-medium text-fog/90">{row.label}</span>
                <span className="font-mono text-[10px] text-dim">{row.watts}</span>
                <Toggle on={room.lights[row.key]} onChange={() => light(row.key)} />
              </div>
            ))}
          </div>
        </Section>

        {/* Volets */}
        <Section icon={<I d={P.blinds} size={14} />} title="Volets & rideaux">
          <div className="flex items-center gap-3">
            <span className="text-jade"><I d={P.blinds} size={18} /></span>
            <div className="flex-1">
              <RangeSlider
                value={room.blinds}
                min={0}
                max={100}
                step={5}
                accent="#45D6C4"
                onChange={(v) => onPatch(room.id, { blinds: v })}
                onCommit={(v) =>
                  onPatch(room.id, { blinds: v }, { kind: "system", text: `Volets à ${v} % — ${ch}`, room: room.id })
                }
              />
            </div>
            <span className="w-14 text-right font-mono text-[13px] font-semibold text-jade tabular-nums">
              {room.blinds} %
            </span>
          </div>
          <div className="mt-1 text-[10px] text-dim">0 % = ouvert · 100 % = fermé</div>
        </Section>

        {/* Confort */}
        <Section icon={<I d={P.tv} size={14} />} title="Confort">
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 py-[7px]">
              <span className={room.tv ? "text-azure" : "text-dim"}><I d={P.tv} size={15} /></span>
              <span className="flex-1 text-[13px] font-medium text-fog/90">Téléviseur</span>
              <Toggle
                on={room.tv}
                accent="var(--color-azure)"
                onChange={() =>
                  onPatch(room.id, { tv: !room.tv }, { kind: "system", text: `TV ${room.tv ? "éteinte" : "allumée"} — ${ch}`, room: room.id })
                }
              />
            </div>
            <div className="flex items-center gap-2.5 py-[7px]">
              <span className={room.dnd ? "text-amber" : "text-dim"}><I d={P.moon} size={15} /></span>
              <span className="flex-1 text-[13px] font-medium text-fog/90">Ne pas déranger</span>
              <Toggle
                on={room.dnd}
                onChange={() =>
                  onPatch(room.id, { dnd: !room.dnd }, { kind: "system", text: `Ne pas déranger ${room.dnd ? "désactivé" : "activé"} — ${ch}`, room: room.id })
                }
              />
            </div>
            <div className="flex items-center gap-2.5 py-[7px]">
              <span className={room.service ? "text-leaf" : "text-dim"}><I d={P.sparkle} size={15} /></span>
              <span className="flex-1 text-[13px] font-medium text-fog/90">Demande de ménage</span>
              <Toggle
                on={room.service}
                accent="var(--color-leaf)"
                onChange={() =>
                  onPatch(room.id, { service: !room.service }, { kind: "service", text: `Demande de ménage ${room.service ? "annulée" : "envoyée"} — ${ch}`, room: room.id })
                }
              />
            </div>
          </div>
        </Section>

        {/* Accès */}
        <Section icon={<I d={P.lock} size={14} />} title="Accès & capteurs">
          <div className="flex items-center gap-2.5 py-[7px]">
            <span className={room.doorOpen ? "text-alarm" : "text-dim"}><I d={P.door} size={15} /></span>
            <span className="flex-1 text-[13px] font-medium text-fog/90">Porte d’entrée</span>
            <span
              className={`font-mono text-[11px] font-semibold ${
                room.doorOpen ? "blink-soft text-alarm" : "text-leaf"
              }`}
            >
              {room.doorOpen ? "OUVERTE" : "FERMÉE"}
            </span>
          </div>
          <Btn
            tone={room.doorOpen ? "amber" : "default"}
            className="mt-1 w-full"
            onClick={() =>
              onPatch(room.id, { doorOpen: false }, { kind: "door", text: `Porte verrouillée à distance — ${ch}`, room: room.id })
            }
          >
            <I d={P.lock} size={14} />
            {room.doorOpen ? "Refermer & verrouiller" : "Verrouiller la porte"}
          </Btn>
        </Section>
      </div>

      {/* Pied */}
      <div className="flex items-center justify-between border-t border-edge px-4 py-2 font-mono text-[10px] text-dim">
        <span>
          {ch} · {room.type} · sondes OK
        </span>
        {remaining !== null && (
          <span className="text-amber tabular-nums">retour au plan : {remaining} s</span>
        )}
      </div>
    </div>
  );
}
