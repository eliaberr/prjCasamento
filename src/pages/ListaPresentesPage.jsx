import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Search, Gift } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import PresentePixBanner from '../components/Presentes/PresentePixBanner';
import CardPresente from '../components/Presentes/CardPresente';
import ModalListaPresente from '../components/Presentes/ModalListaPresente';
import { IMAGENS } from '../data/casamentoData';
import {
  CATEGORIAS_PRESENTES,
  PRESENTES_MOCK,
  STORAGE_KEY_PRESENTES,
} from '../data/presentesMock';
import styles from './ListaPresentesPage.module.css';

function loadInitialPresentes() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_PRESENTES);
    if (!saved) return PRESENTES_MOCK;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return PRESENTES_MOCK;

    const statusById = new Map(parsed.map((entry) => [entry.id, entry]));
    return PRESENTES_MOCK.map((base) => {
      const override = statusById.get(base.id);
      if (!override) return base;
      return {
        ...base,
        disponivel: override.disponivel,
        presenteadoPor: override.presenteadoPor || '',
        tipoEntrega: override.tipoEntrega ?? null,
      };
    });
  } catch {
    return PRESENTES_MOCK;
  }
}

export default function ListaPresentesPage() {
  const [presentes, setPresentes] = useState(loadInitialPresentes);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [busca, setBusca] = useState('');
  const [ordenacao, setOrdenacao] = useState('destaques');
  const [presenteSelecionado, setPresenteSelecionado] = useState(null);
  const [hasCustomState, setHasCustomState] = useState(() => {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY_PRESENTES));
    } catch {
      return false;
    }
  });
  const [pixToast, setPixToast] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const persistState = (nextList) => {
    try {
      const compact = nextList.map((item) => ({
        id: item.id,
        disponivel: item.disponivel,
        presenteadoPor: item.presenteadoPor,
        tipoEntrega: item.tipoEntrega,
      }));
      window.localStorage.setItem(STORAGE_KEY_PRESENTES, JSON.stringify(compact));
      setHasCustomState(true);
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  const handleConfirmarPresente = (id, { nomeConvidado, tipoEntrega }) => {
    setPresentes((prev) => {
      const updated = prev.map((item) =>
        item.id === id
          ? {
              ...item,
              disponivel: false,
              presenteadoPor: nomeConvidado,
              tipoEntrega,
            }
          : item
      );
      persistState(updated);
      return updated;
    });
  };

  const handleResetDemo = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY_PRESENTES);
    } catch {
      // Ignore storage errors
    }
    setPresentes(PRESENTES_MOCK);
    setHasCustomState(false);
  };

  const handleConfirmPix = ({ nome }) => {
    setPixToast(`Obrigado pelo carinho, ${nome}! Seu PIX foi preparado com sucesso.`);
    window.setTimeout(() => setPixToast(''), 5000);
  };

  const disponiveisCount = useMemo(
    () => presentes.filter((item) => item.disponivel).length,
    [presentes]
  );

  const presentesFiltrados = useMemo(() => {
    const query = busca.trim().toLowerCase();
    const filtered = presentes.filter((item) => {
      const matchesCat = categoriaAtiva === 'Todos' || item.categoria === categoriaAtiva;
      const matchesQuery =
        !query ||
        item.nome.toLowerCase().includes(query) ||
        item.descricao.toLowerCase().includes(query) ||
        item.categoria.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (ordenacao === 'menor-preco') {
      return [...filtered].sort((a, b) => a.valor - b.valor);
    }
    if (ordenacao === 'maior-preco') {
      return [...filtered].sort((a, b) => b.valor - a.valor);
    }
    if (ordenacao === 'disponiveis') {
      return [...filtered].sort((a, b) => Number(b.disponivel) - Number(a.disponivel));
    }
    return filtered;
  }, [presentes, categoriaAtiva, busca, ordenacao]);

  const clearFilters = () => {
    setCategoriaAtiva('Todos');
    setBusca('');
    setOrdenacao('destaques');
  };

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <section className={styles.bannerWrap} aria-label="Banner da Lista de Presentes">
          <img
            src={IMAGENS.bannerPresentes}
            alt="Laís e Eliabe à beira da água — Lista de Presentes"
            className={styles.bannerImg}
          />
        </section>

        <section className={`container ${styles.content}`}>
          <div className={styles.intro}>
            <Link to="/" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Voltar ao início</span>
            </Link>

            <h1 className={styles.title}>Lista de Presentes</h1>
            <p className={styles.subtitle}>
              Preparamos sugestões especiais para o nosso novo lar. Escolha um item para
              reservar ou contribua com um PIX no valor que preferir.
            </p>

            <div className={styles.statsRow}>
              <span className={styles.statPill}>
                <Gift size={15} aria-hidden="true" />
                <span>
                  {disponiveisCount} disponíveis de {presentes.length} itens
                </span>
              </span>

              {hasCustomState && (
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={handleResetDemo}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Restaurar lista (demo)</span>
                </button>
              )}
            </div>
          </div>

          {pixToast && (
            <div className={styles.toast} role="status">
              {pixToast}
            </div>
          )}

          <PresentePixBanner onConfirmPix={handleConfirmPix} />

          <div className={styles.toolbar}>
            <div className={styles.searchRow}>
              <div className={styles.searchWrap}>
                <Search size={17} className={styles.searchIcon} aria-hidden="true" />
                <input
                  type="search"
                  className={styles.searchInput}
                  placeholder="Buscar presente..."
                  aria-label="Buscar presente"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <select
                className={styles.sortSelect}
                aria-label="Ordenar presentes"
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
              >
                <option value="destaques">Ordenar: Destaques</option>
                <option value="disponiveis">Disponíveis primeiro</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
              </select>
            </div>

            <div className={styles.categoryScroll} role="tablist" aria-label="Categorias">
              {CATEGORIAS_PRESENTES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={categoriaAtiva === cat}
                  className={`${styles.categoryPill} ${
                    categoriaAtiva === cat ? styles.categoryActive : ''
                  }`}
                  onClick={() => setCategoriaAtiva(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {presentesFiltrados.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <Gift size={36} className={styles.emptyIcon} aria-hidden="true" />
              <h2 className={styles.emptyTitle}>Nenhum presente encontrado</h2>
              <p className={styles.emptyText}>
                Tente buscar por outro termo ou limpe os filtros para ver todos os 15 itens.
              </p>
              <button type="button" className="btnSecondary" onClick={clearFilters}>
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {presentesFiltrados.map((item) => (
                <CardPresente
                  key={item.id}
                  item={item}
                  onSelect={setPresenteSelecionado}
                />
              ))}
            </div>
          )}

          <p className={styles.mockDisclaimer}>
            Nota: os itens, valores e reservas desta página utilizam dados simulados (mockados)
            e ficam salvos apenas no navegador do dispositivo.
          </p>
        </section>
      </main>

      <Footer />

      <ModalListaPresente
        item={presenteSelecionado}
        onClose={() => setPresenteSelecionado(null)}
        onConfirmarPresente={handleConfirmarPresente}
      />
    </div>
  );
}
