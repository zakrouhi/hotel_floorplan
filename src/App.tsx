import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { EventItem, LogInput, Room, SceneKey } from "./types";
import {
  initialRooms,
  OUTSIDE_TEMP,
  SCENES,
  seedEvents,
  simulate,
  totalPower,
} from "./data";
import Header from "./components/Header";
import FloorPlan from "./components/FloorPlan";
import RoomPanel from "./components/RoomPanel";
import { ActivityFeed, OverviewPanel, StatusBar } from "./components/AsidePanels";

const IDLE_LIMIT_MS = 45_000;

export default function App() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [events, setEvents] = useState<EventItem[]>(seedEvents);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [lastAct, setLastAct] = useState(() => Date.now());
  const [isFs, setIsFs] = useState(false);
  const [latency, setLatency] = useState(23);
  const [kwh, setKwh] = useState(18.6);

  const roomsRef = useRef(rooms);
  roomsRef.current = rooms;
  const evtId = useRef(100);

  /* ————— journal ————— */
  const log = useCallback((e: LogInput) => {
    setEvents((prev) =>
      [
        {
          ...e,
          id: ++evtId.current,
          time: new Date().toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
        },
        ...prev,
      ].slice(0, 42)
    );
  }, []);

  /* ————— horloge ————— */
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  /* ————— simulation temps réel ————— */
  useEffect(() => {
    const t = setInterval(() => {
      const outside = OUTSIDE_TEMP + Math.sin(Date.now() / 900_000) * 0.6;
      const { next, evts } = simulate(roomsRef.current, outside);
      setRooms(next);
      evts.forEach(log);
      setLatency(Math.round(16 + Math.random() * 24));
      setKwh((k) => Math.round((k + (totalPower(next) / 1000) * 0.02) * 100) / 100);
    }, 2200);
    return () => clearInterval(t);
  }, [log]);

  /* ————— retour automatique au plan (mode kiosque) ————— */
  useEffect(() => {
    if (selectedId && now - lastAct > IDLE_LIMIT_MS) {
      setSelectedId(null);
      log({ kind: "system", text: "Inactivité — retour automatique au plan d’étage" });
    }
  }, [now, selectedId, lastAct, log]);

  /* ————— plein écran ————— */
  useEffect(() => {
    const h = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  const toggleFs = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* plein écran indisponible : on ignore */
    }
  }, []);

  const bump = useCallback(() => setLastAct(Date.now()), []);

  /* ————— actions ————— */
  const patch = useCallback(
    (id: string, p: Partial<Room>, l?: LogInput) => {
      setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, ...p } : r)));
      if (l) log(l);
    },
    [log]
  );

  const applyScene = useCallback(
    (id: string, key: SceneKey) => {
      const r = roomsRef.current.find((x) => x.id === id);
      if (!r) return;
      patch(id, SCENES[key].apply(r), {
        kind: "light",
        text: `Scène « ${SCENES[key].label} » appliquée — Ch. ${r.number}`,
        room: id,
      });
    },
    [patch]
  );

  const globalOff = useCallback(() => {
    setRooms((prev) =>
      prev.map((r) => ({
        ...r,
        lights: { ceiling: false, bed: false, bath: false, entry: false },
        tv: false,
      }))
    );
    log({ kind: "light", text: "Extinction générale des lumières — étage 1" });
  }, [log]);

  const globalEco = useCallback(() => {
    setRooms((prev) =>
      prev.map((r) => (r.status === "occupied" ? { ...r, ...SCENES.eco.apply(r) } : r))
    );
    log({ kind: "system", text: "Mode éco global — consignes relevées à 24 °C" });
  }, [log]);

  /* ————— dérivés ————— */
  const selected = rooms.find((r) => r.id === selectedId) ?? null;
  const remaining = selected
    ? Math.max(0, Math.round(IDLE_LIMIT_MS / 1000) - Math.floor((now - lastAct) / 1000))
    : null;

  const stats = useMemo(() => {
    const occupied = rooms.filter((r) => r.status === "occupied").length;
    const avg = rooms.reduce((s, r) => s + r.temp, 0) / rooms.length;
    const kw = totalPower(rooms) / 1000;
    const alerts = rooms.filter((r) => r.status === "maintenance").length;
    return { occupied, avg, kw, alerts };
  }, [rooms]);

  return (
    <div
      className="relative flex min-h-screen flex-col font-sans text-fog lg:h-screen lg:overflow-hidden"
      onPointerDown={bump}
    >
      <div className="noise" />

      <Header
        now={now}
        occupied={stats.occupied}
        total={rooms.length}
        avg={stats.avg}
        kw={stats.kw}
        alerts={stats.alerts}
        outside={OUTSIDE_TEMP}
        isFs={isFs}
        onToggleFs={toggleFs}
        onGlobalEco={globalEco}
        onGlobalOff={globalOff}
      />

      <main className="mx-auto grid w-full max-w-[1560px] flex-1 grid-cols-1 gap-3 px-3 py-3 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_375px] lg:gap-4 lg:px-5 lg:py-4 xl:grid-cols-[minmax(0,1fr)_405px]">
        <FloorPlan rooms={rooms} selectedId={selectedId} onSelect={setSelectedId} />

        <aside className="flex min-h-0 flex-col gap-3 lg:gap-4">
          {selected ? (
            <RoomPanel
              key={selected.id}
              room={selected}
              remaining={remaining}
              onClose={() => setSelectedId(null)}
              onPatch={patch}
              onScene={applyScene}
            />
          ) : (
            <OverviewPanel
              rooms={rooms}
              onSelect={setSelectedId}
              kw={stats.kw}
              avg={stats.avg}
              alerts={stats.alerts}
            />
          )}
          <ActivityFeed events={events} className="h-[300px] lg:h-auto lg:flex-1" />
        </aside>
      </main>

      <StatusBar latency={latency} devices={43} kwh={kwh} isFs={isFs} />
    </div>
  );
}
