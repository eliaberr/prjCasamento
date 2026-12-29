import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { CASAMENTO_INFO } from '../../data/casamentoData';
import { padTwo } from '../../utils/formatters';
import styles from './Contagem.module.css';

function computeTimeDiff(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const isPast = nowMs >= targetMs;
  const diffMs = Math.abs(targetMs - nowMs);

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  return {
    isPast,
    dias: Math.floor(diffMs / day),
    horas: Math.floor((diffMs % day) / hour),
    minutos: Math.floor((diffMs % hour) / minute),
    segundos: Math.floor((diffMs % minute) / second),
  };
}

export default function Contagem() {
  const [tempo, setTempo] = useState(() => computeTimeDiff(CASAMENTO_INFO.dataISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTempo(computeTimeDiff(CASAMENTO_INFO.dataISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: tempo.dias === 1 ? 'Dia' : 'Dias', value: String(tempo.dias) },
    { label: tempo.horas === 1 ? 'Hora' : 'Horas', value: padTwo(tempo.horas) },
    { label: tempo.minutos === 1 ? 'Minuto' : 'Minutos', value: padTwo(tempo.minutos) },
    { label: tempo.segundos === 1 ? 'Segundo' : 'Segundos', value: padTwo(tempo.segundos) },
  ];

  return (
    <section className={styles.section} aria-labelledby="contagem-titulo">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.eyebrow}>
            <span className={styles.line} aria-hidden="true" />
            <Heart size={15} className={styles.heartIcon} aria-hidden="true" />
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="contagem-titulo" className={styles.title}>
            {tempo.isPast ? 'Celebrando Nosso Amor' : 'O Grande Dia Está Chegando'}
          </h2>
          <p className={styles.subtitle}>
            {tempo.isPast
              ? `Desde ${CASAMENTO_INFO.dataFormatada} • Nosso para sempre`
              : `${CASAMENTO_INFO.dataFormatada} às ${CASAMENTO_INFO.horario} • ${CASAMENTO_INFO.localNome}`}
          </p>

          <div className={styles.grid} role="timer" aria-live="off">
            {units.map((unit) => (
              <div className={styles.tile} key={unit.label}>
                <span className={styles.number}>{unit.value}</span>
                <span className={styles.label}>{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
