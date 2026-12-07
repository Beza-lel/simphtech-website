"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { CaseStudy } from "@/lib/case-studies";

function clamp(x: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, x));
}
function smoothstep(x: number) {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
}

const MOCKUP_IMAGES: Record<string, string> = {
  "aristeia-properties": "/images/projects/aristeia-mockup.jpg",
  "urabus-renewable-energies": "/images/projects/urabus-mockup.jpg",
  "arcaza-group": "/images/projects/arcaza-mockup.jpg",
  "mykrogrid-solutions": "/images/projects/mykrogrid-mockup.jpg",
  "enived-air": "/images/projects/enived-air-mockup.webp",
  "bristeg-co": "/images/projects/bristeg-mockup.jpg",
  "illmi-childrens-foundation": "/images/projects/illmi-mockup.webp",
  "goldenmuv-leadership-academy": "/images/projects/goldenmuv-mockup.webp",
};

const BRAND_COLORS: Record<string, string> = {
  "aristeia-properties": "#2D6A4F",
  "urabus-renewable-energies": "#0F4C81",
  "arcaza-group": "#1B6B3A",
  "mykrogrid-solutions": "#1A5276",
  "enived-air": "#1A237E",
  "bristeg-co": "#4A148C",
  "illmi-childrens-foundation": "#D84315",
  "goldenmuv-leadership-academy": "#B8860B",
};

const FONT = "var(--font-work-sans), system-ui, sans-serif";

export function VHSShelf({ studies }: { studies: CaseStudy[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const routerRef = useRef<ReturnType<typeof useRouter>>(null);
  routerRef.current = useRouter();

  useEffect(() => {
    const el = containerRef.current!;
    if (!el) return;

    const N = studies.length;
    const PERSPECTIVE = 1600;
    const ACCENT = "#00e9e9";
    const MUTED = "#999";

    let W = 0, VH = 0, H = 0, cy = 0, U = 0, ws = 0, d = 0, gap = 0, mobile = false;
    const XS: number[] = [];

    function measure() {
      W = el.clientWidth;
      VH = el.clientHeight;
      mobile = W < 768;
      H = mobile ? Math.min(W * 0.6, VH * 0.35) : Math.min(VH * 0.5, W * 0.3);
      cy = VH * (mobile ? 0.36 : 0.33);
      U = H * (mobile ? 1.1 : 1.4);
      ws = H * 0.18;
      d = H * 0.62;
      gap = H * 0.04;

      XS.length = 0;
      XS.push(0);
      for (let u = 2; u <= U * 3; u += 2) {
        XS.push(XS[XS.length - 1] + 2 / (1 + Math.pow(u / U, 1.6)));
      }
    }

    function xsc(u: number): number {
      const au = Math.abs(u);
      const i = Math.min(Math.floor(au / 2), XS.length - 1);
      return Math.sign(u) * (XS[i] || 0);
    }

    function B(r: number): number {
      if (Math.abs(r) >= 1) return Math.sign(r) * 0.5;
      return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
    }

    function F(r: number): number {
      return r * (ws + gap) + (d - ws + 2 * gap) * B(r);
    }

    measure();

    // --- DOM ---

    // Floor glow
    const glow = document.createElement("div");
    Object.assign(glow.style, {
      position: "absolute", left: "50%", width: `${W * 0.5}px`, height: "80px",
      transform: "translateX(-50%)", pointerEvents: "none", zIndex: "5",
      bottom: `${VH * 0.22}px`,
      background: "radial-gradient(ellipse at center, rgba(0,233,233,0.045) 0%, transparent 70%)",
    });
    el.appendChild(glow);

    // Shelf
    const shelf = document.createElement("div");
    Object.assign(shelf.style, {
      position: "absolute", inset: "0",
      perspective: `${PERSPECTIVE}px`, perspectiveOrigin: `50% ${cy}px`, zIndex: "10",
    });
    el.appendChild(shelf);

    const stage = document.createElement("div");
    Object.assign(stage.style, {
      position: "absolute", left: "50%", top: `${cy}px`, width: "0", height: "0",
      transformStyle: "preserve-3d",
    });
    shelf.appendChild(stage);

    // --- Tapes (no copies — finite scroll) ---
    interface TapeDOM {
      el: HTMLDivElement;
      card: HTMLDivElement;
      spineOverlay: HTMLDivElement;
      coverContent: HTMLDivElement;
      shade: HTMLDivElement;
      idx: number;
    }
    const tapes: TapeDOM[] = [];

    for (let v = 0; v < N; v++) {
      const study = studies[v];
      const imgSrc = MOCKUP_IMAGES[study.slug] || study.coverImage;

      const tapeEl = document.createElement("div");
      Object.assign(tapeEl.style, {
        position: "absolute", left: "0", top: "0", width: "0", height: "0",
        transformStyle: "preserve-3d",
      });
      tapeEl.dataset.v = String(v);

      const card = document.createElement("div");
      Object.assign(card.style, {
        position: "absolute",
        top: `${-H / 2}px`, height: `${H}px`,
        borderRadius: "5px", overflow: "hidden", cursor: "pointer",
        backgroundImage: `url(${imgSrc})`,
        backgroundSize: "cover", backgroundPosition: "center",
        boxShadow: "0 20px 50px -15px rgba(0,0,0,0.5)",
        transition: "box-shadow 0.4s",
      });

      const brandColor = BRAND_COLORS[study.slug] || "#222";
      const spineOverlay = document.createElement("div");
      Object.assign(spineOverlay.style, {
        position: "absolute", inset: "-1px",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: brandColor,
        transition: "opacity 0.3s",
      });
      const spineLabel = document.createElement("span");
      Object.assign(spineLabel.style, {
        writingMode: "vertical-rl", textOrientation: "mixed",
        color: "#fff", fontFamily: FONT,
        fontSize: "10px", fontWeight: "600", letterSpacing: "0.1em",
        textTransform: "uppercase", whiteSpace: "nowrap", opacity: "0.85",
      });
      spineLabel.textContent = study.client;
      spineOverlay.appendChild(spineLabel);
      card.appendChild(spineOverlay);

      const coverContent = document.createElement("div");
      Object.assign(coverContent.style, {
        position: "absolute", inset: "-1px",
        background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 35%, transparent 100%)",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        padding: "16px", pointerEvents: "none", opacity: "0",
        transition: "opacity 0.3s",
      });
      const ccClient = document.createElement("span");
      Object.assign(ccClient.style, {
        fontFamily: FONT, fontSize: "9px", fontWeight: "600",
        letterSpacing: "0.14em", textTransform: "uppercase",
        color: ACCENT, marginBottom: "4px",
      });
      ccClient.textContent = study.client;
      coverContent.appendChild(ccClient);
      const ccTitle = document.createElement("span");
      Object.assign(ccTitle.style, {
        fontFamily: FONT, fontSize: "12px", fontWeight: "600",
        color: "#fff", lineHeight: "1.3",
      });
      ccTitle.textContent = study.headline.length > 50 ? study.headline.slice(0, 47) + "…" : study.headline;
      coverContent.appendChild(ccTitle);
      card.appendChild(coverContent);

      const shade = document.createElement("div");
      Object.assign(shade.style, {
        position: "absolute", inset: "-1px", background: "#000",
        pointerEvents: "none",
      });
      card.appendChild(shade);

      tapeEl.appendChild(card);
      stage.appendChild(tapeEl);
      tapes.push({ el: tapeEl, card, spineOverlay, coverContent, shade, idx: v });
    }

    // --- Caption ---
    const caption = document.createElement("div");
    Object.assign(caption.style, {
      position: "absolute", left: "50%", transform: "translateX(-50%)",
      textAlign: "center", zIndex: "15", width: "min(85vw, 580px)",
      transition: "opacity 0.3s ease",
    });
    el.appendChild(caption);

    const capClient = document.createElement("div");
    Object.assign(capClient.style, {
      fontFamily: FONT, fontSize: "10px", fontWeight: "600",
      letterSpacing: "0.14em", textTransform: "uppercase",
      color: ACCENT, marginBottom: "5px",
    });
    caption.appendChild(capClient);

    const capTitle = document.createElement("div");
    Object.assign(capTitle.style, {
      fontFamily: FONT,
      fontSize: "clamp(20px, 3vw, 36px)", fontWeight: "700",
      letterSpacing: "-0.02em", color: "#f1f1f1",
      marginBottom: "5px", lineHeight: "1.2",
    });
    caption.appendChild(capTitle);

    const capRule = document.createElement("div");
    Object.assign(capRule.style, {
      width: "20px", height: "1px", background: ACCENT,
      margin: "0 auto 5px", opacity: "0.5",
    });
    caption.appendChild(capRule);

    const capMeta = document.createElement("div");
    Object.assign(capMeta.style, {
      fontFamily: FONT, fontSize: "10px", fontWeight: "500",
      letterSpacing: "0.08em", textTransform: "uppercase",
      color: MUTED, marginBottom: "20px",
    });
    caption.appendChild(capMeta);

    const capCTA = document.createElement("a");
    Object.assign(capCTA.style, {
      fontFamily: FONT, fontSize: "11px", fontWeight: "600",
      letterSpacing: "0.08em", textTransform: "uppercase",
      color: "#fff", textDecoration: "none",
      border: "1px solid rgba(255,255,255,0.2)", padding: "8px 22px",
      borderRadius: "999px", display: "inline-block",
      transition: "all 0.3s", cursor: "pointer",
    });
    capCTA.textContent = "View case study →";
    capCTA.addEventListener("mouseenter", () => { capCTA.style.borderColor = ACCENT; capCTA.style.color = ACCENT; });
    capCTA.addEventListener("mouseleave", () => { capCTA.style.borderColor = "rgba(255,255,255,0.2)"; capCTA.style.color = "#fff"; });
    caption.appendChild(capCTA);

    function setCaption(study: CaseStudy) {
      capClient.textContent = study.client;
      capTitle.textContent = study.headline;
      capMeta.textContent = `${study.year} — ${study.industry}`;
      capCTA.setAttribute("href", `/work/${study.slug}`);
    }

    // --- Arrows (store refs for enabling/disabling) ---
    let arrowL: HTMLButtonElement;
    let arrowR: HTMLButtonElement;

    function makeArrow(dir: -1 | 1) {
      const btn = document.createElement("button");
      Object.assign(btn.style, {
        position: "absolute", top: `${cy}px`, width: "40px", height: "40px",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", zIndex: "15", background: "none",
        border: "1px solid rgba(0,233,233,0.2)", borderRadius: "50%",
        color: ACCENT, transition: "all 0.3s", transform: "translateY(-50%)",
      });
      if (dir === -1) btn.style.left = mobile ? "10px" : "max(16px, calc(50% - 360px))";
      else btn.style.right = mobile ? "10px" : "max(16px, calc(50% - 360px))";

      btn.innerHTML = dir === -1
        ? `<svg width="16" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1L1 6l5 5M1 6h22"/></svg>`
        : `<svg width="16" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 1l5 5-5 5M23 6H1"/></svg>`;

      btn.addEventListener("mouseenter", () => {
        if (!btn.disabled) { btn.style.borderColor = ACCENT; btn.style.background = "rgba(0,233,233,0.06)"; }
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.borderColor = btn.disabled ? "rgba(0,233,233,0.08)" : "rgba(0,233,233,0.2)";
        btn.style.background = "none";
      });
      btn.addEventListener("click", () => {
        if (!btn.disabled) { resetIdle(); T = clamp(Math.round(T) + dir, 0, N - 1); }
      });
      el.appendChild(btn);
      return btn;
    }
    arrowL = makeArrow(-1);
    arrowR = makeArrow(1);

    function updateArrows() {
      const roundT = Math.round(T);
      const atStart = roundT <= 0;
      const atEnd = roundT >= N - 1;

      arrowL.disabled = atStart;
      arrowL.style.opacity = atStart ? "0.25" : "1";
      arrowL.style.cursor = atStart ? "default" : "pointer";
      arrowL.style.borderColor = atStart ? "rgba(0,233,233,0.08)" : "rgba(0,233,233,0.2)";

      arrowR.disabled = atEnd;
      arrowR.style.opacity = atEnd ? "0.25" : "1";
      arrowR.style.cursor = atEnd ? "default" : "pointer";
      arrowR.style.borderColor = atEnd ? "rgba(0,233,233,0.08)" : "rgba(0,233,233,0.2)";
    }

    // --- Dots ---
    const dotsEl = document.createElement("div");
    Object.assign(dotsEl.style, {
      display: "flex", gap: "8px", justifyContent: "center",
      marginTop: "16px",
    });
    for (let i = 0; i < N; i++) {
      const dot = document.createElement("button");
      Object.assign(dot.style, {
        width: "7px", height: "7px", borderRadius: "50%",
        border: "1px solid rgba(0,233,233,0.3)", background: "transparent",
        cursor: "pointer", padding: "0", transition: "all 0.3s",
      });
      dot.addEventListener("click", () => { resetIdle(); T = i; });
      dotsEl.appendChild(dot);
    }
    caption.appendChild(dotsEl);

    function updateDots(a: number) {
      for (let i = 0; i < dotsEl.children.length; i++) {
        const d = dotsEl.children[i] as HTMLElement;
        const on = i === a;
        d.style.background = on ? ACCENT : "transparent";
        d.style.borderColor = on ? ACCENT : "rgba(0,233,233,0.3)";
        d.style.transform = on ? "scale(1.4)" : "scale(1)";
      }
    }

    // --- Counter & label ---
    const counter = document.createElement("div");
    Object.assign(counter.style, {
      position: "absolute", zIndex: "15", opacity: "0.5",
      fontFamily: FONT, fontSize: "11px", fontWeight: "500",
      letterSpacing: "0.1em", color: MUTED,
      top: mobile ? "80px" : "30px", right: mobile ? "16px" : "30px",
    });
    el.appendChild(counter);

    const labelEl = document.createElement("div");
    Object.assign(labelEl.style, {
      position: "absolute", zIndex: "15", opacity: "0.4",
      fontFamily: FONT, fontSize: "11px", fontWeight: "600",
      letterSpacing: "0.18em", textTransform: "uppercase", color: ACCENT,
      top: mobile ? "80px" : "30px", left: mobile ? "16px" : "30px",
    });
    labelEl.textContent = "Selected Work";
    el.appendChild(labelEl);

    // --- Animation state ---
    let s = 0;
    let T = 0;
    let activeIdx = 0;
    let running = true;
    let lastTime = performance.now();
    let dragging = false, dragStartX = 0, dragT0 = 0, dragMoved = false;
    let clickTarget: EventTarget | null = null;
    let wheelTimer = 0;

    // --- Auto-advance (timers started after observer) ---
    const AUTO_INTERVAL = 4000;
    const IDLE_DELAY = 5000;
    let autoTimer = 0;
    let idleTimer = 0;
    let autoActive = true;

    function resetIdle() {
      autoActive = false;
      clearTimeout(autoTimer);
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => { autoActive = true; startAuto(); }, IDLE_DELAY);
    }

    function startAuto() {
      clearTimeout(autoTimer);
      if (!autoActive || !shelfInView) return;
      autoTimer = window.setTimeout(() => {
        if (!autoActive || !shelfInView || dragging) { return; }
        const next = Math.round(T) + 1;
        T = next >= N ? 0 : next;
        updateArrows();
        startAuto();
      }, AUTO_INTERVAL);
    }

    setCaption(studies[0]);
    updateDots(0);
    updateArrows();
    counter.textContent = `01 / ${String(N).padStart(2, "0")}`;

    function positionCaption() {
      caption.style.top = `${cy + H / 2 + (mobile ? 20 : 28)}px`;
    }
    positionCaption();

    // --- Render ---
    function render(now: number) {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      s += (T - s) * (1 - Math.exp(-5.5 * dt));
      if (Math.abs(T - s) < 0.0005) s = T;

      const newActive = clamp(Math.round(s), 0, N - 1);
      if (newActive !== activeIdx) {
        activeIdx = newActive;
        setCaption(studies[activeIdx]);
        updateDots(activeIdx);
        updateArrows();
        counter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
        caption.style.opacity = "0";
        setTimeout(() => { caption.style.opacity = "1"; }, 60);
      }

      for (let v = 0; v < N; v++) {
        const tape = tapes[v];
        const r = v - s;

        if (Math.abs(r) > N) {
          tape.el.style.display = "none";
          continue;
        }
        tape.el.style.display = "";

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const u = F(r);
        const sc = 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
        const k = 1 / sc;

        const z = PERSPECTIVE * (1 - k) + o * H * 0.08;
        const x = xsc(u) * k;
        const y = (H * 0.5 * (1 - sc) * 0.4 + o * H * 0.01) * k;
        const rotY = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 28 * (1 - o);

        tape.el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg)`;
        tape.el.style.zIndex = String(Math.round(1000 + z));

        const cardW = ws + (d - ws) * o;
        tape.card.style.left = `${-cardW / 2}px`;
        tape.card.style.width = `${cardW}px`;

        tape.spineOverlay.style.opacity = String(1 - o);
        tape.coverContent.style.opacity = String(o);

        if (o > 0.5) {
          tape.card.style.boxShadow = "0 30px 60px -15px rgba(0,233,233,0.1), 0 20px 50px -15px rgba(0,0,0,0.6)";
        } else {
          tape.card.style.boxShadow = "0 20px 50px -15px rgba(0,0,0,0.5)";
        }

        const shadeOp = clamp((1 - sc) * 0.8, 0, 0.65);
        tape.shade.style.opacity = String(shadeOp);
      }

      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    // --- Events ---

    // Track if the shelf section is in full view
    let shelfInView = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        shelfInView = entry.intersectionRatio > 0.9;
        if (shelfInView && autoActive) startAuto();
        else if (!shelfInView) clearTimeout(autoTimer);
      },
      { threshold: [0, 0.5, 0.9, 1] },
    );
    observer.observe(el);
    startAuto();

    function onWheel(e: WheelEvent) {
      if (!shelfInView) return;
      resetIdle();

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const roundT = Math.round(T);
      const atStart = roundT <= 0 && Math.abs(s) < 0.1;
      const atEnd = roundT >= N - 1 && Math.abs(s - (N - 1)) < 0.1;

      if ((atStart && delta < 0) || (atEnd && delta > 0)) {
        return;
      }

      e.preventDefault();
      T = clamp(T + delta * 0.003, 0, N - 1);
      clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => { T = clamp(Math.round(T), 0, N - 1); updateArrows(); }, 150);
    }

    function onPointerDown(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("button, a")) return;
      resetIdle();
      dragging = true;
      dragStartX = e.clientX;
      dragT0 = T;
      dragMoved = false;
      clickTarget = e.target;
    }

    function onPointerMove(e: PointerEvent) {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 15) dragMoved = true;
      T = clamp(dragT0 - dx / (ws + gap), 0, N - 1);
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      T = clamp(Math.round(T), 0, N - 1);
      updateArrows();
    }

    function onClick() {
      if (dragMoved) { dragMoved = false; return; }
      const target = clickTarget as HTMLElement | null;
      if (!target) return;
      const tapeEl = target.closest("[data-v]") as HTMLElement | null;
      if (!tapeEl) return;
      const v = Number(tapeEl.dataset.v);
      const r = v - Math.round(s);
      if (Math.abs(r) < 0.5) {
        const href = `/work/${studies[v].slug}`;
        if (routerRef.current) routerRef.current.push(href);
        else window.location.href = href;
      } else {
        T = clamp(v, 0, N - 1);
      }
    }

    function onKey(e: KeyboardEvent) {
      if (!shelfInView) return;
      resetIdle();
      if (e.key === "ArrowLeft") { e.preventDefault(); T = clamp(Math.round(T) - 1, 0, N - 1); updateArrows(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); T = clamp(Math.round(T) + 1, 0, N - 1); updateArrows(); }
      else if (e.key === "Enter") { routerRef.current?.push(`/work/${studies[activeIdx].slug}`); }
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);


    function onResize() {
      measure();
      shelf.style.perspectiveOrigin = `50% ${cy}px`;
      stage.style.top = `${cy}px`;
      glow.style.bottom = `${VH * 0.22}px`;
      glow.style.width = `${W * 0.5}px`;
      positionCaption();
      for (let v = 0; v < N; v++) {
        tapes[v].card.style.top = `${-H / 2}px`;
        tapes[v].card.style.height = `${H}px`;
      }
    }
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      clearTimeout(autoTimer);
      clearTimeout(idleTimer);
      observer.disconnect();
      el.innerHTML = "";
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [studies]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: "100svh", marginBottom: "80px", background: "var(--bg, #111)", touchAction: "pan-y" }}
    />
  );
}
