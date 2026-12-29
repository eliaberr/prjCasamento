import { useState } from 'react';
import { CheckCircle2, MessageCircle, Users, Minus, Plus, ExternalLink } from 'lucide-react';
import { CASAMENTO_INFO } from '../../data/casamentoData';
import styles from './ConfirmarPresenca.module.css';

export default function ConfirmarPresenca() {
  const [nome, setNome] = useState('');
  const [lado, setLado] = useState('da Noiva');
  const [acompanhantes, setAcompanhantes] = useState(1);
  const [mensagem, setMensagem] = useState('');
  const [confirmadoUrl, setConfirmadoUrl] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const nomeLimpo = nome.trim();
    if (!nomeLimpo) return;

    const textoPessoas =
      acompanhantes === 1 ? '1 pessoa (somente eu)' : `${acompanhantes} pessoas no total`;
    const recadoExtra = mensagem.trim() ? `\nRecado: ${mensagem.trim()}` : '';

    const textoWhatsapp = `Olá! Meu nome é *${nomeLimpo}*. Quero confirmar a minha presença no casamento da Laís e Eliabe. Sou convidado(a) *${lado}* (${textoPessoas}).${recadoExtra}`;
    const url = `https://wa.me/${CASAMENTO_INFO.whatsappConfirmacao}?text=${encodeURIComponent(
      textoWhatsapp
    )}`;

    setConfirmadoUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="confirmarPresenca"
      className={styles.section}
      aria-labelledby="rsvp-titulo"
    >
      <div className="container">
        <div className={styles.card}>
          <div className={styles.header}>
            <span className={styles.kicker}>RSVP</span>
            <h2 id="rsvp-titulo" className={styles.title}>
              Confirme sua Presença
            </h2>
            <p className={styles.subtitle}>
              Ficaremos imensamente felizes em compartilhar esse dia especial com você.
              Preencha seus dados para enviar a confirmação pelo WhatsApp.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="rsvp-nome" className={styles.label}>
                Seu nome completo
              </label>
              <input
                id="rsvp-nome"
                type="text"
                className={styles.input}
                placeholder="Ex.: Maria Oliveira"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <fieldset className={styles.fieldset}>
              <legend className={styles.label}>Você é convidado(a) de:</legend>
              <div className={styles.radioGrid}>
                <label
                  className={`${styles.radioCard} ${lado === 'da Noiva' ? styles.radioActive : ''}`}
                >
                  <input
                    type="radio"
                    name="lado"
                    value="da Noiva"
                    checked={lado === 'da Noiva'}
                    onChange={(e) => setLado(e.target.value)}
                  />
                  <span className={styles.radioTitle}>Laís</span>
                  <span className={styles.radioHint}>Lado da Noiva</span>
                </label>

                <label
                  className={`${styles.radioCard} ${lado === 'do Noivo' ? styles.radioActive : ''}`}
                >
                  <input
                    type="radio"
                    name="lado"
                    value="do Noivo"
                    checked={lado === 'do Noivo'}
                    onChange={(e) => setLado(e.target.value)}
                  />
                  <span className={styles.radioTitle}>Eliabe</span>
                  <span className={styles.radioHint}>Lado do Noivo</span>
                </label>
              </div>
            </fieldset>

            <div className={styles.field}>
              <span className={styles.label}>Número de pessoas confirmando</span>
              <div className={styles.stepper}>
                <Users size={18} className={styles.stepperIcon} aria-hidden="true" />
                <button
                  type="button"
                  className={styles.stepBtn}
                  onClick={() => setAcompanhantes((n) => Math.max(1, n - 1))}
                  disabled={acompanhantes <= 1}
                  aria-label="Diminuir número de pessoas"
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span className={styles.stepValue}>
                  {acompanhantes} {acompanhantes === 1 ? 'pessoa' : 'pessoas'}
                </span>
                <button
                  type="button"
                  className={styles.stepBtn}
                  onClick={() => setAcompanhantes((n) => Math.min(6, n + 1))}
                  disabled={acompanhantes >= 6}
                  aria-label="Aumentar número de pessoas"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="rsvp-mensagem" className={styles.label}>
                Recado para os noivos <span className={styles.optional}>(opcional)</span>
              </label>
              <textarea
                id="rsvp-mensagem"
                rows={3}
                className={styles.textarea}
                placeholder="Deixe uma mensagem carinhosa para Laís e Eliabe..."
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
              />
            </div>

            <button type="submit" className={`btnPrimary ${styles.submitBtn}`}>
              <MessageCircle size={18} aria-hidden="true" />
              <span>Confirmar via WhatsApp</span>
            </button>
          </form>

          {confirmadoUrl && (
            <div className={styles.successBanner} role="status">
              <CheckCircle2 size={20} className={styles.successIcon} aria-hidden="true" />
              <div>
                <p className={styles.successTitle}>
                  Obrigado, {nome.trim()}! Sua mensagem está pronta.
                </p>
                <p className={styles.successText}>
                  Caso o WhatsApp não tenha aberto automaticamente,{' '}
                  <a
                    href={confirmadoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.fallbackLink}
                  >
                    clique aqui para enviar <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
