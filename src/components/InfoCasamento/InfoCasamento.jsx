import { Link } from 'react-router-dom';
import { Calendar, Clock, Gift, MapPin, Navigation, ArrowRight } from 'lucide-react';
import { CASAMENTO_INFO } from '../../data/casamentoData';
import styles from './InfoCasamento.module.css';

export default function InfoCasamento() {
  return (
    <section
      id="infoCasamento"
      className={styles.section}
      aria-labelledby="info-casamento-titulo"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.kicker}>Detalhes do Evento</span>
          <h2 id="info-casamento-titulo" className={styles.title}>
            O Grande Dia
          </h2>
          <p className={styles.lead}>
            Reunimos todas as informações para você aproveitar cada momento conosco.
          </p>
        </div>

        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.iconCircle}>
              <MapPin size={24} aria-hidden="true" />
            </div>
            <h3 className={styles.cardTitle}>{CASAMENTO_INFO.localNome}</h3>
            <p className={styles.cardTag}>Cerimônia &amp; Recepção</p>

            <ul className={styles.infoList}>
              <li>
                <Calendar size={17} aria-hidden="true" />
                <span>{CASAMENTO_INFO.dataFormatada}</span>
              </li>
              <li>
                <Clock size={17} aria-hidden="true" />
                <span>A partir das {CASAMENTO_INFO.horario}</span>
              </li>
              <li className={styles.addressItem}>
                <MapPin size={17} aria-hidden="true" />
                <span>{CASAMENTO_INFO.endereco}</span>
              </li>
            </ul>

            <div className={styles.actionsRow}>
              <a
                href={CASAMENTO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnPrimary"
              >
                <MapPin size={16} aria-hidden="true" />
                <span>Abrir no Maps</span>
              </a>
              <a
                href={CASAMENTO_INFO.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnSecondary"
              >
                <Navigation size={16} aria-hidden="true" />
                <span>Abrir no Waze</span>
              </a>
            </div>
          </article>

          <article className={`${styles.card} ${styles.cardGifts}`}>
            <div className={`${styles.iconCircle} ${styles.iconCircleOlive}`}>
              <Gift size={24} aria-hidden="true" />
            </div>
            <h3 className={styles.cardTitle}>Lista de Presentes</h3>
            <p className={`${styles.cardTag} ${styles.cardTagOlive}`}>
              Sua presença é o nosso maior presente
            </p>

            <p className={styles.giftText}>
              Se desejar nos abençoar na construção do nosso novo lar, preparamos uma lista
              especial com carinho. Você pode escolher levar o presente no dia, comprar online
              ou contribuir via PIX com qualquer valor.
            </p>

            <div className={styles.actionsRow}>
              <Link to="/listaPresentes" className={`btnPrimary ${styles.btnOlive}`}>
                <Gift size={16} aria-hidden="true" />
                <span>Ver Lista de Presentes</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
