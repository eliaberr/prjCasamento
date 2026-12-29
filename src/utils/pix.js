function stripDiacritics(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '')
    .trim();
}

function formatTLV(id, value) {
  const str = String(value);
  const len = String(str.length).padStart(2, '0');
  return `${id}${len}${str}`;
}

function computeCRC16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Generates an EMVCo static PIX BR Code string (pure JavaScript, no Node Buffer required).
 */
export function generateStaticPix({
  pixKey,
  merchantName,
  merchantCity,
  amount,
  description = '',
  txid = '***',
}) {
  const cleanKey = String(pixKey || '').trim();
  const cleanName = stripDiacritics(merchantName).slice(0, 25) || 'NOIVOS';
  const cleanCity = stripDiacritics(merchantCity).slice(0, 15) || 'BRASIL';
  const cleanDesc = stripDiacritics(description).slice(0, 50);
  const cleanTxid =
    stripDiacritics(txid).replace(/\s+/g, '').slice(0, 25) || '***';

  const gui = formatTLV('00', 'br.gov.bcb.pix');
  const keyField = formatTLV('01', cleanKey);
  const descField = cleanDesc ? formatTLV('02', cleanDesc) : '';
  const merchantAccountInfo = formatTLV('26', `${gui}${keyField}${descField}`);

  const fields = [
    formatTLV('00', '01'),
    merchantAccountInfo,
    formatTLV('52', '0000'),
    formatTLV('53', '986'),
  ];

  const numericAmount = Number(amount);
  if (Number.isFinite(numericAmount) && numericAmount > 0) {
    fields.push(formatTLV('54', numericAmount.toFixed(2)));
  }

  fields.push(
    formatTLV('58', 'BR'),
    formatTLV('59', cleanName),
    formatTLV('60', cleanCity),
    formatTLV('62', formatTLV('05', cleanTxid))
  );

  const payloadWithoutCRC = `${fields.join('')}6304`;
  const crc = computeCRC16(payloadWithoutCRC);
  return `${payloadWithoutCRC}${crc}`;
}
