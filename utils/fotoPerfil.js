// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Foto de perfil de uma pessoa (perfil/bem-vindo). Se a pessoa não
// tiver foto ou ela for privada, gera a imagem padrão estilo
// WhatsApp (silhueta cinza) em PNG, sem depender de arquivo/API.
const zlib = require('zlib');
const { normalizarJid } = require('./identidade');
let padraoCache = null;
function crc32(buf) {
  let tabela = crc32.tabela;
  if (!tabela) {
    tabela = crc32.tabela = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      tabela[n] = c >>> 0;
    }
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) crc = tabela[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function chunk(tipo, dados) {
  const len = Buffer.alloc(4); len.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo, 'ascii'), dados]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([len, corpo, crc]);
}
// PNG 256x256: fundo cinza claro, cabeça e ombros em cinza médio,
// igual ao avatar padrão de quem não tem foto.
function fotoPadrao() {
  if (padraoCache) return padraoCache;
  const W = 256, H = 256;
  const bruto = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    const linha = y * (1 + W * 3);
    bruto[linha] = 0; // filtro none
    for (let x = 0; x < W; x++) {
      const dx = x - 128, dyCabeca = y - 96, dyOmbros = y - 252;
      const cabeca = dx * dx + dyCabeca * dyCabeca <= 46 * 46;
      const ombros = (dx * dx) / (92 * 92) + (dyOmbros * dyOmbros) / (78 * 78) <= 1;
      const [r, g, b] = cabeca || ombros ? [168, 178, 186] : [223, 229, 233];
      const i = linha + 1 + x * 3;
      bruto[i] = r; bruto[i + 1] = g; bruto[i + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8 bits, RGB
  padraoCache = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(bruto, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  return padraoCache;
}
// Tenta a foto real em cada ID (telefone/LID); sem foto, padrão.
// Devolve { image: url|Buffer, padrao: boolean } pronto pra enviar.
async function obterFoto(sock, ids) {
  const lista = [...new Set((Array.isArray(ids) ? ids : [ids]).map(normalizarJid).filter(Boolean))];
  if (sock && typeof sock.profilePictureUrl === 'function') {
    for (const id of lista) {
      try {
        const url = await sock.profilePictureUrl(id, 'image');
        if (url) return { image: { url }, padrao: false };
      } catch (e) { /* sem foto/privada: tenta o próximo ID */ }
    }
  }
  return { image: fotoPadrao(), padrao: true };
}
module.exports = { obterFoto, fotoPadrao };
