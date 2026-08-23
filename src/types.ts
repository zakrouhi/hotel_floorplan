export type HvacMode = "cool" | "heat" | "auto" | "off";
export type RoomStatus = "occupied" | "free" | "cleaning" | "maintenance";
export type LightKey = "ceiling" | "bed" | "bath" | "entry";
export type SceneKey = "comfort" | "night" | "eco" | "away";
export type EventKind =
  | "motion"
  | "door"
  | "hvac"
  | "light"
  | "system"
  | "alert"
  | "service";

export interface Lights {
  ceiling: boolean;
  bed: boolean;
  bath: boolean;
  entry: boolean;
}

export interface Room {
  id: string;
  number: string;
  type: string;
  status: RoomStatus;
  guest?: string;
  stay?: string;
  arrival?: string;
  temp: number;
  target: number;
  humidity: number;
  hvac: HvacMode;
  lights: Lights;
  blinds: number;
  tv: boolean;
  dnd: boolean;
  service: boolean;
  motion: boolean;
  doorOpen: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  side: "top" | "bottom";
}

export interface EventItem {
  id: number;
  time: string;
  kind: EventKind;
  text: string;
  room?: string;
}

export interface LogInput {
  kind: EventKind;
  text: string;
  room?: string;
}
