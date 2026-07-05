"use client";
import Link from "next/link";
import styles from "./footer.module.scss";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.brand}>Florian</div>
        <nav className={styles.links}>
          <Link href="/#summary" className={styles.link}>
            Résumé
          </Link>
          <Link href="/#projects" className={styles.link}>
            Projets
          </Link>
          <Link href="/legal" className={styles.link}>
            Mentions Légales
          </Link>
          <Link href="/privacy" className={styles.link}>
            Confidentialité
          </Link>
          <a href="mailto:contact@example.com" className={styles.link}>
            Contact
          </a>
        </nav>
      </div>
      <div className={styles.bottomSection}>
        <div>
          © {currentYear} Florian. Tous droits réservés. Conçu avec passion.
        </div>
        <div className={styles.socials}>
          <a
            href="https://github.com/TheGitPenguin"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialIcon} ${styles.github}`}
            aria-label="GitHub"
          >
            <span className="sr-only">GitHub (ouvre un nouvel onglet)</span>
          </a>
          <a
            href="https://www.linkedin.com/in/florian-valaeys-791723374/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialIcon} ${styles.linkedin}`}
            aria-label="LinkedIn"
          >
            <span className="sr-only">LinkedIn (ouvre un nouvel onglet)</span>
          </a>
          <a
            href="mailto:floow7700@gmail.com"
            className={`${styles.socialIcon} ${styles.mail}`}
            aria-label="Email"
          >
            <span className="sr-only">Envoyer un e-mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
