import Head from "next/head";
import Link from "next/link";
import Footer from "@/components/footer/Footer";
import styles from "@/styles/legalPrivacy.module.scss";

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Confidentialité - Florian Portfolio</title>
        <meta
          name="description"
          content="Politique de confidentialité et traitement des données de Florian."
        />
      </Head>
      <main className={styles.container}>
        <Link href="/" className={styles.backLink}>
          <span>←</span> Retour à l'accueil
        </Link>
        <h1 className={styles.title}>Politique de Confidentialité</h1>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>
            1. Collecte des données personnelles
          </h2>
          <p className={styles.text}>
            Nous accordons une importance capitale à la confidentialité et à la
            sécurité de vos données. En naviguant sur ce site internet, aucune
            donnée à caractère personnel n'est collectée à votre insu.
          </p>
          <p className={styles.text}>
            Si vous choisissez de nous contacter par e-mail, nous traiterons
            uniquement l'adresse e-mail d'envoi et les informations contenues
            dans votre message afin de répondre à votre demande.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>2. Utilisation des données</h2>
          <p className={styles.text}>
            Les données récoltées via vos emails sont utilisées exclusivement
            pour :
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              Répondre à vos demandes professionnelles ou questions.
            </li>
            <li className={styles.listItem}>
              Établir un premier contact dans le cadre d'une collaboration
              potentielle.
            </li>
          </ul>
          <p className={styles.text}>
            Ces données ne sont jamais vendues, cédées, ou partagées avec des
            tiers à des fins commerciales.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>3. Durée de conservation</h2>
          <p className={styles.text}>
            Les emails et les données de contact sont conservés pendant la durée
            nécessaire au traitement de la demande de collaboration, et pour une
            durée maximale de 2 ans à compter du dernier contact, sauf
            obligation légale d'archivage.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>4. Vos droits (RGPD)</h2>
          <p className={styles.text}>
            Conformément à la réglementation européenne (RGPD), vous disposez de
            droits sur vos données personnelles :
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              Droit d'accès et de rectification de vos données.
            </li>
            <li className={styles.listItem}>
              Droit à l'effacement (droit à l'oubli) de vos correspondances.
            </li>
            <li className={styles.listItem}>
              Droit à la limitation ou à l'opposition du traitement.
            </li>
          </ul>
          <p className={styles.text}>
            Pour exercer ces droits, il vous suffit de nous écrire à l'adresse
            e-mail suivante : <strong>contact@example.com</strong>.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>5. Cookies</h2>
          <p className={styles.text}>
            Ce site est conçu pour être le plus respectueux possible de la vie
            privée. Il n'installe aucun cookie persistant de tracking ou de
            ciblage publicitaire sur votre navigateur.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
