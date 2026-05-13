import type { Service } from "../../lib/content";
import styles from "./ServicesSection.module.css";

type ServicesSectionProps = {
  services: Service[];
};

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className={styles.services}>
      <div className={`${styles.servicesHeader} reveal`}>
        <p className="eyebrow">Nossos serviços</p>
        <h2>
          O que fazemos <em>por você</em>
        </h2>
      </div>
      <div className={styles.serviceGrid}>
        {services.map((service, index) => (
          <article
            className={`${styles.serviceCard} reveal`}
            style={{ animationDelay: `${index * 90}ms` }}
            key={service.name}
          >
            <span className={styles.serviceNumber}>0{index + 1}</span>
            <span className={styles.serviceLine} />
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <strong>A partir de {service.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
