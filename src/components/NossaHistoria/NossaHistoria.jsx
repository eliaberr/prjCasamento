import { HISTORIA_CAPITULOS } from '../../data/casamentoData';
import styles from './NossaHistoria.module.css';

export default function NossaHistoria() {
  return (
    <section
      id="nossaHistoria"
      className={styles.section}
      aria-labelledby="nossa-historia-titulo"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.kicker}>Capítulos de Amor</span>
          <h2 id="nossa-historia-titulo" className={styles.title}>
            Nossa História
          </h2>
          <p className={styles.lead}>
            Cada passo, oração e risada que nos trouxe até o altar — contada pelas nossas
            próprias palavras.
          </p>
        </div>

        <div className={styles.timeline}>
          {HISTORIA_CAPITULOS.map((capitulo, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={capitulo.id}
                className={`${styles.chapter} ${isReversed ? styles.chapterReversed : ''}`}
              >
                <div className={styles.mediaWrap}>
                  <div className={styles.frame}>
                    <img
                      src={capitulo.imagem}
                      alt={capitulo.alt}
                      className={styles.photo}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </div>

                <div className={styles.node} aria-hidden="true">
                  <span className={styles.nodeDot} />
                </div>

                <div className={styles.content}>
                  <div className={styles.metaRow}>
                    <span className={styles.chapterNumber}>{capitulo.numero}</span>
                    <span className={styles.date}>{capitulo.data}</span>
                  </div>
                  <h3 className={styles.chapterTitle}>{capitulo.titulo}</h3>
                  <span className={styles.authorPill}>Por {capitulo.autor}</span>
                  <p className={styles.prose}>{capitulo.texto}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
