import Head from "next/head";
import Link from "next/link";
import Footer from "@/components/footer/Footer";
import styles from "@/styles/legalPrivacy.module.scss";

export default function LegalPage() {
  return (
    <>
      <Head>
        <title>Mentions Légales - Florian Portfolio</title>
        <meta
          name="description"
          content="Mentions légales réglementaires concernant le site internet de Florian."
        />
      </Head>
      <main className={styles.container}>
        <Link href="/" className={styles.backLink}>
          <span>←</span> Retour à l'accueil
        </Link>
        <h1 className={styles.title}>Mentions Légales</h1>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>1. Éditeur du site</h2>
          <p className={styles.text}>
            Le présent site internet est édité et géré par{" "}
            <strong>Florian</strong>, en sa qualité de créateur indépendant.
          </p>
          <p className={styles.text}>
            <strong>Email de contact :</strong> contact@example.com
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>2. Hébergeur</h2>
          <p className={styles.text}>
            Le site est hébergé par la société <strong>Vercel Inc.</strong>
          </p>
          <p className={styles.text}>
            <strong>Adresse :</strong> Vercel Inc., 650 2nd St, San Francisco,
            CA 94107, USA.
          </p>
          <p className={styles.text}>
            <strong>Site internet :</strong>{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://vercel.com
            </a>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>3. Propriété intellectuelle</h2>
          <p className={styles.text}>
            L'ensemble des contenus présents sur ce site (textes, images,
            illustrations, code source, design graphique) est protégé par le
            droit d'auteur.
          </p>
          <p className={styles.text}>
            Toute reproduction, représentation, modification ou publication de
            tout ou partie des éléments du site, quel que soit le moyen ou le
            procédé utilisé, est interdite sans l'autorisation écrite préalable
            de Florian.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>
            4. Protection des données et Cookies
          </h2>
          <p className={styles.text}>
            Ce site n'utilise pas de traceurs publicitaires ou de cookies tiers
            intrusifs.
          </p>
          <p className={styles.text}>
            Pour plus d'informations sur la manière dont nous traitons vos
            données personnelles, veuillez consulter notre page dédiée à la{" "}
            <Link href="/privacy">Confidentialité</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
