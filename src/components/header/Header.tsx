"use client";
import { useEffect, useState } from "react";
import styles from "./header.module.scss";

export default function Header() {
  const [activeSection, setActiveSection] = useState("summary");

  useEffect(() => {
    const sections = document.querySelectorAll("[id]");
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // focus area in the middle of viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      }
    }, observerOptions);

    for (const section of Array.from(sections)) {
      if (section.id === "summary" || section.id === "projects") {
        observer.observe(section);
      }
    }

    return () => {
      for (const section of Array.from(sections)) {
        if (section.id === "summary" || section.id === "projects") {
          observer.unobserve(section);
        }
      }
    };
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={styles.header}>
      <nav>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            {/* biome-ignore lint/a11y/useValidAnchor: navigation anchor with custom smooth scroll behavior */}
            <a
              href="/#summary"
              onClick={(e) => scrollToSection(e, "summary")}
              className={`${styles.navLink} ${activeSection === "summary" ? styles.active : ""}`}
            >
              Résumé
            </a>
          </li>
          <li className={styles.navItem}>
            {/* biome-ignore lint/a11y/useValidAnchor: navigation anchor with custom smooth scroll behavior */}
            <a
              href="/#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className={`${styles.navLink} ${activeSection === "projects" ? styles.active : ""}`}
            >
              Projets
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
