import { useEffect, useState } from "react";
import { indexNav } from "./data/profile";

const sectionIds = indexNav.map((item) => item.href.replace("#", ""));

export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = null;
    let sections = [];
    let resizeObserver = null;

    const updateActiveSection = () => {
      frame = null;
      if (sections.length === 0) {
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.38;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.top <= marker) {
          current = section.id;
        }
      }

      const pageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16;

      if (pageBottom) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection((previous) =>
        previous === current ? previous : current,
      );
    };

    // Layout reads happen when the document changes size, not on every scroll
    // frame. The scroll handler only compares cached top positions.
    const measure = () => {
      sections = sectionIds
        .map((id) => {
          const element = document.getElementById(id);
          return element
            ? {
                id,
                top: element.getBoundingClientRect().top + window.scrollY,
              }
            : null;
        })
        .filter(Boolean);

      updateActiveSection();
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const requestMeasure = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    measure();

    if (document.fonts?.ready) {
      document.fonts.ready.then(requestMeasure);
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(requestMeasure);
      resizeObserver.observe(document.body);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestMeasure);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestMeasure);
      resizeObserver?.disconnect();
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return activeSection;
}
