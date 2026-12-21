import * as React from "react";
import { createRoot } from "react-dom/client";
import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, Quality } from "mediabunny";
import "./styles.css";

let queueCompletedFile = null;

export function bootPulsewave(root) {
  createRoot(root).render(React.createElement(AppErrorBoundary, null, React.createElement(App)));
}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) return React.createElement("main", { className: "fatal", role: "alert" },
      React.createElement("h1", null, "Pulsewave could not open this project"),
      React.createElement("p", null, this.state.error.message || "Unexpected error"),
      React.createElement("button", { onClick: () => { localStorage.removeItem("pulsewave:draft"); location.reload(); } }, "Reset recovered draft")
    );
    return this.props.children;
  }
}
        "use strict";
        const { useEffect, useRef, useState, useSyncExternalStore } = React;
        function create(init) {
          let s;
          const subs = new Set();
          const past = [],
            future = [];
          const set = (p) => {
            const next = { ...s, ...(typeof p === "function" ? p(s) : p) };
            if (next.p !== s.p) {
              past.push({ p: s.p, sel: s.sel });
              if (past.length > 100) past.shift();
              future.length = 0;
            }
            s = next;
            subs.forEach((f) => f());
          };
          s = init(set);
          const use = () =>
            useSyncExternalStore(
              (f) => (subs.add(f), () => subs.delete(f)),
              () => s,
            );
          use.getState = () => s;
          use.setState = set;
          use.undo = () => {
            if (!past.length) return false;
            const previous = past.pop();
            future.push({ p: s.p, sel: s.sel });
            s = { ...s, ...previous };
            subs.forEach((f) => f());
            return true;
          };
          use.redo = () => {
            if (!future.length) return false;
            const next = future.pop();
            past.push({ p: s.p, sel: s.sel });
            s = { ...s, ...next };
            subs.forEach((f) => f());
            return true;
          };
          return use;
        }
        const glow = { glow: 0, glowColor: "#19e3c2" };
        const media = {
          src: "",
          x: 0.5,
          y: 0.5,
          size: 0.4,
          rotation: 0,
          round: true,
          beat: 0.25,
          spin: 0.5,
          beatSpin: 4,
          inertia: 0.5,
          opacity: 1,
          color: "#2255ff",
          colorAlpha: 0.2,
          beatColor: "#ff2d75",
          beatAlpha: 0.7,
          enChroma: false,
          keyColor: "#00ff00",
          keyTolerance: 0.35,
          keySoftness: 0.1,
          keySpill: 0.5,
          motionBlur: 0,
          moveX: 0,
          moveY: 0,
          moveSpeed: 1,
          jump: 0,
          countX: 1,
          gapX: 0.25,
          countY: 1,
          gapY: 0.25,
          countZ: 1,
          gapZ: 0.35,
          depthX: 0.5,
          depthY: 0.15,
          ...glow,
        };
        const DEFAULTS = {
          bars: {
            style: "round",
            shape: "circle",
            flip: false,
            sides: 6,
            rotation: 0,
            x: 0.5,
            y: 0.5,
            size: 0.25,
            height: 0.25,
            width: 0.6,
            from: "#19e3c2",
            to: "#8b5cff",
            beat: 0.15,
            ...glow,
          },
          particles: {
            count: 150,
            speed: 0.6,
            dot: 3,
            from: "#ffffff",
            beat: 3,
            ...glow,
          },
          text: {
            text: "Your song title",
            x: 0.5,
            y: 0.88,
            size: 0.06,
            from: "#ffffff",
            beat: 0.05,
            ...glow,
          },
          image: { ...media },
          svg: {
            ...media,
            size: 0.25,
            round: false,
            spin: 0,
            beatSpin: 0,
            color: "#19e3c2",
            colorAlpha: 1,
            beatAlpha: 1,
          },
        };
        DEFAULTS.wave = {
          shape: "circle",
          flip: false,
          sides: 6,
          x: 0.5,
          y: 0.5,
          size: 0.22,
          height: 0.22,
          soften: 2,
          bands: 4,
          bandGap: 0.14,
          fill: true,
          lineWidth: 6,
          colorMode: "rainbow",
          hue: 260,
          hueStep: 70,
          hueSpeed: 20,
          from: "#ff2d75",
          to: "#2255ff",
          beat: 0.12,
          glow: 20,
          glowColor: "#ff2dd1",
        };
        DEFAULTS.color = {
          fillColor: "#101840",
          fillGradient: false,
          fillColor2: "#ff2d75",
          fillAngle: 90,
          opacity: 1,
          beatFlash: 0,
        };
        for (const k of Object.keys(DEFAULTS))
          DEFAULTS[k] = {
            ...DEFAULTS[k],
            visible: true,
            layerOpacity: 1,
            blend: "normal",
          };
        const newId = () =>
          globalThis.crypto?.randomUUID?.() ||
          `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
        const layer = (type, o = {}) => ({
          id: newId(),
          type,
          ...DEFAULTS[type],
          ...o,
        });
        const scene = (bg, fx, layers) => ({
          bg,
          aspect: "16:9",
          audio: {
            count: 64,
            smooth: 0.6,
            sens: 5,
            low: 30,
            high: 14000,
            mirror: true,
          },
          fx: { trail: 0, rgb: 0, mirror: false, shake: 0, ...fx },
          layers,
        });
        const PRESETS = {
          Neon: () =>
            scene("#06050d", {}, [
              layer("wave"),
              layer("particles", { count: 90 }),
            ]),
          Halo: () =>
            scene("#0d1024", { shake: 6 }, [
              layer("particles"),
              layer("bars"),
              layer("text"),
            ]),
          Skyline: () =>
            scene("#101820", { trail: 0.6 }, [
              layer("bars", {
                shape: "line",
                style: "bars",
                y: 0.75,
                size: 0.45,
                height: 0.45,
                from: "#ffd23f",
                to: "#ff3f8e",
              }),
              layer("text", { y: 0.12 }),
            ]),
          Glitch: () =>
            scene("#05070a", { rgb: 14, shake: 14 }, [
              layer("bars", { shape: "polygon", style: "line", sides: 3 }),
              layer("particles", { count: 80 }),
            ]),
        };
        const useStore = create((set) => ({
          p: PRESETS.Halo(),
          sel: null,
          prec: 0.01,
          set: (patch) => set((s) => ({ p: { ...s.p, ...patch } })),
          edit: (id, patch) =>
            set((s) => ({
              p: {
                ...s.p,
                layers: s.p.layers.map((l) =>
                  l.id === id ? { ...l, ...patch } : l,
                ),
              },
            })),
        }));
        const imgs = new Map(),
          parts = new Map();
        let beat = 0,
          avg = 0;
        const clock = { now: () => performance.now() };
        function resetEngine() {
          beat = 0;
          avg = 0;
          trails.clear();
          keyed.clear();
          spins.clear();
          parts.clear();
        }
        const tmp = document.createElement("canvas"),
          copy = document.createElement("canvas");
        let sampleData = new Uint8Array(0),
          sampleValues = [],
          mirroredValues = [];
        function sample(an, rate, a, step = 1) {
          const dataLength = an?.frequencyBinCount || 1;
          if (sampleData.length !== dataLength)
            sampleData = new Uint8Array(dataLength);
          if (an) an.getByteFrequencyData(sampleData);
          else sampleData.fill(0);
          const n = a.mirror ? Math.ceil(a.count / 2) : a.count;
          if (sampleValues.length !== n) {
            sampleValues = new Array(n);
            mirroredValues = new Array(n * 2);
          }
          const bin = (hz) =>
            Math.min(dataLength - 1, Math.floor((hz / (rate / 2)) * dataLength));
          const ratio = a.high / a.low;
          for (let i = 0; i < n; i++) {
            const from = bin(a.low * Math.pow(ratio, i / n));
            const to = bin(a.low * Math.pow(ratio, (i + 1) / n));
            let v = 0;
            for (let b = from; b <= to; b++)
              v = Math.max(v, sampleData[b]);
            sampleValues[i] = (v / 255) ** 1.6;
            if (a.mirror) {
              mirroredValues[i] = sampleValues[i];
              mirroredValues[n * 2 - i - 1] = sampleValues[i];
            }
          }
          let bassSum = 0;
          for (let i = 1; i < Math.min(14, dataLength); i++)
            bassSum += sampleData[i];
          const bass = bassSum / (13 * 255) || 0;
          const beatDecay = step === 1 ? 0.88 : Math.pow(0.88, step),
            averageDecay = step === 1 ? 0.93 : Math.pow(0.93, step),
            averageWeight = step === 1 ? 0.07 : 1 - averageDecay;
          beat = Math.max(
            beat * beatDecay,
            Math.min(1, Math.max(0, bass - avg) * (a.sens ?? 5)),
          );
          avg = avg * averageDecay + bass * averageWeight;
          return {
            v: a.mirror ? mirroredValues : sampleValues,
            beat,
          };
        }
        function point(l, t, W, H) {
          const S = Math.min(W, H),
            cx = l.x * W,
            cy = l.y * H;
          if (l.shape === "line")
            return { x: cx + (t - 0.5) * W * 0.9, y: cy, nx: 0, ny: -1 };
          const a = t * Math.PI * 2 - Math.PI / 2;
          let r = l.size * S;
          if (l.shape === "polygon") {
            const s = (Math.PI * 2) / l.sides;
            r *= Math.cos(s / 2) / Math.cos(((t * Math.PI * 2) % s) - s / 2);
          }
          return {
            x: cx + Math.cos(a) * r,
            y: cy + Math.sin(a) * r,
            nx: Math.cos(a),
            ny: Math.sin(a),
          };
        }
        const mix = (a, b, t) =>
          "rgb(" +
          [1, 3, 5].map((i) => {
            const x = parseInt(a.slice(i, i + 2), 16),
              y = parseInt(b.slice(i, i + 2), 16);
            return Math.round(x + (y - x) * t);
          }) +
          ")";
        const spins = new Map();
        // speed rises quickly on a beat, then inertia decides how long it coasts
        function spinAngle(l, beat) {
          const now = clock.now(),
            s = spins.get(l.id) || { angle: 0, vel: l.spin, at: now };
          const dt = Math.max(0, Math.min(0.1, (now - s.at) / 1000)),
            inertia = l.inertia ?? 0.5;
          const target =
            l.spin +
            Math.min(1, beat) * (l.beatSpin ?? 4) * (Math.sign(l.spin) || 1);
          const rising = Math.abs(target) > Math.abs(s.vel);
          const tau = 0.03 + inertia * (rising ? 0.15 : 2.5);
          s.vel += (target - s.vel) * (1 - Math.exp(-dt / tau));
          s.angle += s.vel * dt;
          s.at = now;
          spins.set(l.id, s);
          return s.angle;
        }
        const keyed = new Map();
        // Chroma key: cache a keyed copy of the image and only redo it when the settings change
        function keyedImage(l, im) {
          const sig = [
            l.keyColor,
            l.keyTolerance,
            l.keySoftness,
            l.keySpill,
          ].join();
          const old = keyed.get(l.id);
          if (old && old.src === l.src && old.sig === sig) return old.canvas;
          const k = Math.min(1, 640 / Math.max(im.width, im.height)),
            w = Math.max(1, Math.round(im.width * k)),
            h = Math.max(1, Math.round(im.height * k));
          const cv = old?.canvas || document.createElement("canvas");
          cv.width = w;
          cv.height = h;
          const cx = cv.getContext("2d", { willReadFrequently: true });
          cx.drawImage(im, 0, 0, w, h);
          const px = cx.getImageData(0, 0, w, h),
            d = px.data,
            key = l.keyColor || "#00ff00";
          const kc = [1, 3, 5].map((i) => parseInt(key.slice(i, i + 2), 16)),
            big = kc.indexOf(Math.max(...kc)),
            o1 = (big + 1) % 3,
            o2 = (big + 2) % 3;
          const tol = (l.keyTolerance ?? 0.35) * 441.7,
            soft = (l.keySoftness ?? 0.1) * 441.7 + 1e-6,
            spill = l.keySpill ?? 0.5;
          for (let i = 0; i < d.length; i += 4) {
            const a = Math.max(
              0,
              Math.min(
                1,
                (Math.hypot(d[i] - kc[0], d[i + 1] - kc[1], d[i + 2] - kc[2]) -
                  tol) /
                  soft,
              ),
            );
            d[i + 3] *= a;
            const avg = (d[i + o1] + d[i + o2]) / 2;
            if (a > 0 && d[i + big] > avg)
              d[i + big] -= (d[i + big] - avg) * spill;
          }
          cx.putImageData(px, 0, 0);
          keyed.set(l.id, { src: l.src, sig, canvas: cv });
          return cv;
        }
        const trails = new Map();
        const tint = document.createElement("canvas");
        function customPath(l, W, H) {
          const all = l.paths.flatMap((p) => p.pts),
            mid = (i) =>
              (Math.min(...all.map((q) => q[i])) +
                Math.max(...all.map((q) => q[i]))) /
              2;
          const mx = mid(0),
            my = mid(1),
            k = l.size / 0.25,
            segs = [];
          let total = 0;
          l.paths.forEach((p, id) => {
            const pts = p.pts.map(([x, y]) => [
              l.x * W + (x - mx) * W * k,
              l.y * H + (y - my) * H * k,
            ]);
            if (p.closed) pts.push(pts[0]);
            const area = pts
              .slice(1)
              .reduce((s, b, i) => s + pts[i][0] * b[1] - b[0] * pts[i][1], 0);
            const own = [];
            let len = 0;
            pts.slice(1).forEach((b, i) => {
              const a = pts[i],
                d = Math.hypot(b[0] - a[0], b[1] - a[1]);
              if (d) {
                own.push({ a, b, d, at: len });
                len += d;
              }
            });
            if (!len) return;
            segs.push({
              own,
              len,
              from: total,
              id,
              closed: p.closed,
              side: (p.closed && area < 0 ? -1 : 1) * (l.flip ? -1 : 1),
            });
            total += len;
          });
          const pos = (s, d) => {
            d = s.closed
              ? (d + s.len) % s.len
              : Math.max(0, Math.min(s.len, d));
            const g = s.own.findLast((g) => g.at <= d),
              f = (d - g.at) / g.d;
            return [
              g.a[0] + (g.b[0] - g.a[0]) * f,
              g.a[1] + (g.b[1] - g.a[1]) * f,
            ];
          };
          return {
            total,
            at(t) {
              const s = segs.findLast((s) => s.from <= t * total),
                u = t * total - s.from;
              const [x, y] = pos(s, u),
                a = pos(s, u - 6),
                b = pos(s, u + 6),
                m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
              return {
                x,
                y,
                nx: ((b[1] - a[1]) / m) * s.side,
                ny: (-(b[0] - a[0]) / m) * s.side,
                id: s.id,
                closed: s.closed,
              };
            },
          };
        }
        // smooth curve through points (quadratic through midpoints); baseY closes an open curve down to a baseline
        function smoothPath(c, pts, closed, baseY) {
          const n = pts.length,
            mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          if (n < 3) return;
          if (closed) {
            const s = mid(pts[n - 1], pts[0]);
            c.moveTo(s[0], s[1]);
            for (let i = 0; i < n; i++) {
              const e = mid(pts[i], pts[(i + 1) % n]);
              c.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]);
            }
          } else {
            c.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < n - 1; i++) {
              const e = mid(pts[i], pts[i + 1]);
              c.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]);
            }
            c.lineTo(pts[n - 1][0], pts[n - 1][1]);
            if (baseY != null) {
              c.lineTo(pts[n - 1][0], baseY);
              c.lineTo(pts[0][0], baseY);
            }
          }
          c.closePath();
        }
        const BLEND = {
          normal: "source-over",
          add: "lighter",
          screen: "screen",
          multiply: "multiply",
          overlay: "overlay",
          difference: "difference",
        };
        const layerCanvas = document.createElement("canvas");
        const draw = {
          bars(c, l, { v, beat }, W, H) {
            const S = Math.min(W, H),
              n = v.length;
            const g = c.createLinearGradient(0, 0, W, H);
            g.addColorStop(0.2, l.from);
            g.addColorStop(0.8, l.to);
            c.strokeStyle = g;
            c.translate(l.x * W, l.y * H);
            c.rotate(((l.rotation ?? 0) * Math.PI) / 180);
            c.scale(1 + beat * l.beat, 1 + beat * l.beat);
            c.translate(-l.x * W, -l.y * H);
            const found =
              l.shape === "custom" && l.paths?.length
                ? customPath(l, W, H)
                : null;
            const custom = found?.total ? found : null;
            let first;
            const span = custom
              ? custom.total
              : l.shape === "line"
                ? W * 0.9
                : Math.PI * 2 * l.size * S;
            c.lineWidth =
              l.style === "line" ? 4 : Math.max(1, (span / n) * l.width);
            c.lineCap = l.style === "round" ? "round" : "butt";
            c.beginPath();
            v.forEach((val, i) => {
              const p = custom ? custom.at(i / n) : point(l, i / n, W, H),
                h = val * l.height * S + 2;
              const x = p.x + p.nx * h,
                y = p.y + p.ny * h;
              if (l.style === "line") {
                if (!first || first.id !== p.id) {
                  if (first?.closed) c.lineTo(first.x, first.y);
                  c.moveTo(x, y);
                  first = { x, y, id: p.id, closed: p.closed };
                } else c.lineTo(x, y);
              } else {
                c.moveTo(p.x, p.y);
                c.lineTo(x, y);
              }
            });
            if (custom) {
              if (first?.closed) c.lineTo(first.x, first.y);
            } else if (l.style === "line" && l.shape !== "line") c.closePath();
            c.stroke();
          },
          particles(c, l, { beat }, W, H) {
            let list = parts.get(l.id);
            if (!list || list.length !== l.count)
              parts.set(
                l.id,
                (list = Array.from({ length: l.count }, () => ({
                  a: Math.random() * 6.283,
                  d: Math.random(),
                  z: 0.3 + Math.random(),
                }))),
              );
            c.fillStyle = l.from;
            for (const p of list) {
              p.d = (p.d + 0.002 * l.speed * p.z * (1 + beat * l.beat)) % 1;
              const r = (p.d * Math.hypot(W, H)) / 2;
              c.globalAlpha = p.d;
              c.beginPath();
              c.arc(
                W / 2 + Math.cos(p.a) * r,
                H / 2 + Math.sin(p.a) * r,
                l.dot * p.z,
                0,
                6.283,
              );
              c.fill();
            }
          },
          text(c, l, { beat }, W, H) {
            c.fillStyle = l.from;
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.font = `700 ${l.size * Math.min(W, H) * (1 + beat * l.beat)}px system-ui, sans-serif`;
            c.fillText(l.text, l.x * W, l.y * H);
          },
          wave(c, l, { v, beat }, W, H) {
            const S = Math.min(W, H),
              n = v.length;
            let vals = v;
            for (let k = 0; k < (l.soften ?? 2); k++) {
              const prev = vals;
              vals = prev.map(
                (x, i) =>
                  (prev[(i + n - 1) % n] + 2 * x + prev[(i + 1) % n]) / 4,
              );
            }
            const found =
                l.shape === "custom" && l.paths?.length
                  ? customPath(l, W, H)
                  : null,
              custom = found?.total ? found : null;
            const groups = [];
            vals.forEach((val, i) => {
              const p = custom ? custom.at(i / n) : point(l, i / n, W, H),
                h = val * l.height * S + 2,
                q = [p.x + p.nx * h, p.y + p.ny * h],
                id = p.id ?? 0,
                g = groups.at(-1);
              if (!g || g.id !== id)
                groups.push({
                  id,
                  closed: custom ? p.closed : l.shape !== "line",
                  pts: [q],
                });
              else g.pts.push(q);
            });
            const cx = l.x * W,
              cy = l.y * H,
              bands = Math.max(1, l.bands ?? 4),
              t = clock.now() / 1000;
            for (let b = 0; b < bands; b++) {
              const k =
                (1 + beat * (l.beat ?? 0)) * (1 - b * (l.bandGap ?? 0.14));
              c.save();
              c.translate(cx, cy);
              c.scale(k, k);
              c.translate(-cx, -cy);
              c.fillStyle = c.strokeStyle =
                (l.colorMode ?? "rainbow") === "rainbow"
                  ? `hsl(${((l.hue ?? 260) + b * (l.hueStep ?? 70) + t * (l.hueSpeed ?? 20)) % 360} 90% 55%)`
                  : mix(
                      l.from || "#ff2d75",
                      l.to || "#2255ff",
                      bands > 1 ? b / (bands - 1) : 0,
                    );
              c.lineWidth = (l.lineWidth ?? 6) / k;
              c.lineJoin = "round";
              for (const g of groups) {
                c.beginPath();
                smoothPath(c, g.pts, g.closed, l.shape === "line" ? cy : null);
                (l.fill ?? true) ? c.fill() : c.stroke();
              }
              c.restore();
            }
          },
          color(c, l, { beat }, W, H) {
            let f = l.fillColor || "#101840";
            if (l.fillGradient) {
              const r = ((l.fillAngle ?? 90) * Math.PI) / 180,
                dx = Math.cos(r),
                dy = Math.sin(r),
                h = Math.hypot(W, H) / 2;
              f = c.createLinearGradient(
                W / 2 - dx * h,
                H / 2 - dy * h,
                W / 2 + dx * h,
                H / 2 + dy * h,
              );
              f.addColorStop(0, l.fillColor || "#101840");
              f.addColorStop(1, l.fillColor2 || "#ff2d75");
            }
            c.globalAlpha = Math.min(
              1,
              (l.opacity ?? 1) + beat * (l.beatFlash ?? 0),
            );
            c.fillStyle = f;
            c.fillRect(0, 0, W, H);
          },
          image(c, l, { beat }, W, H) {
            if (!l.src) return;
            let im = imgs.get(l.src);
            if (!im) {
              im = new Image();
              im.src = l.src;
              imgs.set(l.src, im);
            }
            if (!im.width) return;
            const S = Math.min(W, H),
              t = Math.min(1, beat),
              d = l.size * S * (1 + beat * l.beat),
              k = d / Math.min(im.width, im.height);
            const w = im.width * k,
              h = im.height * k;
            const tw = (tint.width = Math.ceil(l.round ? d : w)),
              th = (tint.height = Math.ceil(l.round ? d : h));
            const x = tint.getContext("2d"),
              from = l.colorAlpha ?? 0,
              to = l.beatAlpha ?? 0;
            if (l.round) {
              x.beginPath();
              x.arc(tw / 2, th / 2, d / 2, 0, 6.283);
              x.clip();
            }
            x.drawImage(
              l.enChroma === true ? keyedImage(l, im) : im,
              (tw - w) / 2,
              (th - h) / 2,
              w,
              h,
            );
            if (l.enColor !== false) {
              x.globalCompositeOperation = "source-atop";
              x.globalAlpha = from + (to - from) * t;
              x.fillStyle = mix(
                l.color || "#ffffff",
                l.beatColor || "#ffffff",
                t,
              );
              x.fillRect(0, 0, tw, th);
            }
            const mv = l.enMove === false ? 0 : 1,
              m = (clock.now() / 1000) * (l.moveSpeed ?? 1);
            const now = {
              x: l.x * W + (Math.sin(m * 2) * (l.moveX ?? 0) * mv * W) / 2,
              y:
                l.y * H +
                (Math.sin(m * 3) * (l.moveY ?? 0) * mv * H) / 2 -
                beat * (l.jump ?? 0) * mv * S,
              a:
                (l.enRotate === false ? 0 : spinAngle(l, beat)) +
                ((l.rotation ?? 0) * Math.PI) / 180,
              d,
            };
            const rp = l.enRepeat !== false,
              nx = rp ? (l.countX ?? 1) : 1,
              ny = rp ? (l.countY ?? 1) : 1,
              nz = rp ? (l.countZ ?? 1) : 1;
            const trail = trails.get(l.id) || [];
            trail.unshift(now);
            trail.length = Math.min(
              trail.length,
              1 +
                Math.round(
                  (l.enBlur === false ? 0 : (l.motionBlur ?? 0)) *
                    (nx * ny * nz > 30 ? 3 : 10),
                ),
            );
            trails.set(l.id, trail);
            const stamp = (s, alpha) => {
              for (let z = nz - 1; z >= 0; z--) {
                const f = 1 / (1 + z * (l.gapZ ?? 0.35)),
                  vx = (l.depthX ?? 0.5) * W,
                  vy = (l.depthY ?? 0.15) * H;
                for (let i = 0; i < nx; i++)
                  for (let j = 0; j < ny; j++) {
                    const px = s.x + (i - (nx - 1) / 2) * (l.gapX ?? 0.25) * W,
                      py = s.y + (j - (ny - 1) / 2) * (l.gapY ?? 0.25) * H;
                    c.save();
                    c.globalAlpha = (l.opacity ?? 1) * alpha * f;
                    c.translate(vx + (px - vx) * f, vy + (py - vy) * f);
                    c.rotate(s.a);
                    c.scale((f * s.d) / d, (f * s.d) / d);
                    c.drawImage(tint, -tw / 2, -th / 2);
                    c.restore();
                  }
              }
            };
            const shine = c.shadowBlur;
            c.shadowBlur = 0;
            for (let i = trail.length - 1; i > 0; i--)
              for (const q of [0, 0.5]) {
                const a = trail[i],
                  b = trail[i - 1],
                  at = (key) => a[key] + (b[key] - a[key]) * q;
                stamp(
                  { x: at("x"), y: at("y"), a: at("a"), d: at("d") },
                  0.3 * (1 - i / trail.length),
                );
              }
            c.shadowBlur = shine;
            stamp(now, 1);
          },
        };
        function render(c, p, audio, time) {
          const { width: W, height: H } = c.canvas,
            { fx } = p;
          c.globalAlpha = 1 - fx.trail * 0.9;
          c.fillStyle = p.bg;
          c.fillRect(0, 0, W, H);
          c.globalAlpha = 1;
          c.save();
          const s = fx.shake * audio.beat;
          c.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
          for (const l0 of p.layers) {
            if (l0.visible === false) continue;
            const l = l0.enScale === false ? { ...l0, beat: 0 } : l0;
            const alpha = l.layerOpacity ?? 1,
              mode = BLEND[l.blend] || "source-over",
              off = alpha < 1 || mode !== "source-over";
            if (off) {
              if (layerCanvas.width !== W || layerCanvas.height !== H) {
                layerCanvas.width = W;
                layerCanvas.height = H;
              } else layerCanvas.getContext("2d").clearRect(0, 0, W, H);
            }
            const g = off ? layerCanvas.getContext("2d") : c;
            g.save();
            g.shadowBlur =
              (l.enGlow === false ? 0 : (l.glow ?? 0)) * (1 + audio.beat);
            g.shadowColor = l.glowColor || "#ffffff";
            (l.type === "svg" ? draw.image : draw[l.type])?.(
              g,
              l,
              audio,
              W,
              H,
              time,
            );
            g.restore();
            if (off) {
              c.save();
              c.globalAlpha = alpha;
              c.globalCompositeOperation = mode;
              c.drawImage(layerCanvas, 0, 0);
              c.restore();
            }
          }
          c.restore();
          if (fx.mirror) {
            c.save();
            c.translate(W, 0);
            c.scale(-1, 1);
            c.drawImage(c.canvas, 0, 0, W / 2, H, 0, 0, W / 2, H);
            c.restore();
          }
        }
        // RGB split is applied to the visible canvas so it never feeds back into motion blur
        function present(out, src, shift) {
          const { width: W, height: H } = src;
          if (out.canvas.width !== W) out.canvas.width = W;
          if (out.canvas.height !== H) out.canvas.height = H;
          if (shift < 1) return out.drawImage(src, 0, 0);
          tmp.width = copy.width = W;
          tmp.height = copy.height = H;
          const t = tmp.getContext("2d");
          out.fillStyle = "#000";
          out.fillRect(0, 0, W, H);
          out.globalCompositeOperation = "lighter";
          [
            ["#f00", -shift],
            ["#0f0", 0],
            ["#00f", shift],
          ].forEach(([color, dx]) => {
            t.globalCompositeOperation = "source-over";
            t.drawImage(src, 0, 0);
            t.globalCompositeOperation = "multiply";
            t.fillStyle = color;
            t.fillRect(0, 0, W, H);
            out.drawImage(tmp, dx, 0);
          });
          out.globalCompositeOperation = "source-over";
        }
        const RANGE = {
          sides: [3, 12, 1],
          x: [0, 1, 0.01],
          y: [0, 1, 0.01],
          size: [0.02, 1, 0.01],
          rotation: [-180, 180, 1],
          height: [0, 0.6, 0.01],
          width: [0.1, 1, 0.05],
          beat: [0, 4, 0.05],
          count: [8, 400, 1],
          speed: [0, 4, 0.1],
          dot: [1, 10, 0.5],
          spin: [-3, 3, 0.1],
          smooth: [0, 0.95, 0.01],
          low: [20, 300, 5],
          high: [2000, 18000, 100],
          trail: [0, 1, 0.05],
          rgb: [0, 40, 1],
          shake: [0, 40, 1],
        };
        const INTEGER_FIELDS = new Set([
          "sides",
          "count",
          "bands",
          "countX",
          "countY",
          "countZ",
          "rotation",
        ]);
        Object.assign(RANGE, {
          layerOpacity: [0, 1, 0.01],
          bands: [1, 8, 1],
          bandGap: [0, 0.3, 0.01],
          lineWidth: [1, 40, 1],
          hue: [0, 360, 1],
          hueStep: [0, 180, 1],
          hueSpeed: [-120, 120, 1],
          soften: [0, 6, 1],
          beatFlash: [0, 1, 0.01],
          fillAngle: [0, 360, 1],
          keyTolerance: [0, 1, 0.01],
          keySoftness: [0, 1, 0.01],
          keySpill: [0, 1, 0.01],
          opacity: [0, 1, 0.01],
          colorAlpha: [0, 1, 0.01],
          beatAlpha: [0, 1, 0.01],
          sens: [1, 12, 0.5],
          beatSpin: [0, 15, 0.5],
          inertia: [0, 1, 0.01],
        });
        const NAMES = { wave: "smooth bars", color: "color fill" };
        const LABELS = {
          rotation: "rotation (degrees)",
          layerOpacity: "layer opacity",
          blend: "blend mode",
          colorMode: "color mode",
          bandGap: "band gap",
          hueStep: "hue step per band",
          hueSpeed: "hue speed",
          soften: "smoothing",
          beatFlash: "flash on beat",
          lineWidth: "line width",
          fill: "fill shapes",
          fillColor: "color",
          fillGradient: "use gradient",
          fillColor2: "second color",
          fillAngle: "gradient angle",
          keyColor: "key color",
          keyTolerance: "tolerance",
          keySoftness: "edge softness",
          keySpill: "spill removal",
          motionBlur: "motion blur",
          moveX: "move sideways",
          moveY: "move up/down",
          moveSpeed: "move speed",
          jump: "jump on beat",
          countX: "repeat X",
          countY: "repeat Y",
          countZ: "repeat Z (depth)",
          gapX: "gap X",
          gapY: "gap Y",
          gapZ: "gap Z",
          depthX: "vanishing point X",
          depthY: "vanishing point Y",
          glowColor: "glow color",
          spin: "spin speed",
          beatSpin: "beat speed boost",
          inertia: "spin inertia",
          beat: "beat scale",
          opacity: "image opacity",
          color: "normal color",
          colorAlpha: "normal color opacity",
          beatColor: "beat color",
          beatAlpha: "beat color opacity",
          sens: "beat sensitivity",
        };
        Object.assign(RANGE, {
          glow: [0, 60, 1],
          motionBlur: [0, 1, 0.05],
          moveX: [0, 1, 0.01],
          moveY: [0, 1, 0.01],
          moveSpeed: [0, 4, 0.1],
          jump: [0, 0.5, 0.01],
          countX: [1, 10, 1],
          countY: [1, 10, 1],
          countZ: [1, 8, 1],
          gapX: [0, 1, 0.01],
          gapY: [0, 1, 0.01],
          gapZ: [0.05, 1, 0.05],
          depthX: [0, 1, 0.01],
          depthY: [0, 1, 0.01],
        });
        const svgUrl = (code) => {
          const doc = new DOMParser().parseFromString(code, "image/svg+xml"),
            s = doc.documentElement;
          if (s.nodeName !== "svg" || doc.querySelector("parsererror"))
            throw new Error("bad svg");
          const vb = (s.getAttribute("viewBox") || "")
            .trim()
            .split(/[ ,]+/)
            .map(Number);
          const w = vb[2] || parseFloat(s.getAttribute("width")) || 300,
            h = vb[3] || parseFloat(s.getAttribute("height")) || 300;
          if (!vb[2]) s.setAttribute("viewBox", `0 0 ${w} ${h}`);
          s.setAttribute("width", 512);
          s.setAttribute("height", (512 * h) / w);
          return (
            "data:image/svg+xml;charset=utf-8," +
            encodeURIComponent(new XMLSerializer().serializeToString(s))
          );
        };
        // Some WAV variants (24-bit, float, extensible) fail in <audio>; decode and rewrite them as plain 16-bit WAV
        const wavBlob = (b) => {
          const ch = Math.min(2, b.numberOfChannels),
            n = b.length,
            v = new DataView(new ArrayBuffer(44 + n * ch * 2));
          const str = (o, t) =>
            [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
          str(0, "RIFF");
          v.setUint32(4, 36 + n * ch * 2, true);
          str(8, "WAVEfmt ");
          v.setUint32(16, 16, true);
          v.setUint16(20, 1, true);
          v.setUint16(22, ch, true);
          v.setUint32(24, b.sampleRate, true);
          v.setUint32(28, b.sampleRate * ch * 2, true);
          v.setUint16(32, ch * 2, true);
          v.setUint16(34, 16, true);
          str(36, "data");
          v.setUint32(40, n * ch * 2, true);
          const data = Array.from({ length: ch }, (_, c) =>
            b.getChannelData(c),
          );
          for (let i = 0; i < n; i++)
            for (let c = 0; c < ch; c++)
              v.setInt16(
                44 + (i * ch + c) * 2,
                Math.max(-1, Math.min(1, data[c][i])) * 32767,
                true,
              );
          return new Blob([v], { type: "audio/wav" });
        };
        const loadSong = (el, f) => {
          const play = (blob) =>
            new Promise((ok, no) => {
              el.onloadeddata = () => {
                el.onerror = null;
                ok();
              };
              el.onerror = no;
              el.src = URL.createObjectURL(blob);
              el.load();
            });
          return play(f).catch(async () => {
            const buf = await new OfflineAudioContext(
              2,
              1,
              44100,
            ).decodeAudioData(await f.arrayBuffer());
            await play(wavBlob(buf));
          });
        };
        const isOn = (l, en) =>
          en === "enChroma" ? l[en] === true : l[en] !== false;
        const mins = (v) => {
          const m = /^(\d+)(?::([0-5]?\d))?$/.exec(String(v).trim());
          return m ? +m[1] * 60 + +(m[2] || 0) : NaN;
        };
        const LAYER = ["visible", "layerOpacity", "blend"];
        const IMG = {
          Basic: ["x", "y", "size", "rotation", "round", "opacity"],
          Rotation: { en: "enRotate", keys: ["spin", "beatSpin", "inertia"] },
          Scale: { en: "enScale", keys: ["beat"] },
          Color: {
            en: "enColor",
            keys: ["color", "colorAlpha", "beatColor", "beatAlpha"],
          },
          Chroma: {
            en: "enChroma",
            keys: ["keyColor", "keyTolerance", "keySoftness", "keySpill"],
          },
          Move: { en: "enMove", keys: ["moveX", "moveY", "moveSpeed", "jump"] },
          Blur: { en: "enBlur", keys: ["motionBlur"] },
          Repeat: {
            en: "enRepeat",
            keys: [
              "countX",
              "gapX",
              "countY",
              "gapY",
              "countZ",
              "gapZ",
              "depthX",
              "depthY",
            ],
          },
          Glow: { en: "enGlow", keys: ["glow", "glowColor"] },
          Layer: LAYER,
        };
        const GLOW = { en: "enGlow", keys: ["glow", "glowColor"] };
        const TABS = {
          image: IMG,
          svg: IMG,
          bars: {
            Shape: [
              "style",
              "shape",
              "flip",
              "sides",
              "rotation",
              "x",
              "y",
              "size",
              "height",
              "width",
            ],
            Color: ["from", "to"],
            Scale: { en: "enScale", keys: ["beat"] },
            Glow: GLOW,
            Layer: LAYER,
          },
          particles: {
            Basic: ["count", "speed", "dot"],
            Color: ["from"],
            Beat: { en: "enScale", keys: ["beat"] },
            Glow: GLOW,
            Layer: LAYER,
          },
          text: {
            Basic: ["text", "x", "y", "size"],
            Color: ["from"],
            Scale: { en: "enScale", keys: ["beat"] },
            Glow: GLOW,
            Layer: LAYER,
          },
          wave: {
            Shape: [
              "shape",
              "flip",
              "sides",
              "x",
              "y",
              "size",
              "height",
              "soften",
            ],
            Bands: ["bands", "bandGap", "fill", "lineWidth"],
            Color: ["colorMode", "hue", "hueStep", "hueSpeed", "from", "to"],
            Beat: { en: "enScale", keys: ["beat"] },
            Glow: GLOW,
            Layer: LAYER,
          },
          color: {
            Color: [
              "fillColor",
              "fillGradient",
              "fillColor2",
              "fillAngle",
              "opacity",
            ],
            Beat: ["beatFlash"],
            Layer: LAYER,
          },
        };
        const OPTIONS = {
          blend: [
            "normal",
            "add",
            "screen",
            "multiply",
            "overlay",
            "difference",
          ],
          colorMode: ["rainbow", "two colors"],
          style: ["bars", "round", "line", "sharp"].slice(0, 3),
          shape: ["line", "circle", "polygon", "custom"],
          aspect: ["16:9", "9:16", "1:1"],
        };
        const SIZES = {
          "16:9": [1280, 720],
          "9:16": [720, 1280],
          "1:1": [1080, 1080],
        };
        const outputSize = (aspect, resolution) => {
          const [w, h] = SIZES[aspect] || SIZES["16:9"];
          if (resolution === "project") return [w, h];
          const scale = Number(resolution) / Math.min(w, h);
          return [
            Math.round((w * scale) / 2) * 2,
            Math.round((h * scale) / 2) * 2,
          ];
        };
        const AVC_LEVELS = [
          { level: "28", maxFrame: 8192, maxRate: 245760 },
          { level: "2a", maxFrame: 8704, maxRate: 522240 },
          { level: "32", maxFrame: 22080, maxRate: 589824 },
          { level: "33", maxFrame: 36864, maxRate: 983040 },
          { level: "34", maxFrame: 36864, maxRate: 2073600 },
        ];
        const avcCodec = (width, height, fps) => {
          const macroblocks = Math.ceil(width / 16) * Math.ceil(height / 16);
          const level = AVC_LEVELS.find(
            (x) => macroblocks <= x.maxFrame && macroblocks * fps <= x.maxRate,
          );
          return level ? `avc1.6400${level.level}` : null;
        };
        const ICONS = {
          logo: React.createElement(
            React.Fragment,
            null,
            React.createElement("circle", { cx: "12", cy: "12", r: "9" }),
            React.createElement("path", { d: "M8 11v2M12 7v10M16 9.5v5" }),
          ),
          layers: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", { d: "M12 3l9 5-9 5-9-5 9-5z" }),
            React.createElement("path", { d: "M3 13l9 5 9-5" }),
          ),
          add: React.createElement(
            React.Fragment,
            null,
            React.createElement("rect", {
              x: "4",
              y: "4",
              width: "16",
              height: "16",
              rx: "4",
            }),
            React.createElement("path", { d: "M12 8v8M8 12h8" }),
          ),
          presets: React.createElement(
            React.Fragment,
            null,
            React.createElement("rect", {
              x: "4",
              y: "4",
              width: "7",
              height: "7",
              rx: "2",
            }),
            React.createElement("rect", {
              x: "13",
              y: "4",
              width: "7",
              height: "7",
              rx: "2",
            }),
            React.createElement("rect", {
              x: "4",
              y: "13",
              width: "7",
              height: "7",
              rx: "2",
            }),
            React.createElement("rect", {
              x: "13",
              y: "13",
              width: "7",
              height: "7",
              rx: "2",
            }),
          ),
          audio: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", {
              d: "M3 11v2M5 8a10 10 0 010 8M8 5a14 14 0 010 14M21 11v2M19 8a10 10 0 000 8M16 5a14 14 0 000 14",
            }),
            React.createElement("path", { d: "M10 9h4v6h-4z" }),
          ),
          bars: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", {
              d: "M4 19V9h3v10M10.5 19V5h3v14M17 19v-7h3v7",
            }),
          ),
          scene: React.createElement(
            React.Fragment,
            null,
            React.createElement("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "14",
              rx: "3",
            }),
            React.createElement("path", { d: "M3 16l5-4 4 3 3-2 6 4" }),
          ),
          play: React.createElement("path", {
            d: "M8 5l11 7-11 7z",
            fill: "currentColor",
          }),
          pause: React.createElement("path", {
            d: "M8 5v14M16 5v14",
            strokeWidth: "3",
          }),
          volume: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", { d: "M4 9v6h4l5 4V5L8 9H4z" }),
            React.createElement("path", { d: "M17 9c1.5 1.5 1.5 4.5 0 6" }),
          ),
          mute: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", { d: "M4 9v6h4l5 4V5L8 9H4z" }),
            React.createElement("path", { d: "M17 9l4 6M21 9l-4 6" }),
          ),
          full: React.createElement("path", {
            d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
          }),
          dots: React.createElement(
            React.Fragment,
            null,
            React.createElement("circle", { cx: "7", cy: "8", r: "1.6" }),
            React.createElement("circle", { cx: "16", cy: "6", r: "1.6" }),
            React.createElement("circle", { cx: "12", cy: "13", r: "1.6" }),
            React.createElement("circle", { cx: "18", cy: "16", r: "1.6" }),
            React.createElement("circle", { cx: "6", cy: "18", r: "1.6" }),
          ),
          text: React.createElement("path", { d: "M5 6h14M12 6v13M9 19h6" }),
          shape: React.createElement("path", { d: "M12 3l9 16H3L12 3z" }),
          swatch: React.createElement("rect", {
            x: "4",
            y: "4",
            width: "16",
            height: "16",
            rx: "3",
            fill: "currentColor",
            fillOpacity: ".45",
          }),
          wave: React.createElement("path", { d: "M3 12c3-8 6 8 9 0s6 8 9 0" }),
          back: React.createElement("path", { d: "M15 5l-7 7 7 7" }),
          up: React.createElement("path", { d: "M12 19V5M6 11l6-6 6 6" }),
          down: React.createElement("path", { d: "M12 5v14M6 13l6 6 6-6" }),
          copy: React.createElement(
            React.Fragment,
            null,
            React.createElement("rect", {
              x: "8",
              y: "8",
              width: "12",
              height: "12",
              rx: "2",
            }),
            React.createElement("path", {
              d: "M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2",
            }),
          ),
          trash: React.createElement("path", {
            d: "M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3",
          }),
          eyeoff: React.createElement(
            React.Fragment,
            null,
            React.createElement("path", { d: "M3 3l18 18" }),
            React.createElement("path", {
              d: "M10.6 6.2A9.8 9.8 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.2 3.7M6.5 7.6A17 17 0 002 12s4 7 10 7a9.6 9.6 0 004-.9",
            }),
          ),
          fit: React.createElement("path", {
            d: "M4 8V5a1 1 0 011-1h3M20 8V5a1 1 0 00-1-1h-3M4 16v3a1 1 0 001 1h3M20 16v3a1 1 0 01-1 1h-3",
          }),
          focus: React.createElement(
            React.Fragment,
            null,
            React.createElement("circle", { cx: "12", cy: "12", r: "3" }),
            React.createElement("path", {
              d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z",
            }),
          ),
        };
        const TYPEICON = {
          bars: "bars",
          wave: "wave",
          particles: "dots",
          text: "text",
          image: "scene",
          svg: "shape",
          color: "swatch",
        };
        let stockCache;
        // built-in images for the picker, drawn once on a canvas
        const stock = () =>
          (stockCache ||= [
            [
              "circle",
              (c) => {
                c.fillStyle = "#fff";
                c.beginPath();
                c.arc(64, 64, 56, 0, 6.283);
                c.fill();
              },
            ],
            [
              "glow",
              (c) => {
                const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
                g.addColorStop(0, "#fff");
                g.addColorStop(1, "rgba(255,255,255,0)");
                c.fillStyle = g;
                c.fillRect(0, 0, 128, 128);
              },
            ],
            [
              "ring",
              (c) => {
                c.strokeStyle = "#fff";
                c.lineWidth = 14;
                c.beginPath();
                c.arc(64, 64, 52, 0, 6.283);
                c.stroke();
              },
            ],
            [
              "rainbow",
              (c) => {
                const g = c.createConicGradient(0, 64, 64);
                [
                  "#f33",
                  "#ff3",
                  "#3f3",
                  "#3ff",
                  "#33f",
                  "#f3f",
                  "#f33",
                ].forEach((k, i) => g.addColorStop(i / 6, k));
                c.fillStyle = g;
                c.beginPath();
                c.arc(64, 64, 58, 0, 6.283);
                c.fill();
              },
            ],
            [
              "star",
              (c) => {
                c.fillStyle = "#fff";
                c.beginPath();
                for (let i = 0; i < 10; i++) {
                  const r = i % 2 ? 26 : 60,
                    a = (i * Math.PI) / 5 - Math.PI / 2;
                  c.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a));
                }
                c.fill();
              },
            ],
          ].map(([n, f]) => {
            const cv = document.createElement("canvas");
            cv.width = cv.height = 128;
            f(cv.getContext("2d"));
            return [n, cv.toDataURL()];
          }));
        const Icon = ({ n }) =>
          React.createElement(
            "svg",
            {
              viewBox: "0 0 24 24",
              width: "22",
              height: "22",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.7",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true",
            },
            ICONS[n],
          );
        function Field({ k, v, on }) {
          const { prec } = useStore();
          let input;
          if (OPTIONS[k])
            input = React.createElement(
              "select",
              { value: v, onChange: (e) => on(e.target.value) },
              OPTIONS[k].map((o) =>
                React.createElement("option", { key: o }, o),
              ),
            );
          else if (typeof v === "boolean")
            input = React.createElement("input", {
              type: "checkbox",
              checked: v,
              onChange: (e) => on(e.target.checked),
            });
          else if (typeof v === "number") {
            const [min, max, step] = RANGE[k] || [0, 1, 0.01],
              clamp = (value) => Math.min(max, Math.max(min, Number.isFinite(value) ? value : min)),
              st = INTEGER_FIELDS.has(k) ? step : prec,
              nudge = (d) => on(clamp(Math.round((v + d * st) * 1e5) / 1e5));
            input = React.createElement(
              "div",
              { className: "ctl" },
              React.createElement(
                "button",
                { "aria-label": "Decrease slightly", onClick: () => nudge(-1) },
                "\u25C0",
              ),
              React.createElement("input", {
                type: "range",
                min: min,
                max: max,
                step: st,
                value: v,
                onChange: (e) => on(clamp(+e.target.value)),
              }),
              React.createElement(
                "button",
                { "aria-label": "Increase slightly", onClick: () => nudge(1) },
                "\u25B6",
              ),
              React.createElement("input", {
                className: "val",
                type: "number",
                step: st,
                value: v,
                onChange: (e) => e.target.value !== "" && on(clamp(+e.target.value)),
              }),
            );
          } else
            input = React.createElement("input", {
              type: COLOR_FIELDS.has(k) ? "color" : "text",
              value: v,
              onChange: (e) => on(e.target.value),
            });
          return React.createElement(
            "label",
            null,
            React.createElement("span", null, LABELS[k] || k),
            input,
          );
        }
        const COLOR_FIELDS = new Set(["from", "to", "color", "beatColor", "glowColor", "keyColor", "fillColor", "fillColor2"]);
        const Fields = ({ obj, on }) =>
          Object.entries(obj)
            .filter(
              ([k]) => !["id", "type", "src", "layers", "paths"].includes(k),
            )
            .map(([k, v]) =>
              React.createElement(Field, {
                key: k,
                k: k,
                v: v,
                on: (x) => on({ [k]: x }),
              }),
            );
        const say = (m) => {
          document.getElementById("note").textContent = m;
        };
        const save = async (blob, filename) => {
          try {
            const d = window.claude?.use
              ? await window.claude.use("downloads")
              : null;
            if (d?.save) {
              await d.save({ filename, data: blob });
              say("");
            } else if (window.showSaveFilePicker) {
              const extension = filename
                  .slice(filename.lastIndexOf("."))
                  .toLowerCase(),
                type = blob.type || "application/octet-stream";
              const handle = await window.showSaveFilePicker({
                suggestedName: filename,
                types: [
                  {
                    description: extension.slice(1).toUpperCase() + " file",
                    accept: { [type]: [extension] },
                  },
                ],
              });
              const writable = await handle.createWritable();
              await writable.write(blob);
              await writable.close();
              say("Saved: " + filename);
            } else {
              const url = URL.createObjectURL(blob),
                a = document.createElement("a");
              a.href = url;
              a.download = filename;
              a.hidden = true;
              document.body.append(a);
              a.click();
              a.remove();
              window.setTimeout(() => URL.revokeObjectURL(url), 1000);
              say("Download started: " + filename);
            }
          } catch (e) {
            if (e instanceof DOMException && e.name === "AbortError")
              say("Save cancelled.");
            else
              say("Not saved: " + (e instanceof Error ? e.message : String(e)));
          }
        };
        const read = (file, how) =>
          new Promise((res) => {
            const r = new FileReader();
            r.onload = () => res(r.result);
            r[how](file);
          });
        const File_ = ({ label, accept, on }) =>
          React.createElement(
            "label",
            { className: "btn" },
            label,
            React.createElement("input", {
              hidden: true,
              type: "file",
              accept: accept,
              onChange: (e) => {
                e.target.files[0] && on(e.target.files[0]);
                e.target.value = "";
              },
            }),
          );
        function App() {
          const { p, sel, set, edit, prec } = useStore();
          const [tab, setTab] = useState("Basic"),
            [draggingLayer, setDraggingLayer] = useState(null),
            [dropTarget, setDropTarget] = useState(null);
          const view = useRef(),
            captureSize = useRef(null),
            player = useRef(),
            audio = useRef(null),
            rec = useRef(null),
            busy = useRef(false),
            cancel = useRef(false),
            songFile = useRef(null);
          const layerPointer = useRef({
            timer: null,
            id: null,
            pointerId: null,
            startY: 0,
            lastY: 0,
            active: false,
            scrolling: false,
            moved: false,
            overId: null,
            after: false,
            suppressClick: false,
          });
          const layerWheelState = useRef({
            id: null,
            delta: 0,
            at: 0,
            direction: 0,
          });
          const [range, setRange] = useState({
              full: true,
              from: "0:00",
              to: "0:00",
            }),
            [exportSettings, setExportSettings] = useState({
              resolution: "project",
              fps: 30,
            });
          const [recording, setRecording] = useState(false),
            [pendingSave, setPendingSave] = useState(null);
          const [panel, setPanel] = useState(null),
            [focus, setFocus] = useState(false),
            [menu, setMenu] = useState(false),
            [exportOpen, setExportOpen] = useState(false);
          const [songName, setSongName] = useState(""),
            [time, setTime] = useState(0),
            [dur, setDur] = useState(0),
            [playing, setPlaying] = useState(false),
            [muted, setMuted] = useState(false),
            [peaks, setPeaks] = useState([]);
          const [fill, setFill] = useState(false);
          const app = useRef();
          queueCompletedFile = setPendingSave;
          const current = p.layers.find((l) => l.id === sel);
          const [drawing, setDrawing] = useState(false);
          const target = ["bars", "wave"].includes(current?.type)
            ? current
            : p.layers.find((l) => l.type === "bars");
          const useShape = (paths) => {
            const all = paths.flatMap((q) => q.pts),
              mid = (i) =>
                (Math.min(...all.map((q) => q[i])) +
                  Math.max(...all.map((q) => q[i]))) /
                2;
            const patch = {
              shape: "custom",
              paths,
              x: mid(0),
              y: mid(1),
              size: 0.25,
            };
            const l = target || layer("bars");
            set({
              layers: target
                ? p.layers.map((o) => (o.id === l.id ? { ...o, ...patch } : o))
                : [...p.layers, { ...l, ...patch }],
            });
            useStore.setState({ sel: l.id });
            setDrawing(false);
          };
          useEffect(() => {
            const buffer = document.createElement("canvas");
            let id;
            const loop = () => {
              if (busy.current) {
                id = requestAnimationFrame(loop);
                return;
              }
              const { p } = useStore.getState(),
                size = captureSize.current || {},
                [w, h] = size.width
                  ? [size.width, size.height]
                  : SIZES[p.aspect] || SIZES["16:9"];
              if (buffer.width !== w || buffer.height !== h) {
                buffer.width = w;
                buffer.height = h;
              }
              const a = audio.current;
              if (a) a.an.smoothingTimeConstant = p.audio.smooth;
              try {
                render(
                  buffer.getContext("2d"),
                  p,
                  sample(a?.an, a?.ctx.sampleRate || 44100, p.audio),
                  player.current.currentTime,
                );
                present(view.current.getContext("2d"), buffer, p.fx.rgb);
              } catch (error) {
                console.error("Preview render failed", error);
                say("Preview paused: " + (error.message || "invalid project value"));
              }
              id = requestAnimationFrame(loop);
            };
            loop();
            return () => cancelAnimationFrame(id);
          }, []);
          const connect = () => {
            if (!audio.current) {
              const ctx = new AudioContext(),
                an = ctx.createAnalyser(),
                dest = ctx.createMediaStreamDestination();
              an.fftSize = 4096;
              const src = ctx.createMediaElementSource(player.current);
              src.connect(an);
              an.connect(ctx.destination);
              an.connect(dest);
              audio.current = { ctx, an, dest };
            }
            audio.current.ctx.resume();
          };
          const exportVideo = async () => {
            if (!songFile.current) return say("Load a song first.");
            if (!window.VideoEncoder || !window.AudioEncoder) return say("Video export requires a current Chromium browser with WebCodecs.");
            if (!range.full && [range.from, range.to].some((v) => Number.isNaN(mins(v)))) return say("Enter times as minutes:seconds, like 5:34.");
            const cfg = useStore.getState().p;
            const [W, H] = outputSize(cfg.aspect, exportSettings.resolution);
            const fps = exportSettings.fps;
            const audioBuffer = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(await songFile.current.arrayBuffer());
            const start = range.full ? 0 : Math.min(mins(range.from), audioBuffer.duration);
            const end = range.full || mins(range.to) <= start ? audioBuffer.duration : Math.min(mins(range.to), audioBuffer.duration);
            const frames = Math.floor((end - start) * fps);
            if (!frames) return say("Choose a non-empty export range.");
            const target = new BufferTarget();
            const output = new Output({ format: new Mp4OutputFormat(), target });
            const video = new CanvasSource(view.current, { codec: "avc", quality: new Quality({ bitrate: Math.min(50e6, Math.round((6e6 * W * H * fps) / (1280 * 720 * 30))) }) });
            const audioOut = new AudioBufferSource({ codec: "aac", quality: new Quality({ bitrate: 192000 }) });
            output.addVideoTrack(video, { frameRate: fps });
            output.addAudioTrack(audioOut);
            view.current.width = W; view.current.height = H;
            const segment = new AudioBuffer({ length: Math.ceil((end - start) * audioBuffer.sampleRate), numberOfChannels: 2, sampleRate: audioBuffer.sampleRate });
            for (let channel = 0; channel < 2; channel++) segment.copyToChannel(audioBuffer.getChannelData(Math.min(channel, audioBuffer.numberOfChannels - 1)).subarray(Math.floor(start * audioBuffer.sampleRate), Math.floor(end * audioBuffer.sampleRate)), channel);
            busy.current = true; setRecording(true);
            try {
              await output.start();
              // Supplying audio first prevents the muxer from retaining the much
              // larger encoded video track while it waits for matching timestamps.
              await audioOut.add(segment);
              audioOut.close();
              resetEngine();
              const buffer = document.createElement("canvas"); buffer.width = W; buffer.height = H;
              const ctx = buffer.getContext("2d", { alpha: false, desynchronized: true });
              const viewContext = view.current.getContext("2d", { alpha: false, desynchronized: true });
              for (let i = 0; i < frames && !cancel.current; i++) {
                const t = start + i / fps;
                try { render(ctx, cfg, sample(null, audioBuffer.sampleRate, cfg.audio), t); present(viewContext, buffer, cfg.fx.rgb); }
                catch (error) { throw new Error("Could not render frame " + i + ": " + error.message); }
                await video.add(i / fps, 1 / fps, { keyFrame: i % (fps * 2) === 0 });
                if (i % Math.max(1, fps) === 0) { say(`Exportingâ€¦ ${Math.round((i / frames) * 100)}%`); await new Promise((resolve) => setTimeout(resolve, 0)); }
              }
              if (cancel.current) { await output.cancel(); return say("Export cancelled."); }
              video.close(); await output.finalize();
              queueCompletedFile?.({ blob: new Blob([target.buffer], { type: "video/mp4" }), filename: "pulsewave.mp4" });
              say("Video is ready. Use Save video to choose where it goes.");
            } catch (error) { try { await output.cancel(); } catch {} say("Export failed: " + (error.message || error)); }
            finally { busy.current = false; setRecording(false); resetEngine(); }
          };
          const exportFast = async () => {
            if (busy.current) { cancel.current = true; return; }
            cancel.current = false;
            await exportVideo();
          };
          const move = (i, d) => {
            const a = [...p.layers];
            if (!a[i + d]) return;
            [a[i], a[i + d]] = [a[i + d], a[i]];
            set({ layers: a });
          };
          const moveTo = (id, targetId, after) => {
            const from = p.layers.findIndex((l) => l.id === id),
              target = p.layers.findIndex((l) => l.id === targetId);
            if (from < 0 || target < 0) return;
            let to = target + (after ? 1 : 0);
            if (from < to) to--;
            if (from === to) return;
            const layers = [...p.layers],
              [item] = layers.splice(from, 1);
            layers.splice(to, 0, item);
            set({ layers });
          };
          const layerPointerDown = (e, id) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            const s = layerPointer.current;
            clearTimeout(s.timer);
            const active = e.pointerType === "mouse";
            Object.assign(s, {
              id,
              pointerId: e.pointerId,
              startY: e.clientY,
              lastY: e.clientY,
              active,
              scrolling: false,
              moved: false,
              overId: id,
              after: false,
              suppressClick: false,
            });
            e.currentTarget.setPointerCapture(e.pointerId);
            if (active) {
              setDraggingLayer(id);
              setDropTarget({ id, after: false });
            } else
              s.timer = window.setTimeout(() => {
                if (s.id !== id || s.pointerId !== e.pointerId) return;
                s.active = true;
                setDraggingLayer(id);
                setDropTarget({ id, after: false });
              }, 450);
          };
          const layerPointerMove = (e) => {
            const s = layerPointer.current;
            if (s.pointerId !== e.pointerId || !s.id) return;
            if (!s.active) {
              if (Math.abs(e.clientY - s.startY) > 8) {
                clearTimeout(s.timer);
                s.timer = null;
                if (e.pointerType !== "mouse") s.scrolling = true;
              }
              if (s.scrolling) {
                const list = e.currentTarget.closest(".layers");
                list.scrollTop -= e.clientY - s.lastY;
                s.lastY = e.clientY;
              }
              return;
            }
            if (Math.abs(e.clientY - s.startY) > 5) s.moved = true;
            const list = e.currentTarget.closest(".layers"),
              bounds = list.getBoundingClientRect();
            if (e.clientY < bounds.top + 20) list.scrollTop -= 10;
            else if (e.clientY > bounds.bottom - 20) list.scrollTop += 10;
            const target = document
              .elementFromPoint(e.clientX, e.clientY)
              ?.closest("button[data-layer-id]");
            if (!target) {
              s.overId = null;
              setDropTarget(null);
              return;
            }
            const rect = target.getBoundingClientRect(),
              after = e.clientY > rect.top + rect.height * 0.6,
              id = target.dataset.layerId;
            if (s.overId !== id || s.after !== after) {
              s.overId = id;
              s.after = after;
              setDropTarget({ id, after });
            }
          };
          const finishLayerPointer = (e, commit) => {
            const s = layerPointer.current;
            if (s.pointerId !== e.pointerId) return;
            clearTimeout(s.timer);
            if (commit && s.active && s.moved && s.overId)
              moveTo(s.id, s.overId, s.after);
            if (commit && ((s.active && s.moved) || s.scrolling)) {
              s.suppressClick = true;
              window.setTimeout(() => {
                s.suppressClick = false;
              }, 250);
            }
            Object.assign(s, {
              id: null,
              pointerId: null,
              timer: null,
              active: false,
              scrolling: false,
              moved: false,
              overId: null,
              after: false,
            });
            setDraggingLayer(null);
            setDropTarget(null);
          };
          const wheelLayer = (e, id) => {
            e.preventDefault();
            const delta =
              Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (!delta) return;
            const w = layerWheelState.current,
              now = performance.now(),
              direction = Math.sign(delta);
            if (w.id !== id || now - w.at > 180 || w.direction !== direction)
              w.delta = 0;
            w.id = id;
            w.at = now;
            w.direction = direction;
            w.delta += delta;
            if (Math.abs(w.delta) < 60) return;
            w.delta = 0;
            move(
              p.layers.findIndex((l) => l.id === id),
              direction,
            );
          };
          useEffect(() => {
            const list = app.current?.querySelector(".layers");
            if (!list) return;
            const onWheel = (e) => {
              const button = e.target.closest("button[data-layer-id]");
              if (button) wheelLayer(e, button.dataset.layerId);
            };
            list.addEventListener("wheel", onWheel, { passive: false });
            return () => list.removeEventListener("wheel", onWheel);
          }, [p.layers]);
          const [sw, sh] = SIZES[p.aspect] || SIZES["16:9"];
          const fmt = (t) =>
            isFinite(t) && t > 0
              ? Math.floor(t / 60) +
                ":" +
                String(Math.floor(t % 60)).padStart(2, "0")
              : "0:00";
          const toggle = () => {
            const a = player.current;
            if (!a.src) return say("Load a song first.");
            a.paused ? (connect(), a.play()) : a.pause();
          };
          const deleteLayer = (id) => {
            if (!p.layers.some((l) => l.id === id)) return;
            set({ layers: p.layers.filter((l) => l.id !== id) });
            if (sel === id) {
              useStore.setState({ sel: null });
              setPanel(null);
            }
          };
          useEffect(() => {
            const onKeyDown = (e) => {
              const target = e.target;
              const isControl =
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                  /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
              const isTextEditing =
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                  target.tagName === "TEXTAREA" ||
                  target.tagName === "SELECT" ||
                  (target.tagName === "INPUT" &&
                    ![
                      "range",
                      "checkbox",
                      "radio",
                      "button",
                      "submit",
                      "reset",
                      "color",
                      "file",
                    ].includes(target.type)));
              if (isTextEditing) return;
              if ((e.ctrlKey || e.metaKey) && !e.altKey) {
                const key = e.key.toLowerCase();
                if (key === "z" && !e.shiftKey) {
                  e.preventDefault();
                  useStore.undo();
                  return;
                }
                if (key === "y" || (key === "z" && e.shiftKey)) {
                  e.preventDefault();
                  useStore.redo();
                  return;
                }
              }
              if (
                e.code === "Space" &&
                !isControl &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.altKey
              ) {
                e.preventDefault();
                if (!e.repeat) toggle();
                return;
              }
              if (
                e.key === "Delete" &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.altKey &&
                current
              ) {
                e.preventDefault();
                deleteLayer(current.id);
              }
            };
            window.addEventListener("keydown", onKeyDown);
            return () => window.removeEventListener("keydown", onKeyDown);
          }, [current, toggle, p.layers, sel]);
          const seekAt = (e) => {
            const r = e.currentTarget.getBoundingClientRect(),
              a = player.current;
            if (a.src && dur)
              a.currentTime =
                Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * dur;
          };
          const fs = () =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : app.current?.requestFullscreen?.();
          const wavePeaks = async (f) => {
            setPeaks([]);
            if (f.size > 80e6) return;
            try {
              const d = (
                  await new OfflineAudioContext(1, 1, 22050).decodeAudioData(
                    await f.arrayBuffer(),
                  )
                ).getChannelData(0),
                n = 160,
                step = Math.max(1, Math.floor(d.length / n)),
                out = [];
              for (let i = 0; i < n; i++) {
                let m = 0;
                for (
                  let k = i * step;
                  k < (i + 1) * step;
                  k += Math.max(1, step >> 6)
                )
                  m = Math.max(m, Math.abs(d[k]));
                out.push(m);
              }
              const top = Math.max(...out) || 1;
              setPeaks(out.map((v) => v / top));
            } catch {}
          };
          const NAV = [
            ["presets", "Presets"],
            ["audio", "Audio"],
            ["scene", "Scene"],
            ["add", "Add layer"],
          ];
          const precBar = React.createElement(
            "div",
            { className: "prec" },
            React.createElement("span", null, "Fine-tune step"),
            React.createElement(
              "div",
              { className: "row" },
              [
                ["Coarse", 0.05],
                ["Normal", 0.01],
                ["Fine", 0.001],
                ["Ultra", 0.0001],
              ].map(([n, v]) =>
                React.createElement(
                  "button",
                  {
                    key: n,
                    className: prec === v ? "active" : "",
                    onClick: () => useStore.setState({ prec: v }),
                  },
                  n,
                ),
              ),
            ),
          );
          const body = {
            layer: React.createElement(
              React.Fragment,
              null,
              precBar,
              current &&
                React.createElement(
                  React.Fragment,
                  null,
                  current.type === "image" &&
                    React.createElement(
                      "div",
                      { className: "picker" },
                      React.createElement(
                        "div",
                        { className: "thumbs" },
                        stock().map(([n, u]) =>
                          React.createElement(
                            "button",
                            {
                              key: n,
                              "aria-label": n,
                              className: current.src === u ? "active" : "",
                              onClick: () => edit(current.id, { src: u }),
                            },
                            React.createElement("img", { src: u, alt: "" }),
                          ),
                        ),
                      ),
                      React.createElement(
                        "div",
                        { className: "row" },
                        React.createElement(File_, {
                          label: "Pick image",
                          accept: "image/*",
                          on: async (f) =>
                            edit(current.id, {
                              src: await read(f, "readAsDataURL"),
                            }),
                        }),
                        React.createElement(
                          "button",
                          {
                            onClick: () =>
                              edit(current.id, { src: stock()[3][1] }),
                          },
                          "Use default",
                        ),
                      ),
                    ),
                  current.type === "svg" &&
                    React.createElement(File_, {
                      label: "Import SVG",
                      accept: ".svg,image/svg+xml",
                      on: async (f) => {
                        try {
                          edit(current.id, {
                            src: svgUrl(await read(f, "readAsText")),
                          });
                        } catch {
                          say("That file is not a valid SVG.");
                        }
                      },
                    }),
                  (() => {
                    const tabs = TABS[current.type],
                      names = Object.keys(tabs),
                      name = names.includes(tab) ? tab : names[0],
                      t = tabs[name],
                      keys = Array.isArray(t) ? t : t.keys,
                      en = Array.isArray(t) ? null : t.en,
                      off = en && !isOn(current, en);
                    return React.createElement(
                      React.Fragment,
                      null,
                      React.createElement(
                        "div",
                        { className: "tabtools" },
                        React.createElement(
                          "select",
                          {
                            className: "tabsel",
                            "aria-label": "Section",
                            value: name,
                            onChange: (e) => setTab(e.target.value),
                          },
                          names.map((n) =>
                            React.createElement(
                              "option",
                              { key: n, value: n },
                              n,
                              tabs[n].en
                                ? !isOn(current, tabs[n].en)
                                  ? " (off)"
                                  : " (on)"
                                : "",
                            ),
                          ),
                        ),
                        React.createElement(
                          "button",
                          {
                            type: "button",
                            "aria-label":
                              "Reset " + name + " settings to defaults",
                            onClick: () => {
                              const defaults = DEFAULTS[current.type],
                                patch = {};
                              keys.forEach((k) => {
                                if (k in defaults) patch[k] = defaults[k];
                              });
                              if (en)
                                patch[en] =
                                  defaults[en] ??
                                  (en === "enChroma" ? false : true);
                              if (name === "Shape" && keys.includes("shape"))
                                patch.paths = undefined;
                              edit(current.id, patch);
                              say(name + " settings reset to defaults.");
                            },
                          },
                          "Reset",
                        ),
                      ),
                      en &&
                        React.createElement(
                          "label",
                          { className: "en" },
                          React.createElement("input", {
                            type: "checkbox",
                            checked: !off,
                            onChange: (e) =>
                              edit(current.id, { [en]: e.target.checked }),
                          }),
                          " Enable ",
                          name.toLowerCase(),
                        ),
                      name === "Chroma" &&
                        React.createElement(
                          "div",
                          { className: "row" },
                          [
                            ["Green", "#00ff00"],
                            ["Blue", "#0000ff"],
                            ["Black", "#000000"],
                            ["White", "#ffffff"],
                          ].map(([n, c]) =>
                            React.createElement(
                              "button",
                              {
                                key: n,
                                onClick: () =>
                                  edit(current.id, { keyColor: c }),
                              },
                              n,
                            ),
                          ),
                        ),
                      React.createElement(
                        "fieldset",
                        { disabled: off },
                        React.createElement(Fields, {
                          obj: Object.fromEntries(
                            keys.map((k) => [
                              k,
                              current[k] ?? DEFAULTS[current.type][k],
                            ]),
                          ),
                          on: (patch) => edit(current.id, patch),
                        }),
                      ),
                    );
                  })(),
                ),
            ),
            add: React.createElement(
              React.Fragment,
              null,
              React.createElement(
                "div",
                { className: "grid" },
                React.createElement(File_, {
                  label: "Add image\u2026",
                  accept: "image/*",
                  on: async (f) => {
                    const l = layer("image", {
                      src: await read(f, "readAsDataURL"),
                    });
                    set({ layers: [...p.layers, l] });
                    useStore.setState({ sel: l.id });
                    setPanel("layer");
                  },
                }),
                Object.keys(DEFAULTS)
                  .filter((t) => t !== "image")
                  .map((t) =>
                    React.createElement(
                      "button",
                      {
                        key: t,
                        onClick: () => {
                          const l = layer(t);
                          set({
                            layers:
                              t === "color"
                                ? [l, ...p.layers]
                                : [...p.layers, l],
                          });
                          useStore.setState({ sel: l.id });
                          setPanel("layer");
                        },
                      },
                      "Add ",
                      NAMES[t] || t,
                    ),
                  ),
              ),
              React.createElement(
                "div",
                { className: "grid" },
                React.createElement(
                  "button",
                  {
                    onClick: () => {
                      setDrawing(true);
                    },
                  },
                  "Draw a shape",
                ),
              ),
            ),
            presets: React.createElement(
              React.Fragment,
              null,
              React.createElement(
                "div",
                { className: "row" },
                Object.keys(PRESETS).map((n) =>
                  React.createElement(
                    "button",
                    {
                      key: n,
                      onClick: () =>
                        useStore.setState({ p: PRESETS[n](), sel: null }),
                    },
                    n,
                  ),
                ),
              ),
            ),
            audio: React.createElement(
              React.Fragment,
              null,
              precBar,
              React.createElement(Fields, {
                obj: p.audio,
                on: (x) => set({ audio: { ...p.audio, ...x } }),
              }),
            ),
            scene: React.createElement(
              React.Fragment,
              null,
              precBar,
              React.createElement(Fields, {
                obj: { aspect: p.aspect, bg: p.bg, ...p.fx },
                on: (x) =>
                  "bg" in x || "aspect" in x
                    ? set(x)
                    : set({ fx: { ...p.fx, ...x } }),
              }),
            ),
          };
          return React.createElement(
            "div",
            {
              ref: app,
              className:
                "app" + (focus ? " focus" : "") + (panel ? " open" : ""),
            },
            React.createElement(
              "div",
              { className: "stage" },
              React.createElement("canvas", {
                ref: view,
                className: fill ? "fill" : "",
              }),
            ),
            React.createElement("audio", {
              ref: player,
              preload: "auto",
              onPlay: () => {
                connect();
                setPlaying(true);
              },
              onPause: () => setPlaying(false),
              onTimeUpdate: (e) => setTime(e.target.currentTime),
              onLoadedMetadata: (e) => setDur(e.target.duration),
            }),
            React.createElement(
              "header",
              { className: "bar glass" },
              React.createElement(
                "div",
                { className: "brand" },
                React.createElement(Icon, { n: "logo" }),
                React.createElement("b", null, "Pulsewave"),
              ),
              React.createElement(
                "div",
                { className: "title" },
                songName || "No song loaded",
              ),
              React.createElement(
                "div",
                { className: "actions" },
                React.createElement(File_, {
                  label: "Load song",
                  accept:
                    ".mp3,.wav,.wave,audio/mpeg,audio/wav,audio/x-wav,audio/wave,audio/*",
                  on: (f) => {
                    songFile.current = f;
                    setSongName(f.name);
                    say("Loading " + f.name + "ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â¦");
                    loadSong(player.current, f)
                      .then(() => {
                        say("Loaded: " + f.name);
                        wavePeaks(f);
                      })
                      .catch(() =>
                        say(
                          "Could not read " +
                            f.name +
                            ". The file may be damaged or use a format this browser cannot decode.",
                        ),
                      );
                  },
                }),
                React.createElement(
                  "button",
                  {
                    className: "icon",
                    "aria-label": fill ? "Fit video" : "Fill screen",
                    onClick: () => setFill(!fill),
                  },
                  React.createElement(Icon, { n: "fit" }),
                ),
                React.createElement(
                  "button",
                  {
                    className: "icon",
                    "aria-label": "Hide interface",
                    onClick: () => setFocus(true),
                  },
                  React.createElement(Icon, { n: "focus" }),
                ),
                React.createElement(
                  "div",
                  { className: "menu" },
                  React.createElement(
                    "button",
                    {
                      onClick: () => {
                        setMenu(!menu);
                        setExportOpen(false);
                      },
                    },
                    "Project",
                  ),
                  menu &&
                    React.createElement(
                      "div",
                      { className: "pop glass" },
                      React.createElement(
                        "button",
                        {
                          onClick: () =>
                            save(
                              new Blob([JSON.stringify(p)], {
                                type: "application/json",
                              }),
                              "project.pwave",
                            ),
                        },
                        "Save project",
                      ),
                      React.createElement(File_, {
                        label: "Open project",
                        accept: ".pwave,.json,application/json",
                        on: async (f) => {
                          try {
                            const d = JSON.parse(await read(f, "readAsText"));
                            if (
                              !d || typeof d !== "object" ||
                              !Array.isArray(d.layers) ||
                              !d.fx || typeof d.fx !== "object" ||
                              !d.audio || typeof d.audio !== "object" ||
                              !Object.values(d.audio).every((v) => typeof v === "number" || typeof v === "boolean") ||
                              !d.layers.every((l) => l && typeof l === "object" && typeof l.id === "string" && DEFAULTS[l.type])
                            ) throw 0;
                            useStore.setState({ p: d, sel: null });
                          } catch {
                            say("That file is not a Pulsewave project.");
                          }
                        },
                      }),
                    ),
                ),
                React.createElement(
                  "div",
                  { className: "menu" },
                  React.createElement(
                    "button",
                    {
                      className: "primary",
                      onClick: () => {
                        setExportOpen(!exportOpen);
                        setMenu(false);
                      },
                    },
                    "Export",
                  ),
                  exportOpen &&
                    React.createElement(
                      "div",
                      { className: "pop glass" },
                      React.createElement(
                        "label",
                        { className: "btn" },
                        React.createElement("input", {
                          type: "checkbox",
                          checked: range.full,
                          onChange: (e) =>
                            setRange({ ...range, full: e.target.checked }),
                        }),
                        " Full song",
                      ),
                      React.createElement(
                        "label",
                        { className: "btn" },
                        "from ",
                        React.createElement("input", {
                          type: "text",
                          placeholder: "0:00",
                          value: range.from,
                          onChange: (e) =>
                            setRange({ ...range, from: e.target.value }),
                          disabled: range.full,
                          style: { width: 52 },
                        }),
                        " to ",
                        React.createElement("input", {
                          type: "text",
                          placeholder: "0:00",
                          value: range.to,
                          onChange: (e) =>
                            setRange({ ...range, to: e.target.value }),
                          disabled: range.full,
                          style: { width: 52 },
                        }),
                        " (min:sec, 0:00 = end)",
                      ),
                      React.createElement(
                        "label",
                        { className: "export-setting" },
                        React.createElement("span", null, "Resolution"),
                        React.createElement(
                          "select",
                          {
                            "aria-label": "Export resolution",
                            value: exportSettings.resolution,
                            onChange: (e) =>
                              setExportSettings({
                                ...exportSettings,
                                resolution: e.target.value,
                              }),
                          },
                          [
                            ["project", "Project size"],
                            ["720", "720p"],
                            ["1080", "1080p"],
                            ["1440", "1440p"],
                          ].map(([value, label]) =>
                            React.createElement(
                              "option",
                              { key: value, value },
                              label,
                            ),
                          ),
                        ),
                      ),
                      React.createElement(
                        "label",
                        { className: "export-setting" },
                        React.createElement("span", null, "Frame rate"),
                        React.createElement(
                          "select",
                          {
                            "aria-label": "Export frame rate",
                            value: exportSettings.fps,
                            onChange: (e) =>
                              setExportSettings({
                                ...exportSettings,
                                fps: +e.target.value,
                              }),
                          },
                          [24, 30, 60, 120].map((fps) =>
                            React.createElement(
                              "option",
                              { key: fps, value: fps },
                              fps + " fps",
                            ),
                          ),
                        ),
                      ),
                      React.createElement(
                        "button",
                        { className: "primary", onClick: exportFast },
                        recording
                          ? busy.current
                            ? "Cancel export"
                            : "Stop and save"
                          : "Export video",
                      ),
                      pendingSave &&
                        React.createElement(
                          "button",
                          {
                            onClick: async () => {
                              const file = pendingSave;
                              await save(file.blob, file.filename);
                              setPendingSave(null);
                            },
                          },
                          "Save video",
                        ),
                    ),
                ),
              ),
            ),
            React.createElement("p", { id: "note", role: "status" }),
            focus &&
              React.createElement(
                "button",
                { className: "unfocus glass", onClick: () => setFocus(false) },
                "Show controls",
              ),
            React.createElement(
              "nav",
              { className: "strip glass", "aria-label": "Layers" },
              React.createElement(
                "div",
                { className: "layers" },
                p.layers.map((l) =>
                  React.createElement(
                    "button",
                    {
                      key: l.id,
                      "data-layer-id": l.id,
                      title:
                        (NAMES[l.type] || l.type) +
                        ": drag or scroll to reorder; long-press on touch",
                      "aria-label": NAMES[l.type] || l.type,
                      className: [
                        l.id === sel && panel === "layer" ? "active" : "",
                        l.visible === false ? "dim" : "",
                        draggingLayer === l.id ? "dragging" : "",
                        dropTarget?.id === l.id
                          ? dropTarget.after
                            ? "drop-after"
                            : "drop-before"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" "),
                      onPointerDown: (e) => layerPointerDown(e, l.id),
                      onPointerMove: layerPointerMove,
                      onPointerUp: (e) => finishLayerPointer(e, true),
                      onPointerCancel: (e) => finishLayerPointer(e, false),
                      onClick: () => {
                        if (layerPointer.current.suppressClick) {
                          layerPointer.current.suppressClick = false;
                          return;
                        }
                        if (l.id === sel && panel === "layer") setPanel(null);
                        else {
                          useStore.setState({ sel: l.id });
                          setPanel("layer");
                        }
                      },
                    },
                    React.createElement(Icon, {
                      n: TYPEICON[l.type] || "layers",
                    }),
                  ),
                ),
              ),
            ),
            React.createElement(
              "nav",
              { className: "tools glass", "aria-label": "Tools" },
              NAV.map(([id, label]) =>
                React.createElement(
                  "button",
                  {
                    key: id,
                    title: label,
                    "aria-label": label,
                    className: panel === id ? "active" : "",
                    onClick: () => setPanel(panel === id ? null : id),
                  },
                  React.createElement(Icon, { n: id === "add" ? "add" : id }),
                ),
              ),
            ),
            panel &&
              React.createElement(
                "aside",
                {
                  className:
                    "panel glass " +
                    (panel === "layer"
                      ? "layer-panel"
                      : "nav-panel " + panel + "-panel"),
                },
                React.createElement(
                  "div",
                  { className: "phead" },
                  React.createElement(
                    "button",
                    {
                      className: "icon",
                      "aria-label": "Close panel",
                      onClick: () => setPanel(null),
                    },
                    React.createElement(Icon, { n: "back" }),
                  ),
                  React.createElement(
                    "h2",
                    null,
                    panel === "layer"
                      ? current
                        ? NAMES[current.type] || current.type
                        : "Layer"
                      : NAV.find((n) => n[0] === panel)?.[1],
                  ),
                  panel === "layer" &&
                    current &&
                    React.createElement(
                      "div",
                      { className: "acts" },
                      React.createElement(
                        "button",
                        {
                          className: "icon",
                          "aria-label":
                            current.visible === false
                              ? "Show layer"
                              : "Hide layer",
                          onClick: () =>
                            edit(current.id, {
                              visible: current.visible === false,
                            }),
                        },
                        React.createElement(Icon, {
                          n: current.visible === false ? "eyeoff" : "focus",
                        }),
                      ),
                      React.createElement(
                        "button",
                        {
                          className: "icon",
                          "aria-label": "Move up",
                          onClick: () => move(p.layers.indexOf(current), -1),
                        },
                        React.createElement(Icon, { n: "up" }),
                      ),
                      React.createElement(
                        "button",
                        {
                          className: "icon",
                          "aria-label": "Move down",
                          onClick: () => move(p.layers.indexOf(current), 1),
                        },
                        React.createElement(Icon, { n: "down" }),
                      ),
                      React.createElement(
                        "button",
                        {
                          className: "icon",
                          "aria-label": "Duplicate layer",
                          onClick: () => {
                            const l = { ...current, id: newId() };
                            set({ layers: [...p.layers, l] });
                            useStore.setState({ sel: l.id });
                          },
                        },
                        React.createElement(Icon, { n: "copy" }),
                      ),
                      React.createElement(
                        "button",
                        {
                          className: "icon",
                          "aria-label": "Delete layer",
                          onClick: () => deleteLayer(current.id),
                        },
                        React.createElement(Icon, { n: "trash" }),
                      ),
                    ),
                ),
                React.createElement("div", { className: "pbody" }, body[panel]),
              ),
            React.createElement(
              "footer",
              { className: "dock glass" },
              React.createElement(
                "button",
                {
                  className: "play",
                  "aria-label": playing ? "Pause" : "Play",
                  onClick: toggle,
                },
                React.createElement(Icon, { n: playing ? "pause" : "play" }),
              ),
              React.createElement(
                "span",
                { className: "time" },
                fmt(time),
                " / ",
                fmt(dur),
              ),
              React.createElement(
                "div",
                {
                  className: "wave",
                  role: "slider",
                  "aria-label": "Seek",
                  "aria-valuemin": 0,
                  "aria-valuemax": Math.round(dur || 0),
                  "aria-valuenow": Math.round(time),
                  onPointerDown: (e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    seekAt(e);
                  },
                  onPointerMove: (e) => e.buttons && seekAt(e),
                },
                (peaks.length ? peaks : Array(90).fill(0.06)).map((v, k, a) =>
                  React.createElement("i", {
                    key: k,
                    className: k / a.length < time / (dur || 1) ? "on" : "",
                    style: { height: Math.max(8, v * 100) + "%" },
                  }),
                ),
              ),
              React.createElement(
                "button",
                {
                  className: "icon",
                  "aria-label": muted ? "Unmute" : "Mute",
                  onClick: () => {
                    player.current.muted = !muted;
                    setMuted(!muted);
                  },
                },
                React.createElement(Icon, { n: muted ? "mute" : "volume" }),
              ),
              React.createElement(
                "button",
                { className: "icon", "aria-label": "Fullscreen", onClick: fs },
                React.createElement(Icon, { n: "full" }),
              ),
            ),
            drawing &&
              React.createElement(ShapeEditor, {
                layer: target,
                size: SIZES[p.aspect],
                onUse: useShape,
                onSvg: (code) => {
                  const l = layer("svg", { src: svgUrl(code) });
                  set({ layers: [...p.layers, l] });
                  useStore.setState({ sel: l.id });
                  setDrawing(false);
                },
                onClose: () => setDrawing(false),
              }),
          );
        }
        const TOOLS = ["Freehand", "Line", "Rectangle", "Circle", "Stretch"];
        const box = (paths) => {
          const all = paths.flatMap((q) => q.pts),
            xs = all.map((q) => q[0]),
            ys = all.map((q) => q[1]);
          return [
            Math.min(...xs),
            Math.min(...ys),
            Math.max(...xs),
            Math.max(...ys),
          ];
        };
        function ShapeEditor({
          layer: l,
          size: [W, H],
          onUse,
          onSvg,
          onClose,
        }) {
          const [paths, setPaths] = useState(() => {
            if (l?.shape !== "custom" || !l.paths?.length) return [];
            const [a, b, c, d] = box(l.paths),
              mx = (a + c) / 2,
              my = (b + d) / 2,
              k = l.size / 0.25;
            return l.paths.map((q) => ({
              ...q,
              pts: q.pts.map(([x, y]) => [
                (l.x + (x - mx) * k) * W,
                (l.y + (y - my) * k) * H,
              ]),
            }));
          });
          const [tool, setTool] = useState("Freehand"),
            [keep, setKeep] = useState(false),
            [history, setHistory] = useState([]);
          const drag = useRef(null);
          const [fill, setFill] = useState(true);
          const makeSvg = () => {
            const good = paths.filter((q) => q.pts.length > 1),
              [a, b, c, d] = box(good),
              m = 16;
            onSvg(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a - m} ${b - m} ${c - a + 2 * m} ${d - b + 2 * m}">` +
                good
                  .map(
                    (q) =>
                      `<${q.closed ? "polygon" : "polyline"} points="${q.pts.join(" ")}" fill="${fill && q.closed ? "#fff" : "none"}" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
                  )
                  .join("") +
                "</svg>",
            );
          };
          const at = (e) => {
            const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(
              e.currentTarget.getScreenCTM().inverse(),
            );
            return [q.x, q.y];
          };
          const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 30;
          const b = paths.length ? box(paths) : null;
          const handles = b
            ? [0, 0.5, 1]
                .flatMap((hx) =>
                  [0, 0.5, 1].map((hy) => ({
                    hx,
                    hy,
                    p: [b[0] + (b[2] - b[0]) * hx, b[1] + (b[3] - b[1]) * hy],
                  })),
                )
                .filter((h) => h.hx !== 0.5 || h.hy !== 0.5)
            : [];
          const down = (e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const s = at(e);
            setHistory([...history, paths]);
            const handle =
              tool === "Stretch" ? handles.find((h) => near(h.p, s)) : null;
            const last = paths.at(-1);
            const chain =
              tool === "Line" &&
              last?.line &&
              !last.closed &&
              near(last.pts.at(-1), s);
            drag.current = {
              s: chain ? last.pts.at(-1) : s,
              base: paths,
              box: b,
              handle,
              chain,
            };
            if (tool === "Freehand")
              setPaths([...paths, { pts: [s], closed: false }]);
          };
          const move = (e) => {
            const d = drag.current;
            if (!d) return;
            let q = at(e);
            const [sx, sy] = d.s;
            if (tool === "Freehand")
              return setPaths((all) => {
                const cur = all.at(-1);
                return near(cur.pts.at(-1), q) &&
                  Math.hypot(
                    q[0] - cur.pts.at(-1)[0],
                    q[1] - cur.pts.at(-1)[1],
                  ) < 5
                  ? all
                  : [...all.slice(0, -1), { ...cur, pts: [...cur.pts, q] }];
              });
            if (tool === "Stretch") {
              if (!d.box) return;
              const [x0, y0, x1, y1] = d.box;
              let map = ([x, y]) => [x + q[0] - sx, y + q[1] - sy];
              if (d.handle) {
                const { hx, hy } = d.handle;
                const ax = hx === 0 ? x1 : x0,
                  ay = hy === 0 ? y1 : y0;
                const ex = hx === 0 ? x0 : x1,
                  ey = hy === 0 ? y0 : y1;
                let kx = hx === 0.5 || ex === ax ? 1 : (q[0] - ax) / (ex - ax);
                let ky = hy === 0.5 || ey === ay ? 1 : (q[1] - ay) / (ey - ay);
                if (keep) kx = ky = hx === 0.5 ? ky : kx;
                map = ([x, y]) => [ax + (x - ax) * kx, ay + (y - ay) * ky];
              }
              return setPaths(
                d.base.map((p) => ({ ...p, pts: p.pts.map(map) })),
              );
            }
            if (tool === "Line") {
              if (keep) {
                const ang =
                    (Math.round(
                      Math.atan2(q[1] - sy, q[0] - sx) / (Math.PI / 4),
                    ) *
                      Math.PI) /
                    4,
                  r = Math.hypot(q[0] - sx, q[1] - sy);
                q = [sx + r * Math.cos(ang), sy + r * Math.sin(ang)];
              }
              if (d.chain) {
                const prev = d.base.at(-1),
                  closes = prev.pts.length > 1 && near(q, prev.pts[0]);
                return setPaths([
                  ...d.base.slice(0, -1),
                  {
                    ...prev,
                    pts: closes ? prev.pts : [...prev.pts, q],
                    closed: closes,
                  },
                ]);
              }
              return setPaths([
                ...d.base,
                { pts: [d.s, q], closed: false, line: true },
              ]);
            }
            let w = q[0] - sx,
              h = q[1] - sy;
            if (keep) {
              const m = Math.max(Math.abs(w), Math.abs(h));
              w = m * Math.sign(w || 1);
              h = m * Math.sign(h || 1);
            }
            const pts =
              tool === "Rectangle"
                ? [
                    [sx, sy],
                    [sx + w, sy],
                    [sx + w, sy + h],
                    [sx, sy + h],
                  ]
                : Array.from({ length: 72 }, (_, i) => [
                    sx +
                      w / 2 +
                      (Math.abs(w) / 2) * Math.cos((i / 72) * Math.PI * 2),
                    sy +
                      h / 2 +
                      (Math.abs(h) / 2) * Math.sin((i / 72) * Math.PI * 2),
                  ]);
            setPaths([...d.base, { pts, closed: true }]);
          };
          const up = () => {
            if (tool === "Freehand" && drag.current)
              setPaths((all) => {
                const cur = all.at(-1);
                return cur.pts.length > 8 && near(cur.pts[0], cur.pts.at(-1))
                  ? [...all.slice(0, -1), { ...cur, closed: true }]
                  : all;
              });
            drag.current = null;
          };
          return React.createElement(
            "div",
            { className: "editor" },
            React.createElement(
              "div",
              { className: "row" },
              TOOLS.map((t) =>
                React.createElement(
                  "button",
                  {
                    key: t,
                    className: t === tool ? "active" : "",
                    onClick: () => setTool(t),
                  },
                  t,
                ),
              ),
            ),
            React.createElement(
              "label",
              null,
              React.createElement("input", {
                type: "checkbox",
                checked: keep,
                onChange: (e) => setKeep(e.target.checked),
              }),
              " Perfect shapes (square, circle, 45\u00B0 lines, even stretch)",
            ),
            React.createElement(
              "svg",
              {
                viewBox: `0 0 ${W} ${H}`,
                onPointerDown: down,
                onPointerMove: move,
                onPointerUp: up,
                onPointerCancel: up,
              },
              React.createElement("rect", {
                width: W,
                height: H,
                fill: "#0d1024",
              }),
              paths.map((q, i) => {
                const Tag = q.closed ? "polygon" : "polyline";
                return React.createElement(Tag, {
                  key: i,
                  points: q.pts.join(" "),
                  fill: "none",
                  stroke: "#19e3c2",
                  strokeWidth: "6",
                  strokeLinejoin: "round",
                });
              }),
              tool === "Stretch" &&
                handles.map((h, i) =>
                  React.createElement("circle", {
                    key: i,
                    cx: h.p[0],
                    cy: h.p[1],
                    r: "14",
                    fill: "#fff",
                  }),
                ),
            ),
            React.createElement(
              "div",
              { className: "row" },
              React.createElement(
                "button",
                {
                  disabled: !history.length,
                  onClick: () => {
                    setPaths(history.at(-1));
                    setHistory(history.slice(0, -1));
                  },
                },
                "Undo",
              ),
              React.createElement(
                "button",
                {
                  onClick: () => {
                    setHistory([...history, paths]);
                    setPaths([]);
                  },
                },
                "Clear",
              ),
              React.createElement("button", { onClick: onClose }, "Cancel"),
              React.createElement(
                "label",
                null,
                React.createElement("input", {
                  type: "checkbox",
                  checked: fill,
                  onChange: (e) => setFill(e.target.checked),
                }),
                " fill",
              ),
              React.createElement(
                "button",
                {
                  disabled: !paths.some((q) => q.pts.length > 1),
                  onClick: makeSvg,
                },
                "Make SVG",
              ),
              React.createElement(
                "button",
                {
                  className: "active",
                  disabled: !paths.some((q) => q.pts.length > 1),
                  onClick: () =>
                    onUse(
                      paths
                        .filter((q) => q.pts.length > 1)
                        .map((q) => ({
                          closed: q.closed,
                          line: q.line,
                          pts: q.pts.map(([x, y]) => [x / W, y / H]),
                        })),
                    ),
                },
                "Use shape",
              ),
            ),
          );
        }
bootPulsewave(document.getElementById("root"));
