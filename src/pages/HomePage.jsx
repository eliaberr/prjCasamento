import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Gift } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Contagem from '../components/Contagem/Contagem';
import NossaHistoria from '../components/NossaHistoria/NossaHistoria';
import InfoCasamento from '../components/InfoCasamento/InfoCasamento';
import ConfirmarPresenca from '../components/ConfirmarPresenca/ConfirmarPresenca';
import Footer from '../components/Footer/Footer';
import { CASAMENTO_INFO, IMAGENS } from '../data/casamentoData';
import styles from './HomePage.module.css';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const scrollTo = location.state?.scrollTo;
    if (!scrollTo) return;
    if (scrollTo === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const timer = window.setTimeout(() => {
      const target = document.getElementById(scrollTo);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.state]);

  const scrollToStory = () => {
    const target = document.getElementById('nossaHistoria');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="inicio" className={styles.page}>
      <Navbar />

      <main>
        <section className={styles.hero} aria-label="Capa do casamento de Laís e Eliabe">
          <div className={styles.heroMedia}>
            <img
              src={IMAGENS.hero}
              alt="Laís e Eliabe apoiados em uma ponte de madeira ao ar livre — 19 de outubro de 2024"
              className={styles.heroImage}
            />
          </div>

          <div className={styles.welcomeStrip}>
            <div className={`container ${styles.welcomeInner}`}>
              <div className={styles.welcomeCopy}>
                <h1 className={styles.srOnlyOrVisible}>
                  {CASAMENTO_INFO.tituloCasal} — Nosso Casamento
                </h1>
                <p className={styles.welcomeQuote}>
                  “Assim, eles já não são dois, mas sim uma só carne. Portanto, o que Deus uniu,
                  ninguém separe.”
                </p>
              </div>
              <div className={styles.welcomeActions}>
                <button type="button" onClick={scrollToStory} className="btnSecondary">
                  <BookOpen size={16} aria-hidden="true" />
                  <span>Nossa História</span>
                </button>
                <Link to="/listaPresentes" className="btnPrimary">
                  <Gift size={16} aria-hidden="true" />
                  <span>Lista de Presentes</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Contagem />
        <NossaHistoria />
        <InfoCasamento />
        <ConfirmarPresenca />
      </main>

      <Footer />
    </div>
  );
}
