import { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  QrCode,
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { CASAMENTO_INFO, IMAGENS } from '../../data/casamentoData';
import { formatBRL, formatPhoneBR, parseBRLInput } from '../../utils/formatters';
import { generateStaticPix } from '../../utils/pix';
import styles from './ModalPresente.module.css';

const PRESET_VALUES = [50, 100, 200, 500];

export default function ModalPresentePix({ isOpen, onClose, onConfirmPix }) {
  const [step, setStep] = useState('valor'); // 'valor' | 'dados' | 'pix'
  const [rawValue, setRawValue] = useState('100');
  const [error, setError] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [copied, setCopied] = useState(false);

  const numericAmount = parseBRLInput(rawValue);

  useEffect(() => {
    if (!isOpen) return;
    setStep('valor');
    setRawValue('100');
    setError('');
    setNome('');
    setTelefone('');
    setMensagem('');
    setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const brCode = useMemo(() => {
    if (numericAmount <= 0) return '';
    return generateStaticPix({
      pixKey: CASAMENTO_INFO.pix.pixKey,
      merchantName: CASAMENTO_INFO.pix.merchantName,
      merchantCity: CASAMENTO_INFO.pix.merchantCity,
      amount: numericAmount,
      description: 'Presente Casamento Lais e Eliabe',
      txid: 'PIXLAISELIABE',
    });
  }, [numericAmount]);

  if (!isOpen) return null;

  const handleAdvanceValue = (e) => {
    e.preventDefault();
    if (numericAmount < 1) {
      setError('Por favor, informe um valor válido a partir de R$ 1,00.');
      return;
    }
    setError('');
    setStep('dados');
  };

  const handleSubmitDados = (e) => {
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
    if (onConfirmPix) {
      onConfirmPix({
        nome: nome.trim(),
        telefone,
        valor: numericAmount,
        mensagem: mensagem.trim(),
      });
    }
    setStep('pix');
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
        aria-labelledby="modal-pix-title"
      >
        <div className={styles.header}>
          <h2 id="modal-pix-title" className={styles.title}>
            Presentear com PIX
          </h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar janela de PIX"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.pixLogoHeader}>
            <img src={IMAGENS.pixLogo} alt="Pix" className={styles.pixLogo} />
          </div>

          {step === 'valor' && (
            <form className={styles.form} onSubmit={handleAdvanceValue}>
              <p className={styles.stepHeading}>Escolha ou digite o valor do presente</p>

              <div className={styles.presetGrid}>
                {PRESET_VALUES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.presetBtn} ${
                      Math.abs(numericAmount - preset) < 0.01 ? styles.presetActive : ''
                    }`}
                    onClick={() => {
                      setRawValue(String(preset));
                      setError('');
                    }}
                  >
                    {formatBRL(preset)}
                  </button>
                ))}
              </div>

              <div className={styles.field}>
                <label htmlFor="pix-valor-custom" className={styles.label}>
                  Outro valor (R$)
                </label>
                <input
                  id="pix-valor-custom"
                  type="text"
                  inputMode="decimal"
                  className={styles.input}
                  placeholder="Ex.: 150,00"
                  value={rawValue}
                  onChange={(e) => {
                    setRawValue(e.target.value);
                    setError('');
                  }}
                />
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

              <button type="submit" className="btnPrimary">
                <QrCode size={17} aria-hidden="true" />
                <span>
                  Avançar {numericAmount >= 1 ? `com ${formatBRL(numericAmount)}` : ''}
                </span>
              </button>
            </form>
          )}

          {step === 'dados' && (
            <form className={styles.form} onSubmit={handleSubmitDados}>
              <p className={styles.stepHeading}>
                Valor escolhido: <strong>{formatBRL(numericAmount)}</strong>
              </p>

              <div className={styles.field}>
                <label htmlFor="pix-nome" className={styles.label}>
                  Seu nome
                </label>
                <input
                  id="pix-nome"
                  type="text"
                  className={styles.input}
                  placeholder="Ex.: João Silva"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    setError('');
                  }}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="pix-tel" className={styles.label}>
                  Seu telefone (com DDD)
                </label>
                <input
                  id="pix-tel"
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
                <label htmlFor="pix-msg" className={styles.label}>
                  Mensagem para os noivos <span className={styles.optional}>(opcional)</span>
                </label>
                <textarea
                  id="pix-msg"
                  rows={2}
                  className={styles.textarea}
                  placeholder="Que Deus abençoe essa nova etapa!"
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                />
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

              <button type="submit" className="btnPrimary">
                Gerar QR Code PIX
              </button>
            </form>
          )}

          {step === 'pix' && (
            <div className={styles.successBlock}>
              <div className={styles.successBadge}>
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h3 className={styles.successTitle}>Muito obrigado, {nome.trim()}!</h3>
              <p className={styles.successDesc}>
                Escaneie o QR Code abaixo no aplicativo do seu banco ou copie o código PIX no
                valor de <strong>{formatBRL(numericAmount)}</strong>.
              </p>

              <div className={styles.qrCard}>
                <QRCode value={brCode} size={184} />
              </div>

              <div className={styles.pixCodeBox} aria-label="Código PIX Copia e Cola">
                {brCode}
              </div>

              <button type="button" className="btnPrimary" onClick={handleCopy}>
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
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

              <div className={styles.infoNote}>
                Este é um registro demonstrativo (dados mockados localmente). O QR Code é
                gerado em tempo real no padrão oficial PIX estático.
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
                setStep('valor');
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
