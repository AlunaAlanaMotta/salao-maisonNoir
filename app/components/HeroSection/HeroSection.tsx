import { WhatsAppIcon } from "../WhatsAppIcon/WhatsAppIcon";
import styles from "./HeroSection.module.css";

type HeroSectionProps = {
  whatsappUrl: string;
};

export function HeroSection({ whatsappUrl }: HeroSectionProps) {
  return (
    <section className={styles.hero} aria-label="Maison Noir">
      <div className={styles.heroImage} />
      <div className={styles.heroShade} />
      <div className={`${styles.heroContent} reveal`}>
        <div
          className={styles.heroBrand}
          aria-label="Maison Noir Estudio de Beleza"
        >
          <span className={styles.heroMonogram}>MN</span>
          <span className={styles.heroBrandName}>Maison Noir</span>
          <span className={styles.heroBrandLine} />
          <span className={styles.heroBrandSub}>Estudio de Beleza</span>
        </div>
        <h1 className={styles.title}>Seu cabelo é sua assinatura.</h1>
        <p className={styles.heroText}>
          Transforme sua imagem.
          <br />
          Revele sua melhor versão.
        </p>
        <a
          className={`button ${styles.heroCta}`}
          href={whatsappUrl}
          target="_blank"
        >
          <WhatsAppIcon />
          Agendar pelo WhatsApp
        </a>
        <p className={styles.heroNote}>Atendimento exclusivo por agendamento</p>
      </div>
    </section>
  );
}
