"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A working DOL start/stop ladder diagram.
 * START energises K1; K1's auxiliary contact seals in; STOP breaks the circuit.
 */

const LIVE = "var(--signal)";
const DEAD = "var(--faint)";

function Contact({
  x,
  y,
  label,
  nc = false,
  closed,
  live,
  onClick,
}: {
  x: number;
  y: number;
  label: string;
  nc?: boolean;
  closed: boolean;
  live: boolean;
  onClick?: () => void;
}) {
  const color = live ? LIVE : DEAD;
  return (
    <g
      onClick={onClick}
      className={onClick ? "cursor-pointer" : undefined}
      role={onClick ? "button" : undefined}
      aria-label={onClick ? label : undefined}
    >
      {onClick && <rect x={x - 22} y={y - 22} width={44} height={52} fill="transparent" />}
      <path d={`M${x - 16} ${y} H${x - 6} M${x + 6} ${y} H${x + 16}`} stroke={color} strokeWidth={1.5} />
      <path d={`M${x - 6} ${y - 12} V${y + 12} M${x + 6} ${y - 12} V${y + 12}`} stroke={color} strokeWidth={1.5} />
      {nc && !live && <path d={`M${x - 11} ${y + 12} L${x + 11} ${y - 12}`} stroke={color} strokeWidth={1.5} />}
      {closed && live && <path d={`M${x - 6} ${y} H${x + 6}`} stroke={LIVE} strokeWidth={2} className="flow" />}
      <text
        x={x}
        y={y + 30}
        textAnchor="middle"
        className="fill-muted font-mono"
        style={{ fontSize: 11, letterSpacing: "0.1em" }}
      >
        {label}
      </text>
    </g>
  );
}

function Wire({ d, live }: { d: string; live: boolean }) {
  return (
    <>
      <path d={d} stroke={DEAD} strokeWidth={1.25} fill="none" opacity={live ? 0.35 : 1} />
      {live && <path d={d} stroke={LIVE} strokeWidth={2} fill="none" className="flow" />}
    </>
  );
}

export function StarterRung() {
  const [running, setRunning] = useState(false);
  const [startHeld, setStartHeld] = useState(false);
  const [stopHeld, setStopHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    if (stopHeld) return;
    clearTimeout(timer.current);
    setStartHeld(true);
    setRunning(true);
    timer.current = setTimeout(() => setStartHeld(false), 450);
  }

  function stop() {
    clearTimeout(timer.current);
    setStartHeld(false);
    setStopHeld(true);
    setRunning(false);
    timer.current = setTimeout(() => setStopHeld(false), 450);
  }

  const rung = running; // current flows through rung 1 whenever K1 is energised
  const sealLive = running;
  const startLive = startHeld && !stopHeld;

  return (
    <figure className="relative border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        <span>Fig. 01 · DOL start / stop</span>
        <span className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full transition-colors ${running ? "bg-run lamp-on" : "bg-line"}`}
          />
          <span className={running ? "text-run" : undefined}>{running ? "Running" : "Stopped"}</span>
        </span>
      </div>

      <svg viewBox="0 0 600 236" className="block w-full select-none" role="img" aria-label="Ladder diagram of a direct-on-line motor starter">
        {/* Rails */}
        <path d="M24 30 V214" stroke="var(--ink)" strokeWidth={2} />
        <path d="M576 30 V214" stroke="var(--ink)" strokeWidth={2} />
        <text x={24} y={20} textAnchor="middle" className="fill-ink font-mono" style={{ fontSize: 12 }}>L1</text>
        <text x={576} y={20} textAnchor="middle" className="fill-ink font-mono" style={{ fontSize: 12 }}>N</text>

        {/* Rung 1: STOP — START (‖ K1 seal-in) — OL — (K1) */}
        <Wire d="M24 70 H88" live={rung || startLive} />
        <Contact x={104} y={70} label="STOP" nc closed={!stopHeld} live={(rung || startLive) && !stopHeld} onClick={stop} />
        <Wire d="M120 70 H168" live={rung || startLive} />
        <Wire d="M168 70 H192 M224 70 H248" live={startLive} />
        <Contact x={208} y={70} label="START" closed={startHeld} live={startLive} onClick={start} />
        <Wire d="M168 70 V128 H192 M224 128 H248 V70" live={sealLive} />
        <Contact x={208} y={128} label="K1" closed={running} live={sealLive} />
        <Wire d="M248 70 H304" live={rung} />
        <Contact x={320} y={70} label="OL" nc closed live={rung} />
        <Wire d="M336 70 H456 M484 70 H576" live={rung} />
        {/* Coil */}
        <g>
          <path
            d="M462 56 A 18 18 0 0 0 462 84 M478 56 A 18 18 0 0 1 478 84"
            stroke={rung ? LIVE : DEAD}
            strokeWidth={1.75}
            fill="none"
          />
          <path d="M456 70 H459 M481 70 H484" stroke={rung ? LIVE : DEAD} strokeWidth={1.5} />
          <text x={470} y={100} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
            K1
          </text>
        </g>

        {/* Rung 2: K1 — (M1 run lamp) */}
        <Wire d="M24 186 H88" live={running} />
        <Contact x={104} y={186} label="K1" closed={running} live={running} />
        <Wire d="M120 186 H456 M484 186 H576" live={running} />
        <g className={running ? "lamp-on" : undefined}>
          <circle cx={470} cy={186} r={13} fill={running ? "var(--run)" : "none"} stroke={running ? "var(--run)" : DEAD} strokeWidth={1.5} />
          <path d="M461 177 L479 195 M479 177 L461 195" stroke={running ? "var(--panel)" : DEAD} strokeWidth={1.25} />
        </g>
        <text x={470} y={216} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
          M1 RUN
        </text>
      </svg>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <span className="max-w-[26ch] text-xs leading-snug text-muted">
          A motor starter with seal-in. It holds after you let go of START.
        </span>
        <span className="flex gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={start}
            className="border border-ink px-4 py-2 transition-colors hover:border-run hover:bg-run hover:text-white"
          >
            Start
          </button>
          <button
            type="button"
            onClick={stop}
            className="border border-signal px-4 py-2 text-signal transition-colors hover:bg-signal hover:text-white"
          >
            Stop
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
