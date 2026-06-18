"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { DrenchEngine } from "@/lib/fluid";

/* mix positions on the brand LUT */
export const SAUCES = [
  { name: "jerk molasses", mix: 0.0, css: "#7a1f06" },
  { name: "pepper mash", mix: 0.5, css: "#e8230d" },
  { name: "scotch bonnet", mix: 1.0, css: "#ff5400" },
] as const;

const LUT_STOPS: [number, string][] = [
  [0, "#7a1f06"],
  [0.5, "#e8230d"],
  [1, "#ff5400"],
];

export type DrenchHandle = {
  cupPour: (sauceIdx: number, human: boolean) => void;
};

type Props = {
  sauceIdx: number;
  onFill: (ratio: number) => void;
  onFirstPour: (css: string) => void;
  onDead: () => void;
};

type Cand = { x: number; y: number; t: number; captured: boolean; sauce: number };

const DrenchSim = forwardRef<DrenchHandle, Props>(function DrenchSim(
  { sauceIdx, onFill, onFirstPour, onDead },
  ref
) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<DrenchEngine | null>(null);
  const sauceRef = useRef(sauceIdx);
  sauceRef.current = sauceIdx;
  const pourScripts = useRef<{ t0: number; dur: number; x: number; mix: number; wander: number }[]>([]);
  const humanPoured = useRef(0);
  const firstPour = useRef(false);

  useImperativeHandle(ref, () => ({
    cupPour(idx: number, human: boolean) {
      pourScripts.current.push({
        t0: performance.now(),
        dur: 950,
        x: 0.24 + Math.random() * 0.52,
        mix: SAUCES[idx].mix,
        wander: Math.random() * 6.28,
      });
      if (human) {
        humanPoured.current++;
        markFirstPour(SAUCES[idx].css);
      }
    },
  }));

  const markFirstPour = (css: string) => {
    if (!firstPour.current) {
      firstPour.current = true;
      onFirstPour(css);
    }
  };

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDead();
      return;
    }

    let engine: DrenchEngine;
    try {
      engine = new DrenchEngine(canvas, {
        lutStops: LUT_STOPS,
        onContextLost: onDead,
      });
    } catch {
      onDead();
      return;
    }
    engineRef.current = engine;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const fit = () => {
      const r = host.getBoundingClientRect();
      canvas.width = Math.max(2, Math.round(r.width * dpr));
      canvas.height = Math.max(2, Math.round(r.height * dpr));
      engine.resize();
      rasterizeMask();
    };

    const rasterizeMask = () => {
      const word = document.getElementById("drench-wordmark");
      if (!word) return;
      const hostRect = host.getBoundingClientRect();
      const m = document.createElement("canvas");
      m.width = Math.round(hostRect.width);
      m.height = Math.round(hostRect.height);
      const ctx = m.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#fff";
      word.querySelectorAll<HTMLElement>("[data-line]").forEach((line) => {
        const lr = line.getBoundingClientRect();
        const cs = getComputedStyle(line);
        ctx.font = `${cs.fontWeight} ${parseFloat(cs.fontSize)}px Tanker, sans-serif`;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        const text = line.textContent || "";
        const met = ctx.measureText(text);
        const asc = met.actualBoundingBoxAscent;
        const desc = met.actualBoundingBoxDescent;
        const x = lr.left - hostRect.left;
        const y =
          lr.top - hostRect.top + (lr.height - (asc + desc)) / 2 + asc;
        ctx.fillText(text, x, y);
      });
      engine.uploadMask(m);
    };

    document.fonts.ready.then(() => {
      if (!engine.isDead) rasterizeMask();
    });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);

    /* ---------- pointer instrument: pan-y native, capture on intent ---------- */
    const cands = new Map<number, Cand>();
    const order: number[] = [];
    const uv = (cx: number, cy: number): [number, number] => {
      const r = host.getBoundingClientRect();
      return [(cx - r.left) / r.width, 1 - (cy - r.top) / r.height];
    };
    const sauceFor = (pid: number) => {
      const i = order.indexOf(pid);
      return (sauceRef.current + Math.max(0, i)) % SAUCES.length;
    };

    const capture = (pid: number, c: Cand) => {
      c.captured = true;
      try {
        canvas.setPointerCapture(pid);
      } catch {}
      humanPoured.current++;
      markFirstPour(SAUCES[sauceFor(pid)].css);
    };

    const down = (e: PointerEvent) => {
      const c: Cand = { x: e.clientX, y: e.clientY, t: performance.now(), captured: false, sauce: 0 };
      cands.set(e.pointerId, c);
      order.push(e.pointerId);
      if (e.pointerType === "mouse") capture(e.pointerId, c);
      else
        setTimeout(() => {
          const cc = cands.get(e.pointerId);
          if (cc && !cc.captured) capture(e.pointerId, cc);
        }, 90);
    };
    const move = (e: PointerEvent) => {
      const c = cands.get(e.pointerId);
      if (!c) return;
      const dx = e.clientX - c.x;
      const dy = e.clientY - c.y;
      if (!c.captured) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) capture(e.pointerId, c);
        else if (Math.abs(dy) > 8) return; /* vertical: browser will cancel us */
        else return;
      }
      const r = host.getBoundingClientRect();
      const [x, y] = uv(e.clientX, e.clientY);
      const mix = SAUCES[sauceFor(e.pointerId)].mix;
      engine.splat(x, y, (dx / r.width) * 150, (-dy / r.height) * 150, mix, 0.17, 0.07);
      c.x = e.clientX;
      c.y = e.clientY;
    };
    const up = (e: PointerEvent) => {
      cands.delete(e.pointerId);
      const i = order.indexOf(e.pointerId);
      if (i >= 0) order.splice(i, 1);
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    /* ---------- keyboard path ---------- */
    const noz = { x: 0.5, y: 0.6 };
    const key = (e: KeyboardEvent) => {
      const k = e.key;
      if (k === "ArrowLeft") noz.x = Math.max(0.04, noz.x - 0.045);
      else if (k === "ArrowRight") noz.x = Math.min(0.96, noz.x + 0.045);
      else if (k === "ArrowUp") noz.y = Math.min(0.96, noz.y + 0.045);
      else if (k === "ArrowDown") noz.y = Math.max(0.06, noz.y - 0.045);
      else if (k === "1" || k === "2" || k === "3") {
        host.dispatchEvent(new CustomEvent("saucekey", { detail: Number(k) - 1, bubbles: true }));
        return;
      } else if (k === " " || k === "Enter") {
        e.preventDefault();
        engine.splat(noz.x, noz.y, 0, -90, SAUCES[sauceRef.current].mix, 0.4, 0.16);
        humanPoured.current++;
        markFirstPour(SAUCES[sauceRef.current].css);
        return;
      } else return;
      e.preventDefault();
      engine.splat(noz.x, noz.y, 0, -45, SAUCES[sauceRef.current].mix, 0.16, 0.1);
    };
    host.addEventListener("keydown", key);

    /* ---------- loop: sim, holds, scripts, idle drizzle, probe, watchdog ---------- */
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let probeAt = 0;
    let nextIdle = performance.now() + 5200;
    let ambient: { t0: number; dur: number; x0: number; seed: number } | null = null;
    const born = performance.now();
    let emaFrame = 16;
    let slowSince = 0;
    let demoted = false;

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) {
        last = performance.now();
        loop(last);
      }
    });
    io.observe(host);

    const loop = (now: number) => {
      if (!visible || document.hidden || engine.isDead) return;
      raf = requestAnimationFrame(loop);
      const dtMs = now - last;
      last = now;
      if (dtMs <= 0 || dtMs > 200) return;
      const dt = Math.min(dtMs / 1000, 0.033);

      /* watchdog: sustained slow frames -> demote once, then die */
      emaFrame = emaFrame * 0.92 + dtMs * 0.08;
      if (emaFrame > 21) {
        if (!slowSince) slowSince = now;
        else if (now - slowSince > 2000) {
          if (!demoted) {
            demoted = true;
            engine.demote();
            slowSince = 0;
          } else {
            cleanup();
            onDead();
            return;
          }
        }
      } else slowSince = 0;

      /* held pointers pour continuously */
      cands.forEach((c, pid) => {
        if (!c.captured) return;
        const [x, y] = uv(c.x, c.y);
        engine.splat(x, y, 0, -22, SAUCES[sauceFor(pid)].mix, 0.08, 0.11);
      });

      /* scripted cup pours */
      const scripts = pourScripts.current;
      for (let i = scripts.length - 1; i >= 0; i--) {
        const s = scripts[i];
        const t = (now - s.t0) / s.dur;
        if (t >= 1) {
          scripts.splice(i, 1);
          continue;
        }
        const x = s.x + Math.sin(t * 9 + s.wander) * 0.008;
        const y = 0.93 - t * 0.5;
        engine.splat(x, y, 0, -70, s.mix, 0.24, 0.11);
      }

      /* idle drizzle: one ambient event at a time, cadence doubles after 60s */
      const anyPointer = order.length > 0;
      if (!ambient && !anyPointer && now > nextIdle) {
        ambient = { t0: now, dur: 1700, x0: 0.18 + Math.random() * 0.5, seed: Math.random() * 6.28 };
      }
      if (ambient) {
        const t = (now - ambient.t0) / ambient.dur;
        if (t >= 1) {
          ambient = null;
          const dwellMul = now - born > 60000 ? 2 : 1;
          nextIdle = now + (6000 + Math.random() * 3000) * dwellMul;
        } else {
          const x = ambient.x0 + 0.24 * Math.sin(t * 4.7 + ambient.seed);
          const y = 0.95 - t * 0.34;
          engine.splat(x, y, 0, -38, SAUCES[sauceRef.current].mix, 0.06, 0.09);
        }
      }

      engine.step(dt);
      engine.render();

      if (now > probeAt) {
        probeAt = now + 330;
        const ratio = engine.readFill();
        /* idle drizzle cannot ignite: human pours required upstream */
        onFill(humanPoured.current >= 3 ? ratio : Math.min(ratio, 0.84));
      }
    };
    raf = requestAnimationFrame(loop);

    const vis = () => {
      if (!document.hidden && visible) {
        last = performance.now();
        loop(last);
      }
    };
    document.addEventListener("visibilitychange", vis);

    const cleanup = () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", vis);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      host.removeEventListener("keydown", key);
    };
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 z-20"
      tabIndex={0}
      role="application"
      aria-label="Sauce pour. Arrow keys steer the nozzle, keys 1 to 3 pick a sauce, space pours. Pour sauce to fill the Saucy Bitez letters."
      style={{
        touchAction: "pan-y",
        WebkitUserSelect: "none",
        userSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
});

export default DrenchSim;
