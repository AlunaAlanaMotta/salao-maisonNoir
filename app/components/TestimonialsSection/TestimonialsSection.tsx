import type { Testimonial } from "../../lib/content";
import styles from "./TestimonialsSection.module.css";

type TestimonialsSectionProps = {
  testimonials: Testimonial[];
};

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <section className={styles.testimonials}>
      <div className={`${styles.testimonialsHeader} reveal`}>
        <p className="eyebrow">Depoimentos</p>
        <h2>
          O que dizem <em>sobre nós</em>
        </h2>
      </div>
      <div className={styles.testimonialGrid}>
        {testimonials.map((testimonial, index) => (
          <article
            className={`${styles.testimonial} reveal`}
            style={{ animationDelay: `${index * 90}ms` }}
            key={testimonial.name}
          >
            <span className={styles.quoteMark} aria-hidden="true">
              "
            </span>
            <span className={styles.stars} aria-label="5 estrelas">
              *****
            </span>
            <p>{testimonial.quote}</p>
            <div>
              <strong>
                {testimonial.name}, {testimonial.role}
              </strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
