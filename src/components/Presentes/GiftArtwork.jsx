import {
  Flame,
  CookingPot,
  Coffee,
  UtensilsCrossed,
  BedDouble,
  Sparkles,
  Microwave,
  Bot,
  Utensils,
  Wine,
  Shirt,
  Tv,
  Heart,
  Plane,
  Gift,
} from 'lucide-react';
import styles from './GiftArtwork.module.css';

const ICON_MAP = {
  airfryer: Flame,
  panelas: CookingPot,
  cafeteira: Coffee,
  jantar: UtensilsCrossed,
  cama: BedDouble,
  toalhas: Sparkles,
  microondas: Microwave,
  robo: Bot,
  faqueiro: Utensils,
  tacas: Wine,
  ferro: Shirt,
  tv: Tv,
  'jantar-romantico': Heart,
  viagem: Plane,
};

const CATEGORY_CLASS = {
  Cozinha: 'toneTerracotta',
  Eletrodomésticos: 'toneCharcoal',
  'Quarto & Banho': 'toneOlive',
  'Casa & Sala': 'toneGold',
  'Lua de Mel': 'toneRose',
};

export default function GiftArtwork({ item, compact = false }) {
  if (item.imagem) {
    return (
      <div className={`${styles.photoWrap} ${compact ? styles.compact : ''}`}>
        <img src={item.imagem} alt={item.nome} className={styles.photo} loading="lazy" />
      </div>
    );
  }

  const Icon = ICON_MAP[item.iconKey] || Gift;
  const toneClass = styles[CATEGORY_CLASS[item.categoria] || 'toneTerracotta'];

  return (
    <div
      className={`${styles.artWrap} ${toneClass} ${compact ? styles.compact : ''}`}
      aria-hidden="true"
    >
      <div className={styles.innerFrame}>
        <div className={styles.emblem}>
          <Icon size={compact ? 32 : 42} strokeWidth={1.5} />
        </div>
        {!compact && <span className={styles.artLabel}>{item.categoria}</span>}
      </div>
    </div>
  );
}
