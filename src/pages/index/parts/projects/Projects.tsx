"use client";
import Color from "color";
import SplitScreen from "@/components/split-screen/SplitScreen";
import styles from "./projects.module.scss";

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
}

const projectsList: Project[] = [
  {
    title: "Portfolio Personnel",
    description:
      "Un portfolio moderne, minimaliste et entièrement responsive conçu pour présenter mes projets.",
    tech: ["Next.js", "React", "Sass", "TypeScript"],
    link: "https://github.com/TheGitPenguin/portfolio",
  },
  {
    title: "Discord Activity",
    description:
      "Conception d'un service système sous Linux (Systemd) permettant d'automatiser et de gérer des activités personnalisées (Rich Presence) sur Discord.",
    tech: ["TypeScript", "Express"],
    link: "https://github.com/TheGitPenguin/custom-activity-discord",
  },
  {
    title: "Masana",
    description:
      "Masana est une entreprise spécialisée dans la conception de solutions numériques visant à faciliter l’aide et les soins à domicile. Durant ce stage, j’ai participé au développement d'un nouveau module dédié à la gestion documentaire. Cette fonctionnalité permet le partage sécurisé de fichiers et de documents entre les professionnels de santé et les bénéficiaires.",
    tech: ["Scala", "Docker", "mise", "TypeScript", "React", "Vite"],
    link: "https://www.masana.care/",
  },
];

function ProjectList() {
  return (
    <div className={styles.projectsContainer}>
      <h2 className={styles.title}>Mes Projets</h2>
      <div className={styles.grid}>
        {projectsList.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target={project.link.startsWith("http") ? "_blank" : undefined}
            rel={
              project.link.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className={styles.card}
          >
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <span className={styles.arrow}>→</span>
            </div>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.techList}>
              {project.tech.map((t) => (
                <span key={t} className={styles.techTag}>
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <main className={styles.main}>
      <SplitScreen
        color={Color("#D6C7FF")}
        darkColor={Color("#4d3f70")}
        elements={<ProjectList />}
        iconSrc={"/projects-icon.svg"}
        iconAlt="Projects icon"
        imagePosition="right"
      />
    </main>
  );
}
