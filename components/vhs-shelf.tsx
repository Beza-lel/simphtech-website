"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/lib/case-studies";

function clamp(x: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, x));
}
function smoothstep(value: number) {
  const x = clamp(value, 0, 1);
  return x * x * (3 - 2 * x);
}

const BRAND_COLORS: Record<string, string> = {
  "arcaza-group": "#1B6B3A",
  "aristeia-properties": "#2D6A4F",
  "bristeg-co": "#4A148C",
  "enived-air": "#1A237E",
  "goldenmuv-leadership-academy": "#B8860B",
  "illmi-childrens-foundation": "#D84315",
  "mykrogrid-solutions": "#1A5276",
  "urabus-renewable-energies": "#0F4C81",
};

const FONT = "var(--font-work-sans), system-ui, sans-serif";

export function VhsShelf({ studies }: { studies: CaseStudy[] }) {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    const container = containerRef.current;
    if (container === null) {
      return;
    }
    // A non-null alias so the closures below keep the narrowed type.
    const el: HTMLElement = container;
    // Visitors who ask for reduced motion get no auto-advance.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const N = studies.length;
    const PERSPECTIVE = 1600;
    const ACCENT = "#00e9e9";
    const MUTED = "#999";

    let W = 0,
      VH = 0,
      H = 0,
      cy = 0,
      U = 0,
      ws = 0,
      d = 0,
      gap = 0,
      mobile = false;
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
        XS.push((XS.at(-1) ?? 0) + 2 / (1 + (u / U) ** 1.6));
      }
    }

    function xsc(u: number): number {
      const au = Math.abs(u);
      const i = Math.min(Math.floor(au / 2), XS.length - 1);
      return Math.sign(u) * (XS[i] || 0);
    }

    function bend(r: number): number {
      if (Math.abs(r) >= 1) {
        return Math.sign(r) * 0.5;
      }
      return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
    }

    function offset(r: number): number {
      return r * (ws + gap) + (d - ws + 2 * gap) * bend(r);
    }

    measure();

    // --- DOM ---

    // Floor glow
    const glow = document.createElement("div");
    Object.assign(glow.style, {
      background:
        "radial-gradient(ellipse at center, rgba(0,233,233,0.045) 0%, transparent 70%)",
      bottom: `${VH * 0.22}px`,
      height: "80px",
      left: "50%",
      pointerEvents: "none",
      position: "absolute",
      transform: "translateX(-50%)",
      width: `${W * 0.5}px`,
      zIndex: "5",
    });
    el.appendChild(glow);

    // Shelf
    const shelf = document.createElement("div");
    Object.assign(shelf.style, {
      inset: "0",
      perspective: `${PERSPECTIVE}px`,
      perspectiveOrigin: `50% ${cy}px`,
      position: "absolute",
      zIndex: "10",
    });
    el.appendChild(shelf);

    const stage = document.createElement("div");
    Object.assign(stage.style, {
      height: "0",
      left: "50%",
      position: "absolute",
      top: `${cy}px`,
      transformStyle: "preserve-3d",
      width: "0",
    });
    shelf.appendChild(stage);

    // --- Tapes (no copies — finite scroll) ---
    interface TapeDOM {
      card: HTMLDivElement;
      coverContent: HTMLDivElement;
      el: HTMLDivElement;
      idx: number;
      shade: HTMLDivElement;
      spineOverlay: HTMLDivElement;
    }
    const tapes: TapeDOM[] = [];

    for (const [v, study] of studies.entries()) {
      const imgSrc = study.coverImage;

      const tapeEl = document.createElement("div");
      Object.assign(tapeEl.style, {
        height: "0",
        left: "0",
        position: "absolute",
        top: "0",
        transformStyle: "preserve-3d",
        width: "0",
      });
      tapeEl.dataset.v = String(v);
      tapeEl.setAttribute("aria-hidden", "true");

      const card = document.createElement("div");
      Object.assign(card.style, {
        backgroundImage: `url(${imgSrc})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        borderRadius: "5px",
        boxShadow: "0 20px 50px -15px rgba(0,0,0,0.5)",
        cursor: "pointer",
        height: `${H}px`,
        overflow: "hidden",
        position: "absolute",
        top: `${-H / 2}px`,
        transition: "box-shadow 0.4s",
      });

      const brandColor = BRAND_COLORS[study.slug] || "#222";
      const spineOverlay = document.createElement("div");
      Object.assign(spineOverlay.style, {
        alignItems: "center",
        background: brandColor,
        display: "flex",
        inset: "-1px",
        justifyContent: "center",
        position: "absolute",
        transition: "opacity 0.3s",
      });
      const spineLabel = document.createElement("span");
      Object.assign(spineLabel.style, {
        color: "#fff",
        fontFamily: FONT,
        fontSize: "10px",
        fontWeight: "600",
        letterSpacing: "0.1em",
        opacity: "0.85",
        textOrientation: "mixed",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        writingMode: "vertical-rl",
      });
      spineLabel.textContent = study.client;
      spineOverlay.appendChild(spineLabel);
      card.appendChild(spineOverlay);

      const coverContent = document.createElement("div");
      Object.assign(coverContent.style, {
        background:
          "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 35%, transparent 100%)",
        display: "flex",
        flexDirection: "column",
        inset: "-1px",
        justifyContent: "flex-end",
        opacity: "0",
        padding: "16px",
        pointerEvents: "none",
        position: "absolute",
        transition: "opacity 0.3s",
      });
      const ccClient = document.createElement("span");
      Object.assign(ccClient.style, {
        color: ACCENT,
        fontFamily: FONT,
        fontSize: "9px",
        fontWeight: "600",
        letterSpacing: "0.14em",
        marginBottom: "4px",
        textTransform: "uppercase",
      });
      ccClient.textContent = study.client;
      coverContent.appendChild(ccClient);
      const ccTitle = document.createElement("span");
      Object.assign(ccTitle.style, {
        color: "#fff",
        fontFamily: FONT,
        fontSize: "12px",
        fontWeight: "600",
        lineHeight: "1.3",
      });
      ccTitle.textContent =
        study.headline.length > 50
          ? `${study.headline.slice(0, 47)}…`
          : study.headline;
      coverContent.appendChild(ccTitle);
      card.appendChild(coverContent);

      const shade = document.createElement("div");
      Object.assign(shade.style, {
        background: "#000",
        inset: "-1px",
        pointerEvents: "none",
        position: "absolute",
      });
      card.appendChild(shade);

      tapeEl.appendChild(card);
      stage.appendChild(tapeEl);
      tapes.push({
        card,
        coverContent,
        el: tapeEl,
        idx: v,
        shade,
        spineOverlay,
      });
    }

    // --- Caption ---
    const caption = document.createElement("div");
    Object.assign(caption.style, {
      left: "50%",
      position: "absolute",
      textAlign: "center",
      transform: "translateX(-50%)",
      transition: "opacity 0.3s ease",
      width: "min(85vw, 580px)",
      zIndex: "15",
    });
    el.appendChild(caption);

    const capClient = document.createElement("div");
    Object.assign(capClient.style, {
      color: ACCENT,
      fontFamily: FONT,
      fontSize: "10px",
      fontWeight: "600",
      letterSpacing: "0.14em",
      marginBottom: "5px",
      textTransform: "uppercase",
    });
    caption.appendChild(capClient);

    const capTitle = document.createElement("div");
    Object.assign(capTitle.style, {
      color: "#f1f1f1",
      fontFamily: FONT,
      fontSize: "clamp(20px, 3vw, 36px)",
      fontWeight: "700",
      letterSpacing: "-0.02em",
      lineHeight: "1.2",
      marginBottom: "5px",
    });
    caption.appendChild(capTitle);

    const capRule = document.createElement("div");
    Object.assign(capRule.style, {
      background: ACCENT,
      height: "1px",
      margin: "0 auto 5px",
      opacity: "0.5",
      width: "20px",
    });
    caption.appendChild(capRule);

    const capMeta = document.createElement("div");
    Object.assign(capMeta.style, {
      color: MUTED,
      fontFamily: FONT,
      fontSize: "10px",
      fontWeight: "500",
      letterSpacing: "0.08em",
      marginBottom: "20px",
      textTransform: "uppercase",
    });
    caption.appendChild(capMeta);

    const capCTA = document.createElement("a");
    Object.assign(capCTA.style, {
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: "999px",
      color: "#fff",
      cursor: "pointer",
      display: "inline-block",
      fontFamily: FONT,
      fontSize: "11px",
      fontWeight: "600",
      letterSpacing: "0.08em",
      padding: "8px 22px",
      textDecoration: "none",
      textTransform: "uppercase",
      transition: "all 0.3s",
    });
    capCTA.textContent = "View case study →";
    capCTA.addEventListener("mouseenter", () => {
      capCTA.style.borderColor = ACCENT;
      capCTA.style.color = ACCENT;
    });
    capCTA.addEventListener("mouseleave", () => {
      capCTA.style.borderColor = "rgba(255,255,255,0.2)";
      capCTA.style.color = "#fff";
    });
    caption.appendChild(capCTA);

    function setCaption(index: number) {
      const study = studies[index];
      if (!study) {
        return;
      }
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
      btn.type = "button";
      btn.setAttribute(
        "aria-label",
        dir === -1 ? "Previous project" : "Next project"
      );
      Object.assign(btn.style, {
        alignItems: "center",
        background: "none",
        border: "1px solid rgba(0,233,233,0.2)",
        borderRadius: "50%",
        color: ACCENT,
        cursor: "pointer",
        display: "flex",
        height: "40px",
        justifyContent: "center",
        position: "absolute",
        top: `${cy}px`,
        transform: "translateY(-50%)",
        transition: "all 0.3s",
        width: "40px",
        zIndex: "15",
      });
      if (dir === -1) {
        btn.style.left = mobile ? "10px" : "max(16px, calc(50% - 360px))";
      } else {
        btn.style.right = mobile ? "10px" : "max(16px, calc(50% - 360px))";
      }

      btn.innerHTML =
        dir === -1
          ? `<svg aria-hidden="true" width="16" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1L1 6l5 5M1 6h22"/></svg>`
          : `<svg aria-hidden="true" width="16" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 1l5 5-5 5M23 6H1"/></svg>`;

      btn.addEventListener("mouseenter", () => {
        if (!btn.disabled) {
          btn.style.borderColor = ACCENT;
          btn.style.background = "rgba(0,233,233,0.06)";
        }
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.borderColor = btn.disabled
          ? "rgba(0,233,233,0.08)"
          : "rgba(0,233,233,0.2)";
        btn.style.background = "none";
      });
      btn.addEventListener("click", () => {
        if (!btn.disabled) {
          resetIdle();
          T = clamp(Math.round(T) + dir, 0, N - 1);
        }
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
      arrowL.style.borderColor = atStart
        ? "rgba(0,233,233,0.08)"
        : "rgba(0,233,233,0.2)";

      arrowR.disabled = atEnd;
      arrowR.style.opacity = atEnd ? "0.25" : "1";
      arrowR.style.cursor = atEnd ? "default" : "pointer";
      arrowR.style.borderColor = atEnd
        ? "rgba(0,233,233,0.08)"
        : "rgba(0,233,233,0.2)";
    }

    // --- Dots ---
    const dotsEl = document.createElement("div");
    Object.assign(dotsEl.style, {
      display: "flex",
      gap: "8px",
      justifyContent: "center",
      marginTop: "16px",
    });
    for (let i = 0; i < N; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show ${studies[i]?.client ?? "project"}`);
      Object.assign(dot.style, {
        background: "transparent",
        border: "1px solid rgba(0,233,233,0.3)",
        borderRadius: "50%",
        cursor: "pointer",
        height: "7px",
        padding: "0",
        transition: "all 0.3s",
        width: "7px",
      });
      dot.addEventListener("click", () => {
        resetIdle();
        T = i;
      });
      dotsEl.appendChild(dot);
    }
    caption.appendChild(dotsEl);

    function updateDots(a: number) {
      for (let i = 0; i < dotsEl.children.length; i += 1) {
        const dot = dotsEl.children[i] as HTMLElement;
        const on = i === a;
        dot.style.background = on ? ACCENT : "transparent";
        dot.style.borderColor = on ? ACCENT : "rgba(0,233,233,0.3)";
        dot.style.transform = on ? "scale(1.4)" : "scale(1)";
        dot.setAttribute("aria-current", on ? "true" : "false");
      }
    }

    // --- Counter & label ---
    const counter = document.createElement("div");
    Object.assign(counter.style, {
      color: MUTED,
      fontFamily: FONT,
      fontSize: "11px",
      fontWeight: "500",
      letterSpacing: "0.1em",
      opacity: "0.5",
      position: "absolute",
      right: mobile ? "16px" : "30px",
      top: mobile ? "80px" : "30px",
      zIndex: "15",
    });
    el.appendChild(counter);

    const labelEl = document.createElement("div");
    Object.assign(labelEl.style, {
      color: ACCENT,
      fontFamily: FONT,
      fontSize: "11px",
      fontWeight: "600",
      left: mobile ? "16px" : "30px",
      letterSpacing: "0.18em",
      opacity: "0.4",
      position: "absolute",
      textTransform: "uppercase",
      top: mobile ? "80px" : "30px",
      zIndex: "15",
    });
    labelEl.textContent = "Selected Work";
    el.appendChild(labelEl);

    // --- Animation state ---
    let s = 0;
    let T = 0;
    let activeIdx = 0;
    let running = true;
    let lastTime = performance.now();
    let dragging = false,
      dragStartX = 0,
      dragT0 = 0,
      dragMoved = false;
    let clickTarget: EventTarget | null = null;
    let wheelTimer = 0;

    // --- Auto-advance (timers started after observer) ---
    const AUTO_INTERVAL = 4000;
    const IDLE_DELAY = 5000;
    let autoTimer = 0;
    let idleTimer = 0;
    let autoActive = !reduceMotion;

    function resetIdle() {
      autoActive = false;
      clearTimeout(autoTimer);
      clearTimeout(idleTimer);
      if (reduceMotion) {
        return;
      }
      idleTimer = window.setTimeout(() => {
        autoActive = true;
        startAuto();
      }, IDLE_DELAY);
    }

    function startAuto() {
      clearTimeout(autoTimer);
      if (!(autoActive && shelfInView)) {
        return;
      }
      autoTimer = window.setTimeout(() => {
        if (!(autoActive && shelfInView) || dragging) {
          return;
        }
        const next = Math.round(T) + 1;
        T = next >= N ? 0 : next;
        updateArrows();
        startAuto();
      }, AUTO_INTERVAL);
    }

    setCaption(0);
    updateDots(0);
    updateArrows();
    counter.textContent = `01 / ${String(N).padStart(2, "0")}`;

    function positionCaption() {
      caption.style.top = `${cy + H / 2 + (mobile ? 20 : 28)}px`;
    }
    positionCaption();

    // --- Render ---
    // biome-ignore lint/complexity/noExcessiveCognitiveComplexity: one per-frame loop; splitting it would add allocations every frame.
    function render(now: number) {
      if (!running) {
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      s += (T - s) * (1 - Math.exp(-5.5 * dt));
      if (Math.abs(T - s) < 0.0005) {
        s = T;
      }

      const newActive = clamp(Math.round(s), 0, N - 1);
      if (newActive !== activeIdx) {
        activeIdx = newActive;
        setCaption(activeIdx);
        updateDots(activeIdx);
        updateArrows();
        counter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
        caption.style.opacity = "0";
        setTimeout(() => {
          caption.style.opacity = "1";
        }, 60);
      }

      for (const tape of tapes) {
        const r = tape.idx - s;

        if (Math.abs(r) > N) {
          tape.el.style.display = "none";
          continue;
        }
        tape.el.style.display = "";

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const u = offset(r);
        const sc = 1 / (1 + (Math.abs(u) / U) ** 1.6);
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
          tape.card.style.boxShadow =
            "0 30px 60px -15px rgba(0,233,233,0.1), 0 20px 50px -15px rgba(0,0,0,0.6)";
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
        shelfInView = (entry?.intersectionRatio ?? 0) > 0.9;
        if (shelfInView && autoActive) {
          startAuto();
        } else if (!shelfInView) {
          clearTimeout(autoTimer);
        }
      },
      { threshold: [0, 0.5, 0.9, 1] }
    );
    observer.observe(el);
    startAuto();

    function onWheel(e: WheelEvent) {
      if (!shelfInView) {
        return;
      }
      resetIdle();

      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const roundT = Math.round(T);
      const atStart = roundT <= 0 && Math.abs(s) < 0.1;
      const atEnd = roundT >= N - 1 && Math.abs(s - (N - 1)) < 0.1;

      if ((atStart && delta < 0) || (atEnd && delta > 0)) {
        return;
      }

      e.preventDefault();
      T = clamp(T + delta * 0.003, 0, N - 1);
      clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        T = clamp(Math.round(T), 0, N - 1);
        updateArrows();
      }, 150);
    }

    function onPointerDown(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("button, a")) {
        return;
      }
      resetIdle();
      dragging = true;
      dragStartX = e.clientX;
      dragT0 = T;
      dragMoved = false;
      clickTarget = e.target;
    }

    function onPointerMove(e: PointerEvent) {
      if (!dragging) {
        return;
      }
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 15) {
        dragMoved = true;
      }
      T = clamp(dragT0 - dx / (ws + gap), 0, N - 1);
    }

    function onPointerUp() {
      if (!dragging) {
        return;
      }
      dragging = false;
      T = clamp(Math.round(T), 0, N - 1);
      updateArrows();
    }

    function onClick() {
      if (dragMoved) {
        dragMoved = false;
        return;
      }
      const target = clickTarget as HTMLElement | null;
      if (!target) {
        return;
      }
      const tapeEl = target.closest("[data-v]") as HTMLElement | null;
      if (!tapeEl) {
        return;
      }
      const v = Number(tapeEl.dataset.v);
      const r = v - Math.round(s);
      if (Math.abs(r) < 0.5) {
        const picked = studies[v];
        if (picked) {
          router.push(`/work/${picked.slug}`);
        }
      } else {
        T = clamp(v, 0, N - 1);
      }
    }

    function onKey(e: KeyboardEvent) {
      // Only when the shelf itself has focus, so arrows and Enter keep their
      // normal meaning everywhere else on the page.
      if (e.target !== el) {
        return;
      }
      resetIdle();
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        T = clamp(Math.round(T) - 1, 0, N - 1);
        updateArrows();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        T = clamp(Math.round(T) + 1, 0, N - 1);
        updateArrows();
      } else if (e.key === "Enter") {
        const target = studies[activeIdx];
        if (target) {
          router.push(`/work/${target.slug}`);
        }
      }
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKey);

    function onResize() {
      measure();
      shelf.style.perspectiveOrigin = `50% ${cy}px`;
      stage.style.top = `${cy}px`;
      glow.style.bottom = `${VH * 0.22}px`;
      glow.style.width = `${W * 0.5}px`;
      positionCaption();
      for (const tape of tapes) {
        tape.card.style.top = `${-H / 2}px`;
        tape.card.style.height = `${H}px`;
      }
    }
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      clearTimeout(autoTimer);
      clearTimeout(idleTimer);
      observer.disconnect();
      el.replaceChildren();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("click", onClick);
      el.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [studies, router]);

  return (
    <div>
      <h1 className="sr-only" id="selected-work-heading">
        Our work
      </h1>
      {/* The shelf is drawn in JavaScript; this list gives search engines,
          screen readers and no-JS visitors a plain link to every case study. */}
      <ul className="sr-only">
        {studies.map((study) => (
          <li key={study.slug}>
            <a href={`/work/${study.slug}`}>
              {study.client}: {study.headline}
            </a>
          </li>
        ))}
      </ul>
      <section
        aria-label="Selected work. Use the left and right arrow keys to browse, Enter to open."
        aria-roledescription="carousel"
        className="relative w-full select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px]"
        ref={containerRef}
        style={{
          background: "var(--bg, #111)",
          height: "100svh",
          marginBottom: "80px",
          touchAction: "pan-y",
        }}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the carousel takes arrow keys, so it must be focusable.
        tabIndex={0}
      />
    </div>
  );
}
