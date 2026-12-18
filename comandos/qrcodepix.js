// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $qrcodepix <chave> [valor] [nome]: gera Pix copia e cola + QR Code.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const apis = require('../utils/apis');
function campo(id, valor) { return id + String(valor.length).padStart(2, '0') + valor; }
function crc16(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    crc &= 0xFFFF;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
function limparNome(s, max) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().toUpperCase().slice(0, max) || 'RECEBEDOR';
}
module.exports = { name: 'qrcodepix', aliases: ['gerarpix','pixqrcode','cobrarpix'], description: 'Gera Pix copia e cola + QR: $qrcodepix <chave> [valor] [nome]',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const chave = (args[0] || '').trim();
  if (!chave) { await responder(sock, jid, msg, '💸 *QR CODE PIX*\n━━━━━━━━━━━━━━━\nUse: $qrcodepix <chave> [valor] [seu nome]\nEx: $qrcodepix sua-chave@email.com 25,50 Maria\n\nA chave pode ser e-mail, CPF/CNPJ, telefone (+55...) ou chave aleatória.'); return; }
  let valor = null;
  let resto = args.slice(1);
  if (resto[0] && /^[\d.,]+$/.test(resto[0])) {
    valor = parseFloat(resto[0].replace(/\./g, '').replace(',', '.'));
    if (!(valor > 0)) valor = null;
    resto = resto.slice(1);
  }
  const nome = limparNome(resto.join(' ') || msg.pushName || 'RECEBEDOR', 25);
  const conta = campo('00', 'BR.GOV.BCB.PIX') + campo('01', chave);
  let payload = campo('00', '01') + campo('26', conta) + campo('52', '0000') + campo('53', '986');
  if (valor) payload += campo('54', valor.toFixed(2));
  payload += campo('58', 'BR') + campo('59', nome) + campo('60', 'BRASIL') + campo('62', campo('05', '***'));
  payload += '6304' + crc16(payload + '6304');
  const valorTxt = valor ? 'R$ ' + valor.toFixed(2).replace('.', ',') : 'valor livre (quem paga escolhe)';
  const legenda = `💸 *PIX GERADO*\n━━━━━━━━━━━━━━━\n👤 Recebedor: ${nome}\n🔑 Chave: ${chave}\n💰 Valor: ${valorTxt}\n━━━━━━━━━━━━━━━\nCopia e cola (manda pra pessoa colar no banco):\n${payload}`;
  try {
    const qr = `${apis.get('qrcode')}/v1/create-qr-code/?size=400x400&data=` + encodeURIComponent(payload);
    await sock.sendMessage(jid, { image: { url: qr }, caption: legenda }, { quoted: msg });
  } catch (e) {
    await responder(sock, jid, msg, legenda + '\n\n(O QR Code em imagem falhou agora, mas o copia e cola funciona.)');
  }
 } };
