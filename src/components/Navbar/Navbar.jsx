import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Gift, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const SECTION_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'nossaHistoria', label: 'Nossa História' },
  { id: 'infoCasamento', label: 'O Casamento' },
  { id: 'confirmarPresenca', label: 'Confirmar Presença' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isGiftsPage = location.pathname === '/listaPresentes';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSectionClick = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => handleSectionClick('inicio')}
          aria-label="Ir para o início — Laís e Eliabe"
        >
          <span className={styles.monogram}>L &amp; E</span>
          <span className={styles.brandMeta}>19 · 10 · 2024</span>
        </button>

        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <ul className={styles.linkList}>
            {SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.navLink}
                  onClick={() => handleSectionClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <Link
            to="/listaPresentes"
            className={`${styles.giftsCta} ${isGiftsPage ? styles.giftsCtaActive : ''}`}
          >
            <Gift size={16} aria-hidden="true" />
            <span>Lista de Presentes</span>
          </Link>
        </nav>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className={styles.mobileDrawer}
          aria-label="Menu mobile"
        >
          <ul className={styles.mobileList}>
            {SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.mobileLink}
                  onClick={() => handleSectionClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className={styles.mobileCtaItem}>
              <Link
                to="/listaPresentes"
                className={styles.mobileGiftsCta}
                onClick={() => setMenuOpen(false)}
              >
                <Gift size={17} aria-hidden="true" />
                <span>Lista de Presentes</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
