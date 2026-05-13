import type { GalleryItem } from "../../lib/content";
import styles from "./GallerySection.module.css";

type GallerySectionProps = {
  gallery: GalleryItem[];
};

export function GallerySection({ gallery }: GallerySectionProps) {
  return (
    <section className={styles.gallerySection}>
      <div className={`${styles.galleryHeader} reveal`}>
        <p className="eyebrow">Transformações</p>
        <h2>Resultados que vendem antes da legenda</h2>
        <p>
          Uma seleção de acabamentos, cores e movimentos pensados para mostrar
          cabelo como assinatura visual.
        </p>
      </div>
      <div className={styles.gallery}>
        {gallery.map((item, index) => (
          <figure
            className={`${styles.galleryItem} reveal`}
            style={{ animationDelay: `${index * 70}ms` }}
            key={item.title}
          >
            <img src={item.image} alt={item.title} />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
