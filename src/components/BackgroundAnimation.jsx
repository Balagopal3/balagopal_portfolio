import React, { useEffect } from "react";

export default function BackgroundAnimation() {
  useEffect(() => {
    // dynamically import the animation script so it runs in the browser only
    // and initialize Lenis for smooth scrolling across the site.
    let lenis;
    let rafId;

    const loadAll = async () => {
      try {
        await import("/src/pages/animation.js");
      } catch (err) {
        console.error("Failed to load animation script:", err);
      }

      try {
        const mod = await import("https://cdn.skypack.dev/@studio-freight/lenis");
        const Lenis = mod.default || mod;
        lenis = new Lenis();

        const raf = (time) => {
          if (lenis && typeof lenis.raf === "function") lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };

        rafId = requestAnimationFrame(raf);
      } catch (e) {
        console.error("Failed to load Lenis for smooth scrolling:", e);
      }
    };

    loadAll();

    // cleanup: remove containers and stop Lenis RAF
    return () => {
      try {
        const container = document.getElementById("container");
        if (container) container.innerHTML = "";
        const ui = document.getElementById("ui-container");
        if (ui) ui.innerHTML = "";
      } catch {
        // ignore
      }
      if (rafId) cancelAnimationFrame(rafId);
      try {
        if (lenis && typeof lenis.destroy === "function") lenis.destroy();
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <>
      <div id="container" />
      <div id="ui-container" />
      <div id="stats" />

      <div className="story-display" aria-hidden>
        <div id="story-text" />
      </div>
    </>
  );
}
