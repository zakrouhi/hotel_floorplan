import type {
  EventItem,
  EventKind,
  HvacMode,
  LightKey,
  LogInput,
  Room,
  RoomStatus,
  SceneKey,
} from "./types";

export const OUTSIDE_TEMP = 26.4;

const TOP_Y = 16;
const BOTTOM_Y = 368;
const ROOM_H = 256;
const ROOM_W = 153.6;
const X0 = 136;

const pos = (i: number, side: "top" | "bottom") => ({
  x: X0 + i * ROOM_W,
  y: side === "top" ? TOP_Y : BOTTOM_Y,
  w: ROOM_W,
  h: ROOM_H,
  side,
});

const L = (
  ceiling = false,
  bed = false,
  bath = false,
  entry = false
): Record<LightKey, boolean> => ({ ceiling, bed, bath, entry });

export function initialRooms(): Room[] {
  return [
    {
      id: "r101", number: "101", type: "Chambre", status: "occupied",
      guest: "M. Lefebvre", stay: "12 → 15 juin", temp: 22.6, target: 21,
      humidity: 44, hvac: "cool", lights: L(true, false, false, true),
      blinds: 35, tv: true, dnd: false, service: false, motion: true,
      doorOpen: false, ...pos(0, "top"),
    },
    {
      id: "r102", number: "102", type: "Chambre", status: "occupied",
      guest: "Mme Aubry", stay: "11 → 14 juin", temp: 21.2, target: 20.5,
      humidity: 47, hvac: "cool", lights: L(false, true), blinds: 60,
      tv: false, dnd: false, service: false, motion: false,
      doorOpen: false, ...pos(1, "top"),
    },
    {
      id: "r103", number: "103", type: "Chambre", status: "free",
      arrival: "16:30", temp: 24.8, target: 21, humidity: 41, hvac: "off",
      lights: L(), blinds: 100, tv: false, dnd: false, service: false,
      motion: false, doorOpen: false, ...pos(2, "top"),
    },
    {
      id: "r104", number: "104", type: "Junior", status: "occupied",
      guest: "M. Okonkwo", stay: "12 → 18 juin", temp: 23.1, target: 22,
      humidity: 50, hvac: "cool", lights: L(true, false, true), blinds: 45,
      tv: true, dnd: true, service: false, motion: false,
      doorOpen: false, ...pos(3, "top"),
    },
    {
      id: "r105", number: "105", type: "Chambre", status: "cleaning",
      temp: 25.2, target: 21, humidity: 43, hvac: "off",
      lights: L(true, false, false, true), blinds: 0, tv: false,
      dnd: false, service: true, motion: true, doorOpen: true, ...pos(4, "top"),
    },
    {
      id: "r106", number: "106", type: "Chambre", status: "occupied",
      guest: "M. & Mme Garnier", stay: "10 → 17 juin", temp: 20.9, target: 21.5,
      humidity: 46, hvac: "auto", lights: L(true), blinds: 20, tv: false,
      dnd: false, service: false, motion: true, doorOpen: false, ...pos(0, "bottom"),
    },
    {
      id: "r107", number: "107", type: "Chambre", status: "free",
      temp: 25.6, target: 21, humidity: 39, hvac: "off", lights: L(),
      blinds: 100, tv: false, dnd: false, service: false, motion: false,
      doorOpen: false, ...pos(1, "bottom"),
    },
    {
      id: "r108", number: "108", type: "Chambre", status: "maintenance",
      temp: 27.3, target: 21, humidity: 52, hvac: "off", lights: L(),
      blinds: 50, tv: false, dnd: false, service: false, motion: false,
      doorOpen: false, ...pos(2, "bottom"),
    },
    {
      id: "r109", number: "109", type: "Suite", status: "occupied",
      guest: "Mme Costa", stay: "09 → 16 juin", temp: 19.8, target: 19,
      humidity: 42, hvac: "cool", lights: L(false, true), blinds: 100,
      tv: false, dnd: true, service: false, motion: false,
      doorOpen: false, ...pos(3, "bottom"),
    },
    {
      id: "r110", number: "110", type: "Junior", status: "occupied",
      guest: "M. Bianchi", stay: "12 → 13 juin", temp: 22.2, target: 21,
      humidity: 48, hvac: "cool", lights: L(true, false, true, true), blinds: 10,
      tv: true, dnd: false, service: false, motion: true,
      doorOpen: false, ...pos(4, "bottom"),
    },
  ];
}

const t = (minAgo: number) =>
  new Date(Date.now() - minAgo * 60000).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

export function seedEvents(): EventItem[] {
  return [
    { id: 6, time: t(1), kind: "motion", text: "Mouvement détecté — Ch. 106", room: "r106" },
    { id: 5, time: t(3), kind: "hvac", text: "Consigne atteinte (20,5 °C) — Ch. 102", room: "r102" },
    { id: 4, time: t(6), kind: "alert", text: "Défaut climatisation signalé — Ch. 108", room: "r108" },
    { id: 3, time: t(9), kind: "door", text: "Porte refermée — Ch. 104", room: "r104" },
    { id: 2, time: t(14), kind: "service", text: "Ménage démarré — Ch. 105", room: "r105" },
    { id: 1, time: t(21), kind: "system", text: "Passerelle KNX synchronisée — 43 périphériques" },
  ];
}

/* ————— méta statuts ————— */
export const STATUS_META: Record<
  RoomStatus,
  { label: string; hex: string; stroke: string; fill: string; chip: string }
> = {
  occupied: {
    label: "Occupée", hex: "#FFB454",
    stroke: "rgba(255,180,84,0.45)", fill: "rgba(255,180,84,0.06)",
    chip: "bg-amber/15 text-amber border-amber/30",
  },
  free: {
    label: "Libre", hex: "#8CA0B8",
    stroke: "rgba(140,160,184,0.32)", fill: "rgba(140,160,184,0.04)",
    chip: "bg-muted/10 text-muted border-muted/30",
  },
  cleaning: {
    label: "Ménage", hex: "#7CD992",
    stroke: "rgba(124,217,146,0.5)", fill: "rgba(124,217,146,0.06)",
    chip: "bg-leaf/15 text-leaf border-leaf/30",
  },
  maintenance: {
    label: "Maintenance", hex: "#FF5F56",
    stroke: "rgba(255,95,86,0.55)", fill: "rgba(255,95,86,0.07)",
    chip: "bg-alarm/15 text-alarm border-alarm/30",
  },
};

export const HVAC_LABEL: Record<HvacMode, string> = {
  cool: "Froid",
  heat: "Chaud",
  auto: "Auto",
  off: "Arrêt",
};

/* ————— scènes ————— */
export const SCENES: Record<
  SceneKey,
  { label: string; icon: string; apply: (r: Room) => Partial<Room>; note: string }
> = {
  comfort: {
    label: "Confort", icon: "bulb", note: "21 °C · lumières d'accueil",
    apply: () => ({
      target: 21, hvac: "auto", blinds: 50, tv: false, dnd: false,
      lights: L(true, false, false, true),
    }),
  },
  night: {
    label: "Nuit", icon: "moon", note: "19 °C · volets clos · NPD",
    apply: () => ({
      target: 19, hvac: "auto", blinds: 100, tv: false, dnd: true, lights: L(),
    }),
  },
  eco: {
    label: "Éco", icon: "leaf", note: "24 °C · veille sobre",
    apply: () => ({
      target: 24, hvac: "auto", blinds: 80, tv: false, lights: L(),
    }),
  },
  away: {
    label: "Absence", icon: "door", note: "CVC coupé · verrouillage",
    apply: () => ({
      hvac: "off", blinds: 100, tv: false, dnd: false, lights: L(), doorOpen: false,
    }),
  },
};

/* ————— puissance ————— */
const LIGHT_W: Record<LightKey, number> = { ceiling: 42, bed: 14, bath: 28, entry: 9 };

export function roomPower(r: Room): number {
  let w = 12;
  (Object.keys(r.lights) as LightKey[]).forEach((k) => {
    if (r.lights[k]) w += LIGHT_W[k];
  });
  if (r.tv) w += 85;
  if (r.hvac !== "off") {
    const diff = Math.abs(r.temp - r.target);
    const cooling = r.hvac === "cool" || r.hvac === "auto";
    const heating = r.hvac === "heat" || r.hvac === "auto";
    const active = (cooling && r.temp > r.target + 0.2) || (heating && r.temp < r.target - 0.2);
    w += active ? 430 + diff * 30 : 32;
  }
  return Math.round(w);
}

export const totalPower = (rooms: Room[]) =>
  rooms.reduce((s, r) => s + roomPower(r), 0);

/* ————— moteur de simulation ————— */
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export function simulate(
  rooms: Room[],
  outside: number
): { next: Room[]; evts: LogInput[] } {
  const evts: LogInput[] = [];

  const next = rooms.map((r) => {
    let temp = r.temp;
    if (r.hvac === "off") {
      temp += (outside - temp) * 0.012 + rnd(-0.05, 0.05);
    } else {
      const diff = r.target - temp;
      const wants =
        r.hvac === "auto" ? true : r.hvac === "cool" ? diff < 0 : diff > 0;
      if (Math.abs(diff) > 0.15 && wants) {
        temp += Math.sign(diff) * Math.min(Math.abs(diff) * 0.22, 0.38) + rnd(-0.03, 0.03);
      } else {
        temp += rnd(-0.07, 0.07);
      }
    }
    temp = clamp(temp, 15, 32);

    const humidity = Math.round(clamp(r.humidity + rnd(-1.3, 1.3), 32, 64));

    let motion = r.motion;
    if (r.status === "occupied" && Math.random() < 0.3) motion = !motion;
    else if (r.status === "cleaning") motion = true;
    else motion = false;

    let doorOpen = r.doorOpen;
    if (r.status === "occupied" && Math.random() < 0.05) {
      doorOpen = !doorOpen;
      evts.push({
        kind: "door",
        text: `Porte ${doorOpen ? "ouverte" : "refermée"} — Ch. ${r.number}`,
        room: r.id,
      });
    }

    return { ...r, temp: Math.round(temp * 10) / 10, humidity, motion, doorOpen };
  });

  if (Math.random() < 0.38) {
    const occ = next.filter((r) => r.status === "occupied");
    if (occ.length) {
      const r = pick(occ);
      evts.push({ kind: "motion", text: `Présence détectée — Ch. ${r.number}`, room: r.id });
    }
  }
  if (Math.random() < 0.14) {
    const act = next.filter((r) => r.hvac !== "off");
    if (act.length) {
      const r = pick(act);
      evts.push({
        kind: "hvac",
        text: `CVC ${r.temp > r.target ? "rafraîchit" : "stabilisé"} (${r.temp.toFixed(1).replace(".", ",")} °C) — Ch. ${r.number}`,
        room: r.id,
      });
    }
  }
  if (Math.random() < 0.08) {
    evts.push({ kind: "system", text: "Heartbeat passerelle OK — Zigbee canal 15 · KNX/IP" });
  }
  return { next, evts };
}

/* ————— format ————— */
export const fr1 = (n: number) => n.toFixed(1).replace(".", ",");
export const nowTime = (withSec = false) =>
  new Date().toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    ...(withSec ? { second: "2-digit" as const } : {}),
  });

export type { EventKind };
