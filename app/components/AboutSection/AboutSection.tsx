import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section className={styles.about}>
      <div className="sectionHeader reveal">
        <p className="eyebrow">Direção de beleza</p>
        <h2>Sobre a profissional</h2>
      </div>
      <div className={styles.aboutGrid}>
        <div className={`${styles.portrait} reveal`} />
        <div className={`${styles.aboutCopy} reveal delay1`}>
          <p className={styles.statement}>
            "Nao faço cabelo. Construo identidade."
          </p>
          <p>
            Aline Moreau cria cores, cortes e tratamentos a partir de uma
            leitura cuidadosa de rosto, estilo e rotina.
          </p>
          <p>
            Cada atendimento é individual, silencioso e preciso, com foco em
            beleza duradoura, acabamento sofisticado e saúde do fio.
          </p>
          <p>O resultado não grita tendência. Ele sustenta presença.</p>
        </div>
      </div>
    </section>
  );
}
