import { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowLeft,
  Gift,
  ShoppingBag,
  QrCode,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { CASAMENTO_INFO } from '../../data/casamentoData';
import { formatBRL, formatPhoneBR } from '../../utils/formatters';
import { generateStaticPix } from '../../utils/pix';
import GiftArtwork from './GiftArtwork';
import styles from './ModalPresente.module.css';

const ENTREGA_OPCOES = [
  {
    id: 1,
    titulo: 'Levar no dia do casamento',
    descricao: 'Entregue pessoalmente no Bellas Festas no grande dia.',
    Icon: Gift,
  },
  {
    id: 2,
    titulo: 'Comprar online',
    descricao: 'Abrimos uma sugestão de loja para você comprar e enviar.',
    Icon: ShoppingBag,
  },
  {
    id: 3,
    titulo: 'Presentear via PIX',
    descricao: 'Gere o QR Code com o valor exato deste presente.',
    Icon: QrCode,
  },
];

export default function ModalListaPresente({ item, onClose, onConfirmarPresente }) {
  const [step, setStep] = useState('escolha'); // 'escolha' | 'dados' | 'confirmado'
  const [tipoEntrega, setTipoEntrega] = useState(null);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const itemId = item?.id ?? null;

  useEffect(() => {
    if (itemId === null) return;
    setStep('escolha');
    setTipoEntrega(null);
    setNome('');
    setTelefone('');
    setMensagem('');
    setError('');
    setCopied(false);
  }, [itemId]);

  useEffect(() => {
    if (itemId === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [itemId, onClose]);

  const brCode = useMemo(() => {
    if (!item) return '';
    return generateStaticPix({
      pixKey: CASAMENTO_INFO.pix.pixKey,
      merchantName: CASAMENTO_INFO.pix.merchantName,
      merchantCity: CASAMENTO_INFO.pix.merchantCity,
      amount: item.valor,
      description: `Presente ${item.nome}`.slice(0, 48),
      txid: `PRESENTE${item.id}`,
    });
  }, [item]);

  if (!item) return null;

  const handleSelectOption = (optionId) => {
    setTipoEntrega(optionId);
    setError('');
    setStep('dados');
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!nome.trim()) {
      setError('Por favor, informe seu nome.');
      return;
    }
    if (telefone.replace(/\D/g, '').length < 10) {
      setError('Por favor, informe um telefone válido com DDD.');
      return;
    }
    setError('');
    onConfirmarPresente(item.id, {
      nomeConvidado: nome.trim(),
      telefone,
      tipoEntrega,
      mensagem: mensagem.trim(),
    });
    setStep('confirmado');
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(brCode);
      } else {
        const temp = document.createElement('textarea');
        temp.value = brCode;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-presente-title"
      >
        <div className={styles.header}>
          <h2 id="modal-presente-title" className={styles.title}>
            {step === 'confirmado' ? 'Presente Confirmado' : 'Escolher Presente'}
          </h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar janela do presente"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.summaryBox}>
            <GiftArtwork item={item} compact />
            <div className={styles.summaryInfo}>
              <h3 className={styles.summaryName}>{item.nome}</h3>
              <p className={styles.summaryMeta}>
                Preferência: {item.corDePreferencia}
              </p>
              <p className={styles.summaryPrice}>{formatBRL(item.valor)}</p>
            </div>
          </div>

          {step === 'escolha' && (
            <>
              <p className={styles.stepHeading}>Como você prefere presentear?</p>
              <div className={styles.optionList}>
                {ENTREGA_OPCOES.map(({ id, titulo, descricao, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className={styles.optionCard}
                    onClick={() => handleSelectOption(id)}
                  >
                    <span className={styles.optionIcon}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className={styles.optionText}>
                      <span className={styles.optionTitle}>{titulo}</span>
                      <span className={styles.optionDesc}>{descricao}</span>
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 'dados' && (
            <form className={styles.form} onSubmit={handleConfirm}>
              <p className={styles.stepHeading}>
                Seus dados para reservar este presente
              </p>

              <div className={styles.field}>
                <label htmlFor="gift-nome" className={styles.label}>
                  Seu nome
                </label>
                <input
                  id="gift-nome"
                  type="text"
                  className={styles.input}
                  placeholder="Ex.: Ana Paula"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    setError('');
                  }}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="gift-tel" className={styles.label}>
                  Seu telefone (com DDD)
                </label>
                <input
                  id="gift-tel"
                  type="tel"
                  className={styles.input}
                  placeholder="(11) 99999-9999"
                  value={telefone}
                  onChange={(e) => {
                    setTelefone(formatPhoneBR(e.target.value));
                    setError('');
                  }}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="gift-msg" className={styles.label}>
                  Recado para os noivos <span className={styles.optional}>(opcional)</span>
                </label>
                <textarea
                  id="gift-msg"
                  rows={2}
                  className={styles.textarea}
                  placeholder="Escreva uma mensagem especial..."
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                />
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

              <button type="submit" className="btnPrimary">
                Confirmar Presente
              </button>
            </form>
          )}

          {step === 'confirmado' && (
            <div className={styles.successBlock}>
              <div className={styles.successBadge}>
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h3 className={styles.successTitle}>Muito obrigado, {nome.trim()}!</h3>

              {tipoEntrega === 1 && (
                <>
                  <p className={styles.successDesc}>
                    Seu presente foi reservado com carinho. Você pode levá-lo no dia do
                    casamento para entregá-lo pessoalmente.
                  </p>
                  <div className={styles.infoNote}>
                    <strong>
                      <MapPin size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} />{' '}
                      {CASAMENTO_INFO.localNome}
                    </strong>
                    <br />
                    {CASAMENTO_INFO.dataFormatada} às {CASAMENTO_INFO.horario}
                    <br />
                    {CASAMENTO_INFO.endereco}
                  </div>
                </>
              )}

              {tipoEntrega === 2 && (
                <>
                  <p className={styles.successDesc}>
                    Seu presente foi reservado! Clique no botão abaixo para ver opções de
                    compra online. Depois, é só levar no dia do evento ou combinar a entrega
                    com os noivos.
                  </p>
                  <a
                    href={item.linkCompra}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btnPrimary"
                  >
                    <ShoppingBag size={17} aria-hidden="true" />
                    <span>Ir para a loja online</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </>
              )}

              {tipoEntrega === 3 && (
                <>
                  <p className={styles.successDesc}>
                    Escaneie o QR Code abaixo no app do seu banco ou copie o código PIX no
                    valor de <strong>{formatBRL(item.valor)}</strong>.
                  </p>
                  <div className={styles.qrCard}>
                    <QRCode value={brCode} size={176} />
                  </div>
                  <div className={styles.pixCodeBox} aria-label="Código PIX Copia e Cola">
                    {brCode}
                  </div>
                  <button type="button" className="btnPrimary" onClick={handleCopy}>
                    {copied ? (
                      <Check size={17} aria-hidden="true" />
                    ) : (
                      <Copy size={17} aria-hidden="true" />
                    )}
                    <span>{copied ? 'Código copiado!' : 'Copiar código PIX'}</span>
                  </button>
                  {copied && (
                    <p className={styles.copiedHint} role="status">
                      Código PIX copiado para a área de transferência.
                    </p>
                  )}
                  <p className={styles.pixMeta}>
                    Chave PIX: <strong>{CASAMENTO_INFO.pix.pixKey}</strong> •{' '}
                    {CASAMENTO_INFO.pix.merchantName}
                  </p>
                </>
              )}

              <div className={styles.infoNote}>
                Caso deseje alterar a forma de entrega ou trocar o presente, basta entrar em
                contato diretamente com os noivos.
              </div>
            </div>
          )}
        </div>

        <div className={`${styles.footer} ${step === 'dados' ? styles.footerBetween : ''}`}>
          {step === 'dados' && (
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => {
                setError('');
                setStep('escolha');
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Voltar</span>
            </button>
          )}
          <button type="button" className="btnSecondary" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
