// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// IA que gera foto a partir da descricao ($imagem um gato de oculos).
// API facil e boa, sem chave: Pollinations com modelo flux +
// enhance (a IA melhora o prompt sozinha) e prompt fotografico
// montado aqui pra foto sair REALISTA. Se o dono um dia pegar uma
// chave gratis da Pollinations e colocar POLLINATIONS_API_KEY no
// .env, o bot usa a API nova (gen.pollinations.ai, qualidade alta)
// e cai pra gratuita se ela falhar. A URL base continua trocavel
// com $mudarapi imagem <url>.
// Tentativas em cascata: 1024 realista -> 1024 outra seed ->
// 768 -> 512. Imagem quebrada/erro nunca e enviada.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');

function ehImagem(buf) {
  if (!buf || buf.length < 8000) return false;
  const jpeg = buf[0] === 0xFF && buf[1] === 0xD8;
  const png = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47;
  const webp = buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP';
  return jpeg || png || webp;
}
function semAcento(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
// Se a pessoa pediu um estilo desenhado, nao forca foto realista.
const ESTILOS_DESENHO = ['anime', 'manga', 'desenho', 'cartoon', 'ilustracao', 'logo',
  'pixel art', 'pixelart', '3d', 'pintura', 'tatuagem', 'figurinha', 'sticker',
  'chibi', 'aquarela', 'vetor', 'icone', 'emoji'];
const TEM_PESSOA = ['pessoa', 'homem', 'mulher', 'garoto', 'garota', 'menino', 'menina',
  'jogador', 'jogadora', 'rosto', 'retrato', 'selfie', 'crianca', 'idoso', 'idosa',
  'modelo', 'atleta', 'cantor', 'cantora', 'ator', 'atriz', 'bebe', 'familia', 'casal'];
function montarPrompt(desc) {
  const limpa = String(desc || '').replace(/\s+/g, ' ').trim().slice(0, 800);
  const base = semAcento(limpa);
  if (ESTILOS_DESENHO.some(e => base.includes(e))) {
    return limpa + ', highly detailed, sharp focus, high quality, vibrant colors';
  }
  let prompt = limpa + ', photorealistic, ultra detailed, realistic lighting, ' +
    'sharp focus, professional photography, 85mm lens, high resolution, lifelike';
  if (TEM_PESSOA.some(p => base.includes(p))) {
    prompt += ', natural skin texture, detailed eyes, realistic hands, correct anatomy';
  }
  return prompt;
}
const NEGATIVO = 'blurry, cartoon, illustration, painting, deformed, distorted hands, extra fingers, low quality, watermark, text';

async function baixar(url, headers, timeout) {
  const cabecalhos = Object.assign({ 'User-Agent': 'M4-BOT' }, headers || {});
  try {
    const r = await axios.get(url, {
      responseType: 'arraybuffer',
      timeout: timeout || 60000,
      headers: cabecalhos,
      validateStatus: () => true,
    });
    if (r.status === 200) {
      const buf = Buffer.from(r.data);
      if (ehImagem(buf)) return buf;
    } else if (r.status !== 402 && r.status !== 429) {
      return null; // erro definitivo da API: proxima tentativa da cascata
    }
  } catch (e) {
    // v2.18.50: se o axios estourou o tempo, a IA ja gastou o
    // prazo gerando — repetir a MESMA url no fetch dobrava a
    // espera. Fetch so entra em erro rapido de rede.
    if (e && (e.code === 'ECONNABORTED' || /timeout/i.test(e.message || ''))) return null;
  }
  // Reserva com fetch nativo do Node (sem depender do axios).
  if (typeof fetch !== 'function') return null;
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), timeout || 60000);
  try {
    const r = await fetch(url, { headers: cabecalhos, signal: controle.signal });
    if (r.status !== 200) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    return ehImagem(buf) ? buf : null;
  } finally {
    clearTimeout(timer);
  }
}
async function gerar(desc) {
  const prompt = montarPrompt(desc);
  const seed = () => Math.floor(Math.random() * 1000000);
  const tentativas = [];

  // API nova com chave (opcional): qualidade alta e prompt negativo.
  const chave = String(process.env.POLLINATIONS_API_KEY || '').trim();
  if (chave) {
    tentativas.push({
      url: 'https://gen.pollinations.ai/image/' + encodeURIComponent(prompt) +
        '?model=flux&width=1024&height=1024&enhance=true&quality=high&seed=' + seed() +
        '&negative_prompt=' + encodeURIComponent(NEGATIVO),
      headers: { Authorization: 'Bearer ' + chave },
      timeout: 60000,
    });
  }
  // API gratuita sem chave (a de sempre, agora realista).
  const base = String(apis.get('imagem') || 'https://image.pollinations.ai').replace(/\/+$/, '');
  const caminho = base.includes('gen.pollinations.ai') ? '/image/' : '/prompt/';
  const montar = (tamanho, enhance, texto) => base + caminho + encodeURIComponent(texto) +
    `?width=${tamanho}&height=${tamanho}&model=flux&enhance=${enhance}&nologo=true&seed=${seed()}` +
    '&negative_prompt=' + encodeURIComponent(NEGATIVO);
  tentativas.push(
    { url: montar(1024, true, prompt), timeout: 60000 },
    { url: montar(768, true, prompt), timeout: 45000 },
    { url: montar(512, false, desc), timeout: 35000 },
  );

  for (let i = 0; i < tentativas.length; i++) {
    try {
      const buf = await baixar(tentativas[i].url, tentativas[i].headers, tentativas[i].timeout);
      if (buf) return buf;
    } catch (e) { /* tenta a proxima fonte/tamanho */ }
    if (i < tentativas.length - 1) await new Promise(res => setTimeout(res, 1200));
  }
  return null;
}

module.exports = {
  name: 'imagem',
  aliases: ['gerarimagem', 'iaimagem', 'desenhar'],
  description: 'IA gera uma foto realista a partir da descricao',
  _montarPrompt: montarPrompt,
  _ehImagem: ehImagem,
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const desc = (args || []).join(' ').trim();
    if (!desc) {
      await responder(sock, jid, msg,
        '🎨 Me diz o que você quer que eu desenhe!\nExemplo: $imagem um jogador comemorando gol no estádio à noite\n\n📸 Sai foto realista. Quer desenho? Pede assim: $imagem gato em estilo anime');
      return;
    }
    await responder(sock, jid, msg, vida.espera('sua imagem realista'));
    const buf = await gerar(desc);
    if (!buf) {
      await responder(sock, jid, msg, vida.erro('gerar a imagem agora, a IA tá lotada. Tenta de novo daqui a pouco.'));
      return;
    }
    const desenhado = ESTILOS_DESENHO.some(e => semAcento(desc).includes(e));
    await sock.sendMessage(jid, {
      image: buf,
      caption: `🎨 ${desc}${desenhado ? '' : '\n📸 Foto realista gerada por IA'}`,
    }, { quoted: msg });
  },
};
