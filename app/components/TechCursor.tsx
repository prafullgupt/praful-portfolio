"use client";

import React, { useEffect, useRef, useState } from "react";

interface CodeToken {
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  color: string;
  alpha: number;
  size: number;
}

interface ClickWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const SYNTAX_TOKENS = [
  "</>",
  "{ }",
  "01",
  "=>",
  "TS",
  "RN",
  "const",
  "fn()",
  "git",
  "&&",
  "AI",
  "async",
  "import",
  "[]",
];

const SYNTAX_COLORS = [
  "#38bdf8", // Sky / Cyan
  "#818cf8", // Indigo
  "#34d399", // Emerald / Terminal Green
  "#a78bfa", // Purple / Violet
  "#fbbf24", // Amber / JavaScript Yellow
  "#60a5fa", // Electric Blue
];

export default function TechCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hudText, setHudText] = useState("<Senior.Dev />");
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const orbPos = useRef({ x: -100, y: -100 });
  const lastSpawnPos = useRef({ x: -100, y: -100 });
  const tokenIndexRef = useRef(0);
  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const hudTextRef = useRef("<Senior.Dev />");

  const tokensRef = useRef<CodeToken[]>([]);
  const wavesRef = useRef<ClickWave[]>([]);
  const rafRef = useRef<number>(0);

  // 1. Detect Touch Screen / Mobile Device
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia("(pointer: coarse)").matches
      );
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  // 2. Setup Canvas Size
  useEffect(() => {
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, [isTouchDevice]);

  // 3. Mouse Event Listeners & Interactive HUD State
  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
        orbPos.current = { x: e.clientX, y: e.clientY };
      }

      // Spawn Code Syntax Token when mouse travels distance
      const dx = e.clientX - lastSpawnPos.current.x;
      const dy = e.clientY - lastSpawnPos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 22 && tokensRef.current.length < 18) {
        lastSpawnPos.current = { x: e.clientX, y: e.clientY };

        const token =
          SYNTAX_TOKENS[tokenIndexRef.current % SYNTAX_TOKENS.length];
        tokenIndexRef.current++;

        const color =
          SYNTAX_COLORS[Math.floor(Math.random() * SYNTAX_COLORS.length)];
        const spreadAngle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.7 + 0.3;

        tokensRef.current.push({
          x: e.clientX + (Math.random() * 12 - 6),
          y: e.clientY + (Math.random() * 12 - 6),
          vx: Math.cos(spreadAngle) * speed * 0.5,
          vy: Math.sin(spreadAngle) * speed * 0.5 - 0.45, // Floats upward
          text: token,
          color,
          alpha: 0.9,
          size: Math.random() * 2 + 10, // 10-12px font
        });
      }

      // Context-aware developer HUD based on hovered elements (only update React state on actual transitions)
      const target = e.target as HTMLElement | null;
      if (target) {
        let nextHud = "<Senior.Dev />";
        let nextHovered = false;
        if (target.closest("[data-project]") || target.closest(".project-card")) {
          nextHud = "repo.inspect()";
          nextHovered = true;
        } else if (target.closest("a")) {
          const href = target.closest("a")?.getAttribute("href") || "";
          if (href.includes("play.google.com") || href.includes("creditmitra")) {
            nextHud = "<CreditMitra />";
          } else if (href.includes("github.com")) {
            nextHud = "git.clone()";
          } else if (href.includes("linkedin")) {
            nextHud = "profile.connect()";
          } else {
            nextHud = "navigate.to()";
          }
          nextHovered = true;
        } else if (target.closest("button")) {
          nextHud = "exec.run()";
          nextHovered = true;
        } else if (target.closest("input") || target.closest("textarea")) {
          nextHud = "stdin.write()";
          nextHovered = true;
        } else if (target.closest("#skills") || target.closest("[data-skill]")) {
          nextHud = "stack.load()";
          nextHovered = true;
        } else if (target.closest("#experience")) {
          nextHud = "role.seniorSE()";
          nextHovered = true;
        }

        if (nextHud !== hudTextRef.current) {
          hudTextRef.current = nextHud;
          setHudText(nextHud);
        }
        if (nextHovered !== isHoveredRef.current) {
          isHoveredRef.current = nextHovered;
          setIsHovered(nextHovered);
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      hudTextRef.current = "status: 200 OK";
      setHudText("status: 200 OK");

      // Shockwave developer ripple
      wavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 42,
        alpha: 0.85,
      });
    };

    const handleMouseUp = () => {
      setIsClicked(false);
      setTimeout(() => {
        if (!isHoveredRef.current) {
          hudTextRef.current = "<Senior.Dev />";
          setHudText("<Senior.Dev />");
        }
      }, 350);
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      isHoveredRef.current = false;
      setIsVisible(false);
      setIsHovered(false);
      setIsClicked(false);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      isVisibleRef.current = true;
      setIsVisible(true);
      mousePos.current = { x: e.clientX, y: e.clientY };
      orbPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // 60FPS RAF Loop
    const animate = () => {
      const mouse = mousePos.current;
      const orb = orbPos.current;

      // Elastic Spring Lerp for Developer Orb
      const ease = isHoveredRef.current ? 0.22 : 0.15;
      orb.x += (mouse.x - orb.x) * ease;
      orb.y += (mouse.y - orb.y) * ease;

      // Update Native Precision Dot
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }

      // Update Orb Follower (offset slightly for high visibility)
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${orb.x + 18}px, ${orb.y + 18}px, 0)`;
      }

      // Update HUD Pill position
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${orb.x + 58}px, ${orb.y + 16}px, 0)`;
      }

      // Draw Floating Syntax Tokens and Click Waves on Canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // 1. Draw and update syntax tokens
          for (let i = tokensRef.current.length - 1; i >= 0; i--) {
            const t = tokensRef.current[i];
            t.x += t.vx;
            t.y += t.vy;
            t.alpha -= 0.018;

            if (t.alpha <= 0) {
              tokensRef.current.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, t.alpha);
            ctx.font = `600 ${t.size}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
            ctx.fillStyle = t.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = t.color;
            ctx.fillText(t.text, t.x, t.y);
            ctx.restore();
          }

          // 2. Draw shockwave click waves
          for (let i = wavesRef.current.length - 1; i >= 0; i--) {
            const w = wavesRef.current[i];
            w.radius += (w.maxRadius - w.radius) * 0.2 + 0.6;
            w.alpha -= 0.04;

            if (w.alpha <= 0 || w.radius >= w.maxRadius) {
              wavesRef.current.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, w.alpha);
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 1.5;
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#38bdf8";
            ctx.beginPath();
            ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* 1. Canvas for Floating Code Tokens (</>, {}, const, git, etc.) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9990] transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
      />

      {/* 2. Precision Developer Crosshair Core */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-150"
        style={{
          opacity: isVisible ? 1 : 0,
          willChange: "transform",
        }}
      >
        <div className="relative flex items-center justify-center">
          {/* Glowing central dot */}
          <div
            className={`rounded-full transition-all duration-150 ${
              isHovered
                ? "w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_12px_#38bdf8,0_0_24px_#06b6d4]"
                : "w-2 h-2 bg-blue-500 shadow-[0_0_8px_#3b82f6,0_0_16px_#6366f1]"
            }`}
          />
        </div>
      </div>

      {/* 3. Floating Software Companion Node / Drone */}
      <div
        ref={orbRef}
        className="fixed top-0 left-0 pointer-events-none z-[9996] transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          willChange: "transform",
        }}
      >
        <div
          className={`relative flex items-center justify-center rounded-xl p-1.5 backdrop-blur-md border transition-all duration-200 ${
            isHovered
              ? "bg-slate-950/85 border-cyan-400/80 shadow-[0_0_20px_rgba(34,211,238,0.4)] scale-110"
              : isClicked
              ? "bg-slate-950/90 border-emerald-400/80 shadow-[0_0_20px_rgba(52,211,153,0.5)] scale-95"
              : "bg-slate-900/75 border-blue-500/40 shadow-[0_0_14px_rgba(59,130,246,0.25)] scale-100"
          }`}
        >
          {/* Live Online Ping Indicator */}
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>

          {/* Code Icon inside Node */}
          <svg
            className={`w-4 h-4 transition-colors ${
              isHovered
                ? "text-cyan-400"
                : isClicked
                ? "text-emerald-400"
                : "text-blue-400"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
      </div>

      {/* 4. Dynamic Developer HUD Badge (Status / Context Pill) */}
      <div
        ref={hudRef}
        className="fixed top-0 left-0 pointer-events-none z-[9995] transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          willChange: "transform",
        }}
      >
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold tracking-wide backdrop-blur-md border transition-all duration-200 whitespace-nowrap ${
            isHovered
              ? "bg-slate-950/90 border-cyan-400/70 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)]"
              : isClicked
              ? "bg-slate-950/90 border-emerald-400/80 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.4)]"
              : "bg-slate-900/80 border-slate-700/80 text-slate-300 shadow-[0_0_8px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isClicked
                ? "bg-emerald-400"
                : isHovered
                ? "bg-cyan-400 animate-pulse"
                : "bg-blue-400"
            }`}
          />
          <span>{hudText}</span>
        </div>
      </div>
    </>
  );
}
