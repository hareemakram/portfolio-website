"use client";

import dynamic from "next/dynamic";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";
import { store } from "@/lib/store";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Experience({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [count, setCount] = useState(0);
  const cursor = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  // Preloader counter
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 9));
      setCount(n);
      if (n >= 100) {
        clearInterval(id);
        setTimeout(() => setLoaded(true), 350);
      }
    }, 45);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-loaded", loaded);
  }, [loaded]);

  // Smooth scroll, pointer, section + project tracking
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.09, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis?.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      store.scroll = max > 0 ? window.scrollY / max : 0;
      store.scrollY = window.scrollY;
      if (progress.current) progress.current.style.transform = `scaleX(${store.scroll})`;
    };
    lenis?.on("scroll", (l: Lenis) => {
      store.velocity = l.velocity;
    });
    window.addEventListener("scroll", onScroll, { passive: true });

    // measure where the mobile hero orb may sit (offsetTop ignores reveal transforms)
    const measure = () => {
      const nav = document.querySelector<HTMLElement>(".nav");
      const tag = document.querySelector<HTMLElement>(".hero-tag");
      if (!nav || !tag) return;
      let y = 0;
      for (let el: HTMLElement | null = tag; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
      store.heroSlot.top = nav.offsetHeight;
      store.heroSlot.bottom = y;
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    onScroll();

    // anchor links go through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href")!);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.6 });
      else el.scrollIntoView();
    };
    document.addEventListener("click", onClick);

    let cx = 0, cy = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      const hover = (e.target as HTMLElement).closest("a, button, [data-hover]");
      cursor.current?.classList.toggle("is-hover", !!hover);
    };
    window.addEventListener("pointermove", onMove);
    // depth: parallax layers and 3D tilt panels
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    const tilts = Array.from(document.querySelectorAll<HTMLElement>(".tilt"));
    const onTilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 3).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const offTilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    if (!reduce)
      tilts.forEach((el) => {
        el.addEventListener("pointermove", onTilt);
        el.addEventListener("pointerleave", offTilt);
      });

    let craf = 0;
    const cursorLoop = () => {
      if (!reduce)
        for (const el of layers) {
          const r = el.parentElement!.getBoundingClientRect();
          const off = r.top + r.height / 2 - window.innerHeight / 2;
          el.style.transform = `translate3d(0, ${(off * Number(el.dataset.speed)).toFixed(1)}px, 0)`;
        }
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursor.current) cursor.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      store.velocity *= 0.92;
      craf = requestAnimationFrame(cursorLoop);
    };
    craf = requestAnimationFrame(cursorLoop);

    const sectionObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.dataset.section) store.section = el.dataset.section as typeof store.section;
          if (el.dataset.section !== "work") store.active = -1;
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-section]").forEach((el) => sectionObs.observe(el));

    const projectObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) store.active = Number((e.target as HTMLElement).dataset.project);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-project]").forEach((el) => projectObs.observe(el));

    const revealObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) e.target.classList.add("in");
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(craf);
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
      tilts.forEach((el) => {
        el.removeEventListener("pointermove", onTilt);
        el.removeEventListener("pointerleave", offTilt);
      });
      sectionObs.disconnect();
      projectObs.disconnect();
      revealObs.disconnect();
    };
  }, []);

  return (
    <>
      <div className={`loader ${loaded ? "done" : ""}`} aria-hidden>
        <div className="loader-name">
          <span>Hareem</span>
          <span>Akram</span>
        </div>
        <div className="loader-count">{String(count).padStart(3, "0")}</div>
      </div>
      <Scene />
      <div className="grain" aria-hidden />
      <div className="progress" ref={progress} aria-hidden />
      <div className="cursor" ref={cursor} aria-hidden />
      {children}
    </>
  );
}
