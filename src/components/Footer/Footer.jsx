import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, MapPin, Calendar } from 'lucide-react';
import { CASAMENTO_INFO } from '../../data/casamentoData';
import styles from './Footer.module.css';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <p className={styles.couple}>{CASAMENTO_INFO.tituloCasal}</p>
          <p className={styles.meta}>
            <Calendar size={14} aria-hidden="true" />
            <span>
              {CASAMENTO_INFO.dataFormatada} • {CASAMENTO_INFO.horario}
            </span>
          </p>
          <p className={styles.meta}>
            <MapPin size={14} aria-hidden="true" />
            <span>{CASAMENTO_INFO.localNome} — Sorocaba, SP</span>
          </p>
        </div>

        <nav className={styles.links} aria-label="Links do rodapé">
          <button type="button" onClick={() => goToSection('nossaHistoria')}>
            Nossa História
          </button>
          <button type="button" onClick={() => goToSection('infoCasamento')}>
            Informações
          </button>
          <button type="button" onClick={() => goToSection('confirmarPresenca')}>
            Confirmar Presença
          </button>
          <Link to="/listaPresentes">Lista de Presentes</Link>
        </nav>

        <div className={styles.bottom}>
          <p className={styles.note}>
            Feito com <Heart size={13} className={styles.heart} aria-hidden="true" /> para celebrar
            nosso amor ao lado de quem amamos.
          </p>
          <p className={styles.credit}>
            Desenvolvido por{' '}
            <a
              href={CASAMENTO_INFO.desenvolvedor.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              {CASAMENTO_INFO.desenvolvedor.nome}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
