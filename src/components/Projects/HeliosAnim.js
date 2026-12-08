import React, { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n";

// Een PLC krijgt een trigger van de sensor, Helios laat de camera kijken en herkent het bierkrat,
// de uitslag gaat terug naar de PLC. Alles in één SVG, aangestuurd met requestAnimationFrame.

const W = 700;
const H = 400;
const SPEED = 0.11; // px per ms
const GAP = 440; // afstand tussen kratten
const SENSOR_X = 300;
const CAM_X = 360;
const CRATE_W = 112;

// paden (rechte stukken) waarlangs een signaal loopt
const PLC_TO_HELIOS = [[150, 74], [520, 74]];
const HELIOS_TO_CAM = [[595, 114], [595, 150], [392, 150]];
const HELIOS_TO_PLC = [[520, 96], [150, 96]];

function along(points, t) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    const l = Math.hypot(x2 - x1, y2 - y1);
    segs.push([x1, y1, x2, y2, l]);
    total += l;
  }
  let d = Math.min(1, Math.max(0, t)) * total;
  for (const [x1, y1, x2, y2, l] of segs) {
    if (d <= l) return [x1 + ((x2 - x1) * d) / l, y1 + ((y2 - y1) * d) / l];
    d -= l;
  }
  const last = points[points.length - 1];
  return last;
}
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const pts = (p) => p.map((q) => q.join(",")).join(" ");

function Crate({ x }) {
  const y = 226;
  return (
    <g transform={`translate(${x - CRATE_W / 2} ${y})`}>
      {[14, 34, 54, 74, 94].map((bx) => (
        <g key={bx}>
          <rect x={bx - 5} y={-16} width="10" height="22" rx="3" fill="#3b1f0a" />
          <rect x={bx - 4} y={-22} width="8" height="8" rx="2" fill="#c9a227" />
        </g>
      ))}
      <rect width={CRATE_W} height="74" rx="6" fill="#f2b705" />
      <rect x="6" y="8" width={CRATE_W - 12} height="58" rx="4" fill="none" stroke="#c48a00" strokeWidth="3" />
      <rect x={CRATE_W / 2 - 20} y="16" width="40" height="12" rx="6" fill="#0b1f33" opacity=".85" />
      <line x1="6" y1="40" x2={CRATE_W - 6} y2="40" stroke="#c48a00" strokeWidth="3" />
    </g>
  );
}

function HeliosAnim() {
  const [t, setT] = useState(0);
  const en = useLang().lang === "en";
  const ref = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setT(2600); // een stilstaand beeld midden in de herkenning
      return;
    }
    let raf;
    let visible = true;
    let last = performance.now();
    let acc = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    ref.current && io.observe(ref.current);
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible && !document.hidden) {
        acc += dt;
        setT(acc);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // kratten
  const period = GAP / SPEED;
  const offset = (t * SPEED) % GAP;
  const crates = [0, 1, 2].map((i) => -CRATE_W + offset + i * GAP);
  // laatste keer dat een krat de sensor passeerde
  const sinceTrigger = ((((t * SPEED - CRATE_W / 2 - SENSOR_X) % GAP) + GAP) % GAP) / SPEED;
  const e = sinceTrigger; // ms sinds de trigger
  const triggeredCrateX = SENSOR_X + e * SPEED;

  const beam = e < 260;
  const p1 = seg(e, 0, 420);
  const p2 = seg(e, 420, 760);
  const flash = e > 760 && e < 940;
  const box = seg(e, 820, 1100);
  const showBox = e > 820 && e < 2300;
  const p3 = seg(e, 1250, 1650);
  const ok = e > 1650 && e < period - 200;

  const sig = (path, p, color) => {
    if (p <= 0 || p >= 1) return null;
    const [x, y] = along(path, p);
    return (
      <g>
        <circle cx={x} cy={y} r="9" fill={color} opacity=".25" />
        <circle cx={x} cy={y} r="4.5" fill={color} />
      </g>
    );
  };

  const bx = triggeredCrateX - CRATE_W / 2 - 8;
  const conf = Math.round(70 + 28 * box);

  return (
    <svg ref={ref} className="helios-anim" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={en ? "Animation: a sensor signals the PLC, Helios lets the camera look and recognises a beer crate on the conveyor belt, and the result goes back to the PLC." : "Animatie: een sensor geeft de PLC een signaal, Helios laat de camera kijken en herkent een bierkrat op de transportband, en de uitslag gaat terug naar de PLC."}>
      <defs>
        <pattern id="ha-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(47,180,224,.12)" strokeWidth="1" />
        </pattern>
        <radialGradient id="ha-sun" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#ffe7a3" />
          <stop offset=".5" stopColor="#ffb321" />
          <stop offset="1" stopColor="#f26b1d" />
        </radialGradient>
        <linearGradient id="ha-fov" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2fd0e6" stopOpacity=".35" />
          <stop offset="1" stopColor="#2fd0e6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#0b1f33" />
      <rect width={W} height={H} fill="url(#ha-grid)" />

      {/* bedrading */}
      <polyline points={pts(PLC_TO_HELIOS)} fill="none" stroke="#2c5b84" strokeWidth="2" />
      <polyline points={pts(HELIOS_TO_PLC)} fill="none" stroke="#2c5b84" strokeWidth="2" strokeDasharray="4 5" />
      <polyline points={pts(HELIOS_TO_CAM)} fill="none" stroke="#2c5b84" strokeWidth="2" />
      <polyline points={`90,120 90,190 ${SENSOR_X},190 ${SENSOR_X},252`} fill="none" stroke="#2c5b84" strokeWidth="2" />

      {/* camera met beeldveld */}
      <line x1={CAM_X} y1="0" x2={CAM_X} y2="132" stroke="#3a6a96" strokeWidth="6" />
      <polygon points={`${CAM_X - 18},176 ${CAM_X + 18},176 ${CAM_X + 92},300 ${CAM_X - 92},300`} fill="url(#ha-fov)" opacity={flash ? 1 : 0.55} />
      <g transform={`translate(${CAM_X - 32} 132)`}>
        <rect width="64" height="40" rx="6" fill="#16324f" stroke="#2fd0e6" strokeWidth="2" />
        <circle cx="32" cy="40" r="12" fill="#0b1f33" stroke="#2fd0e6" strokeWidth="2" />
        <circle cx="32" cy="40" r="5" fill={flash ? "#ffffff" : "#2fd0e6"} />
      </g>
      {flash && <circle cx={CAM_X} cy="172" r="40" fill="#ffffff" opacity={0.35 * (1 - seg(e, 760, 940))} />}

      {/* transportband */}
      <rect x="0" y="300" width={W} height="18" fill="#28435f" />
      <line x1="0" y1="301" x2={W} y2="301" stroke="#6f8fb0" strokeWidth="2" strokeDasharray="14 10" strokeDashoffset={-((t * SPEED) % 24)} />
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={i * 50 + 10} cy="327" r="8" fill="#1a2f46" stroke="#3a6a96" strokeWidth="2" />
      ))}

      {/* sensor */}
      <rect x={SENSOR_X - 6} y="252" width="12" height="48" rx="2" fill="#3a6a96" />
      <circle cx={SENSOR_X} cy="260" r="5" fill={beam ? "#ff5b3a" : "#5c2a22"} />
      {beam && <circle cx={SENSOR_X} cy="260" r="12" fill="#ff5b3a" opacity=".3" />}

      {crates.map((x, i) => (
        <Crate key={i} x={x + CRATE_W / 2} />
      ))}

      {/* herkenning */}
      {showBox && (
        <g opacity={box}>
          <rect x={bx} y="196" width={CRATE_W + 16} height="112" rx="4" fill="none" stroke="#7fd18b" strokeWidth="3" strokeDasharray={`${box * 480} 480`} />
          <g transform={`translate(${bx} 172)`}>
            <rect width="150" height="22" rx="3" fill="#7fd18b" />
            <text x="8" y="15.5" fontFamily="IBM Plex Mono, monospace" fontSize="13" fontWeight="600" fill="#0b1f33">
              {en ? "beer crate" : "bierkrat"} · {conf}%
            </text>
          </g>
        </g>
      )}

      {/* PLC */}
      <g transform="translate(30 40)">
        <rect width="120" height="80" rx="6" fill="#16324f" stroke="#3a6a96" strokeWidth="2" />
        <rect x="10" y="10" width="34" height="60" rx="3" fill="#0f2338" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx="27" cy={22 + i * 13} r="3.5" fill={(i === 0 && beam) || (i === 3 && ok) ? (i === 3 ? "#7fd18b" : "#ffb321") : "#24425f"} />
        ))}
        <text x="56" y="32" fontFamily="Archivo, sans-serif" fontSize="18" fontWeight="700" fill="#ffffff">PLC</text>
        <text x="56" y="50" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#9fc6ea">{en ? "control" : "besturing"}</text>
        <text x="56" y="66" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill={ok ? "#7fd18b" : beam ? "#ffb321" : "#5d7f9f"}>
          {ok ? "OK ✓" : beam || p1 > 0 ? "trigger" : en ? "waiting" : "wacht"}
        </text>
      </g>

      {/* Helios */}
      <g transform="translate(520 34)">
        <rect width="150" height="80" rx="6" fill="#16324f" stroke={p2 > 0 && p2 < 1 ? "#ffb321" : "#3a6a96"} strokeWidth="2" />
        <g transform="translate(14 16) scale(0.19)">
          <g fill="none" stroke="#2fd0e6" strokeWidth="12" strokeLinecap="round">
            <path d="M22 56 V22 H56" />
            <path d="M234 56 V22 H200" />
            <path d="M22 200 V234 H56" />
            <path d="M234 200 V234 H200" />
          </g>
          <circle cx="128" cy="128" r="60" fill="url(#ha-sun)" />
          <polygon points="128,104 148.8,116 148.8,140 128,152 107.2,140 107.2,116" fill="#0b2a44" />
        </g>
        <text x="66" y="38" fontFamily="Archivo, sans-serif" fontSize="20" fontWeight="800" fill="#ffffff" letterSpacing="1.5">HELIOS</text>
        <text x="66" y="56" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#9fc6ea">
          {showBox ? (en ? "recognised" : "herkend") : p2 > 0 ? (en ? "looking…" : "kijkt…") : en ? "ready" : "klaar"}
        </text>
      </g>

      {sig(PLC_TO_HELIOS, p1, "#ffb321")}
      {sig(HELIOS_TO_CAM, p2, "#2fd0e6")}
      {sig(HELIOS_TO_PLC, p3, "#7fd18b")}
    </svg>
  );
}

export default HeliosAnim;
