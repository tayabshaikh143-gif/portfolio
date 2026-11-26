import { useEffect, useRef, useState } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { FiArrowUpRight, FiDownload, FiMail, FiX } from "react-icons/fi";
import { indexNav, primaryNav, profile } from "../data/profile";

const groupedSections = {
  about: "about",
  objective: "about",
  education: "about",
  skills: "skills",
  projects: "projects",
  "case-study": "projects",
  experience: "experience",
  contact: "contact",
};

function getActiveGroup(activeSection) {
  return groupedSections[activeSection] || "";
}

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const progress = reduceMotion ? scrollYProgress : springProgress;
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled((current) => {
      const next = latest > 16;
      return current === next ? current : next;
    });
  });

  const activeGroup = getActiveGroup(activeSection);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const menu = menuRef.current;
    const background = [
      document.querySelector(".site-header"),
      document.getElementById("main"),
      document.querySelector(".footer"),
      document.querySelector(".skip-link"),
    ].filter(Boolean);

    document.body.style.overflow = "hidden";
    background.forEach((element) => {
      element.inert = true;
    });

    const getFocusable = () =>
      Array.from(
        menu?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) || [],
      );

    const closeButton = menu?.querySelector(".menu__close");
    closeButton?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusable();
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((element) => {
        element.inert = false;
      });
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-header__inner shell">
          <a className="brand" href="#home">
            <span className="brand__mark" aria-hidden="true">
              TS
            </span>
            <span className="brand__text">
              <span className="brand__name">Tayab Shaikh</span>
              <span className="brand__role">Software engineering student</span>
            </span>
            <span className="visually-hidden">Go to home</span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            {primaryNav.map((item) => {
              const key = item.href.replace("#", "");
              const isActive = activeGroup === key;
              return (
                <a
                  className={`primary-nav__link${isActive ? " is-active" : ""}`}
                  href={item.href}
                  key={item.href}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-header__actions">
            {profile.resume ? (
              <a
                className="button button--ghost button--small header-resume"
                href={profile.resume}
                download
              >
                <span>Résumé</span>
                <FiDownload aria-hidden="true" />
              </a>
            ) : null}

            <button
              className="menu-trigger"
              type="button"
              aria-label="Open site menu"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              onClick={() => setMenuOpen(true)}
              ref={menuButtonRef}
            >
              <span>Menu</span>
              <span className="menu-trigger__lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        <div className="site-header__progress" aria-hidden="true">
          <m.span style={{ scaleX: progress }} />
        </div>
      </header>

      <div
        className={`menu${menuOpen ? " is-open" : ""}`}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-title"
        ref={menuRef}
        hidden={!menuOpen}
      >
        <div className="menu__inner shell">
          <div className="menu__head">
            <a className="brand brand--menu" href="#home" onClick={closeMenu}>
              <span className="brand__mark" aria-hidden="true">
                TS
              </span>
              <span className="brand__text">
                <span className="brand__name">Tayab Shaikh</span>
                <span className="brand__role">Portfolio index</span>
              </span>
              <span className="visually-hidden">Go to home</span>
            </a>

            <button
              className="menu__close"
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>

          <div className="menu__body">
            <div className="menu__intro">
              <p className="menu__kicker">The full index</p>
              <h2 id="menu-title">Find your way around.</h2>
              <p className="menu__note">
                A closer look at the work, the learning path, and the person
                behind it.
              </p>

              <div className="menu__contact">
                <a href={`mailto:${profile.email}`} className="text-link">
                  <FiMail aria-hidden="true" />
                  {profile.email}
                </a>
                <a
                  href="#contact"
                  className="button button--primary"
                  onClick={closeMenu}
                >
                  Start a conversation
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <nav className="menu__nav" aria-label="Portfolio index">
              <ol>
                {indexNav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} onClick={closeMenu}>
                      <span className="menu__number">{item.number}</span>
                      <span>{item.label}</span>
                      <FiArrowUpRight
                        className="menu__arrow"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="menu__footer">
            <span>University of Sindh, Jamshoro</span>
            <span>Expected graduation, December 2027</span>
          </div>
        </div>
      </div>
    </>
  );
}
