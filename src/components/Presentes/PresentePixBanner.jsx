import { useState } from 'react';
import { QrCode } from 'lucide-react';
import { IMAGENS } from '../../data/casamentoData';
import ModalPresentePix from './ModalPresentePix';
import styles from './PresentePixBanner.module.css';

export default function PresentePixBanner({ onConfirmPix }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className={styles.banner} aria-label="Presente livre via PIX">
        <div className={styles.logoWrap}>
          <img src={IMAGENS.pixLogo} alt="Logo do Pix" className={styles.logo} />
        </div>

        <div className={styles.copy}>
          <h2 className={styles.title}>Prefere presentear com um PIX?</h2>
          <p className={styles.subtitle}>
            Você pode contribuir com qualquer valor livre para ajudar a construir o nosso
            novo lar ou tornar nossa lua de mel ainda mais especial.
          </p>
        </div>

        <div className={styles.action}>
          <button
            type="button"
            className={`btnPrimary ${styles.pixBtn}`}
            onClick={() => setModalOpen(true)}
          >
            <QrCode size={17} aria-hidden="true" />
            <span>Presentear com PIX</span>
          </button>
        </div>
      </section>

      <ModalPresentePix
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirmPix={onConfirmPix}
      />
    </>
  );
}
