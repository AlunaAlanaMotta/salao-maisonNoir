import styles from "./BookingSection.module.css";

type BookingSectionProps = {
  whatsappUrl: string;
};

export function BookingSection({ whatsappUrl }: BookingSectionProps) {
  return (
    <section className={styles.booking}>
      <div className={`${styles.bookingInner} reveal`}>
        <p className="eyebrow">Agenda seletiva</p>
        <h2>Seu próximo cabelo precisa parecer uma decisão.</h2>
        <p className={styles.bookingText}>
          Atendimento individual para quem busca cor, corte e acabamento com
          intenção. Agende sua experiência na Maison Noir.
        </p>
        <div className={styles.bookingDetails}>
          <span>Rua Visconde do Rio Branco, 1180 - Batel, Curitiba</span>
          <span>Terca a sexta, 10h as 20h. Sabado, 9h as 17h.</span>
        </div>
        <a className="button primary" href={whatsappUrl} target="_blank">
          Reservar horário
        </a>
      </div>
    </section>
  );
}
