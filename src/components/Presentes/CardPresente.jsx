import { CheckCircle2, Gift, Palette } from 'lucide-react';
import { formatBRL } from '../../utils/formatters';
import GiftArtwork from './GiftArtwork';
import styles from './CardPresente.module.css';

export default function CardPresente({ item, onSelect }) {
  return (
    <article className={`${styles.card} ${!item.disponivel ? styles.cardChosen : ''}`}>
      <div className={styles.media}>
        <GiftArtwork item={item} />
        <span className={styles.categoryBadge}>{item.categoria}</span>
        <span
          className={`${styles.statusBadge} ${
            item.disponivel ? styles.statusAvailable : styles.statusUnavailable
          }`}
        >
          {item.disponivel ? 'Disponível' : 'Já escolhido'}
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{item.nome}</h3>
        <p className={styles.description}>{item.descricao}</p>

        <div className={styles.metaRow}>
          <Palette size={14} aria-hidden="true" />
          <span>{item.corDePreferencia}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.priceWrap}>
            <span className={styles.priceLabel}>Valor sugerido</span>
            <span className={styles.price}>{formatBRL(item.valor)}</span>
          </div>

          {item.disponivel ? (
            <button
              type="button"
              className={`btnPrimary ${styles.giftBtn}`}
              onClick={() => onSelect(item)}
            >
              <Gift size={16} aria-hidden="true" />
              <span>Presentear</span>
            </button>
          ) : (
            <button type="button" className={styles.chosenBtn} disabled>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                {item.presenteadoPor
                  ? `Por ${item.presenteadoPor}`
                  : 'Presente já escolhido'}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
