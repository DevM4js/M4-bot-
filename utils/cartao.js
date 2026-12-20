// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Cartão de boas-vindas/saída gerado na hora pra cada pessoa:
// fundo pesado de rua (parede de graffiti, rua à noite ou caveira
// com correntes) + painel preto translúcido + foto de perfil em
// círculo grande com borda grossa branca/vermelha + nome, grupo e
// quantia de membros. Preto/branco/vermelho só, nada fofo.
// Composição com ffmpeg (já usado pelo bot inteiro e presente no
// Termux); painel/máscara/anel são PNGs RGBA desenhados aqui mesmo,
// sem dependência nova. Se qualquer etapa falhar, quem chama cai
// pro banner fixo — bem-vindo nunca deixa de sair.
const fs = require('fs');
const crypto = require('crypto');
const os = require('os');
const path = require('path');
const zlib = require('zlib');
const { execFile } = require('child_process');
const { promisify } = require('util');
const execFileAsync = promisify(execFile);

const W = 1280, H = 720;
const FOTO_D = 280;              // diâmetro da foto no cartão
const FOTO_Y = 112;              // topo da foto
const FONTES = [
  '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
  '/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans-Bold.ttf',
  '/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans.ttf',
  '/data/data/com.termux/files/usr/share/fonts/NotoSans-Bold.ttf',
  '/data/data/com.termux/files/usr/share/fonts/TTF/NotoSans-Bold.ttf',
];
let fonteCache; // undefined = ainda nao procurou; null = nao achou
function fonte() {
  if (fonteCache !== undefined) return fonteCache;
  fonteCache = FONTES.find(f => { try { return fs.existsSync(f); } catch (e) { return false; } }) || null;
  if (fonteCache) return fonteCache;
  // v2.18.51: no Termux a fonte pode estar em outra pasta/nome
  // (sem DejaVu instalado, o cartao inteiro falhava com "sem fonte"
  // e o erro aparecia no terminal a cada entrada/saida). Varre as
  // pastas de fonte conhecidas atras de qualquer TTF/OTF legivel,
  // preferindo negrito de familia comum.
  const dirs = [
    '/data/data/com.termux/files/usr/share/fonts/TTF',
    '/data/data/com.termux/files/usr/share/fonts',
    '/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/truetype/liberation',
    '/usr/share/fonts/truetype/noto', '/usr/share/fonts/TTF', '/usr/share/fonts',
  ];
  const candidatos = [];
  for (const dir of dirs) {
    let nomes = [];
    try { nomes = fs.readdirSync(dir); } catch (e) { continue; }
    for (const nome of nomes) {
      if (!/\.(ttf|otf)$/i.test(nome)) continue;
      let pontos = 0;
      if (/bold/i.test(nome)) pontos += 4;
      if (/dejavu|liberation|notosans|roboto|opensans|ubuntu/i.test(nome)) pontos += 3;
      if (/mono|serif|italic|thin|light|condensed/i.test(nome)) pontos -= 2;
      candidatos.push({ caminho: path.join(dir, nome), pontos });
    }
    if (candidatos.length) break;
  }
  candidatos.sort((a, b) => b.pontos - a.pontos);
  fonteCache = candidatos.length ? candidatos[0].caminho : null;
  return fonteCache;
}

// ── PNG RGBA mínimo (mesmo espírito do utils/fotoPerfil) ──
function crc32(buf) {
  let t = crc32.t;
  if (!t) { t = crc32.t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) crc = t[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function chunk(tipo, dados) {
  const len = Buffer.alloc(4); len.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo, 'ascii'), dados]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([len, corpo, crc]);
}
function pngRGBA(w, h, pintar) {
  const bruto = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) {
    const linha = y * (1 + w * 4); bruto[linha] = 0;
    for (let x = 0; x < w; x++) {
      const c = pintar(x, y); if (!c) continue;
      const i = linha + 1 + x * 4;
      bruto[i] = c[0]; bruto[i + 1] = c[1]; bruto[i + 2] = c[2]; bruto[i + 3] = c[3];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6; // RGBA
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(bruto, { level: 6 })), chunk('IEND', Buffer.alloc(0))]);
}
// Painel escuro translúcido de cantos arredondados + sombra e anel
// branco em volta do círculo da foto + fio decorativo sob o nome.
const ACENTOS = { 1: [220, 20, 20], 2: [220, 20, 20], 3: [220, 20, 20], saida: [220, 20, 20] }; // vermelho sangue, sem neon
const overlayCache = {};
function overlayPng(acento) {
  const chave = acento.join(',');
  if (overlayCache[chave]) return overlayCache[chave];
  const cx = W / 2, cy = FOTO_Y + FOTO_D / 2, r = FOTO_D / 2;
  const px = 56, py = 44, pw = W - px * 2, ph = H - py * 2, pr = 40;
  const dentroPainel = (x, y) => {
    if (x < px || x >= px + pw || y < py || y >= py + ph) return 0;
    const qx = Math.max(px + pr - x, x - (px + pw - pr - 1), 0);
    const qy = Math.max(py + pr - y, y - (py + ph - pr - 1), 0);
    const d = Math.sqrt(qx * qx + qy * qy);
    return d <= pr ? 1 : 0;
  };
  overlayCache[chave] = pngRGBA(W, H, (x, y) => {
    const dFoto = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
    if (dFoto >= r && dFoto <= r + 6) return [245, 245, 245, 255];           // borda branca grossa
    if (dFoto > r + 6 && dFoto <= r + 12) return [...acento, 255];           // faixa vermelha
    if (dFoto > r + 12 && dFoto <= r + 24) return [0, 0, 0, 140];            // sombra pesada
    if (y >= 474 && y <= 478 && x >= cx - 170 && x <= cx + 170) return [...acento, 255]; // risco vermelho
    if (dentroPainel(x, y)) {
      const borda = x < px + 2 || x >= px + pw - 2 || y < py + 2 || y >= py + ph - 2;
      return borda ? [245, 245, 245, 70] : [0, 0, 0, 120];                       // painel preto
    }
    return null;
  });
  return overlayCache[chave];
}
// Máscara circular (branco = foto aparece) com borda suavizada.
let mascaraCache = null;
function mascaraPng() {
  if (mascaraCache) return mascaraCache;
  const c = FOTO_D / 2;
  mascaraCache = pngRGBA(FOTO_D, FOTO_D, (x, y) => {
    const d = Math.sqrt((x - c + 0.5) ** 2 + (y - c + 0.5) ** 2);
    const a = d <= c - 1.5 ? 255 : d >= c ? 0 : Math.round(255 * (c - d) / 1.5);
    return [a, a, a, 255]; // alphamerge le o brilho da mascara
  });
  return mascaraCache;
}
// Avatar "sem foto": silhueta preta em círculo cinza escuro.
let semFotoCache = null;
function avatarSemFoto() {
  if (semFotoCache) return semFotoCache;
  const S = 520, cx = S / 2;
  semFotoCache = pngRGBA(S, S, (x, y) => {
    const t = y / S;
    let cor = [Math.round(64 - 30 * t), Math.round(64 - 30 * t), Math.round(64 - 30 * t), 255];
    const cabeca = (x - cx) ** 2 + (y - 205) ** 2 <= 88 ** 2;
    const ombros = ((x - cx) ** 2) / (168 ** 2) + ((y - 520) ** 2) / (190 ** 2) <= 1;
    if (cabeca || ombros) cor = [8, 8, 8, 255];
    return cor;
  });
  return semFotoCache;
}
// O JPG pode não ter vindo na atualização ($atualizar baixa do
// GitHub, que não carrega binário no snapshot): a arte viaja
// embutida em base64 (utils/fundos.js) e é materializada em
// assets/ aqui, na primeira vez que o fundo é pedido. Se o arquivo
// já existe mas é de uma arte antiga (hash diferente), troca.
function materializarFundo(arquivo, destino) {
  // Devolve o caminho de um fundo legivel e integro, ou null.
  // v2.18.51: antes a falha era silenciosa e o cartao morria com
  // "fundo nao encontrado" (erro no Termux a cada entrada). Agora,
  // se assets/ nao aceita escrita (atualizacao/permissao), a arte
  // materializa numa pasta temporaria e o cartao sai do mesmo jeito.
  try {
    const embutido = require('./fundos')[arquivo];
    if (!embutido || !embutido.base64) return null;
    const integro = (caminho) => {
      try {
        if (!fs.existsSync(caminho) || !fs.statSync(caminho).size) return false;
        if (!embutido.sha256) return true;
        return crypto.createHash('sha256').update(fs.readFileSync(caminho)).digest('hex') === embutido.sha256;
      } catch (e) { return false; }
    };
    if (integro(destino)) return destino;
    const buf = Buffer.from(embutido.base64, 'base64');
    for (const alvo of [destino, path.join(os.tmpdir(), 'm4-fundos', arquivo)]) {
      try {
        fs.mkdirSync(path.dirname(alvo), { recursive: true });
        fs.writeFileSync(alvo, buf);
        if (integro(alvo)) return alvo;
      } catch (e) { /* tenta o proximo destino */ }
    }
    return null;
  } catch (e) { return null; }
}
function fundoPath(tipo, n) {
  const modelo = [1, 2, 3].includes(Number(n)) ? Number(n) : 1;
  // Saída modelo 1 tem arte própria (rua vazia à noite); 2/3
  // reaproveitam as artes do bem-vindo.
  const arquivo = tipo === 'saida' && modelo === 1 ? 'saida-1.jpg' : `bemvindo-${modelo}.jpg`;
  const destino = path.join(__dirname, '../assets', arquivo);
  return materializarFundo(arquivo, destino) || destino;
}
// Nome com fonte estilizada (𝕸𝖚𝖓𝖉𝖔, Ｍ４, 𝒩𝒶𝓂𝑒, Ⓐ) não existe na
// fonte do Termux: sem normalizar, o drawtext mostra quadradinho
// ou some com a letra. NFKC converte blocos matemáticos, fullwidth
// e circulados pra letra normal; o mapa cobre small-caps (ᴍᴜɴᴅᴏ),
// que o NFKC não converte. Depois só fica o que a fonte tem
// (latino + acentos + pontuação básica): emoji, símbolo e outra
// escrita saem sem deixar quadradinho. A legenda do WhatsApp usa
// o nome original; só o cartão usa esta versão limpa.
const SMALL_CAPS = { 'ᴀ':'A','ʙ':'B','ᴄ':'C','ᴅ':'D','ᴇ':'E','ꜰ':'F','ɢ':'G','ʜ':'H','ɪ':'I','ᴊ':'J','ᴋ':'K','ʟ':'L','ᴍ':'M','ɴ':'N','ᴏ':'O','ᴘ':'P','ꞯ':'Q','ʀ':'R','ꜱ':'S','ᴛ':'T','ᴜ':'U','ᴠ':'V','ᴡ':'W','ʏ':'Y','ᴢ':'Z','æ':'AE','ᴁ':'AE','ɐ':'A','ɑ':'A','ɔ':'C','ə':'E','ɛ':'E','ɜ':'E','ɟ':'J','ɡ':'G','ɢ':'G','ɨ':'I','ɩ':'I','ɯ':'M','ɰ':'M','ɵ':'O','ɶ':'OE','ɷ':'O','ɸ':'O','ʉ':'U','ʊ':'U','ʌ':'V','ʏ':'Y' };
function limparNomeCartao(txt) {
  let s = String(txt || '').normalize('NFKC');
  s = s.replace(/[\u0300-\u036F\u20D0-\u20F0\uFE00-\uFE0F\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/g, (m) => {
    // Acento comum (á, ç, ã) fica: ele recompõe no NFC abaixo.
    // Zalgo/riscado/sublinhado combinante sai.
    return /[\u0300-\u0334\u033D-\u036F]/.test(m) ? m : '';
  });
  s = [...s].map(c => SMALL_CAPS[c] || c).join('').normalize('NFC');
  s = s.replace(/[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſ0-9\s.,'’\-_&@#()»«!?:;+]/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}
function cortar(txt, max) {
  const s = limparNomeCartao(txt);
  return s.length > max ? s.slice(0, max - 3).trim() + '...' : s;
}
function tamanhoFonte(txt, base, min, refChars) {
  const n = Math.max(String(txt || '').length, 1);
  return Math.max(min, Math.min(base, Math.floor(base * refChars / n)));
}
// Gera o cartão e devolve Buffer JPEG. fotoBuf null = silhueta.
async function gerarCartao({ tipo = 'bemvindo', fundo = 1, nome = '', grupo = '', membros = null, fotoBuf = null, botNome = 'M4 BOT' } = {}) {
  // v2.18.51: cascata de tentativas em vez de morrer na primeira.
  // Sem fonte -> cartao sem texto desenhado (legenda leva o texto).
  // Fundo faltando/corrompido -> fundo escuro gerado pelo ffmpeg.
  // Foto de perfil invalida -> silhueta. So falha de verdade se o
  // ffmpeg nao existir ou todas as tentativas quebrarem; ai o erro
  // sai codificado em PT-BR pra quem chama logar a causa uma vez.
  const f = fonte();
  const bg = fundoPath(tipo, fundo);
  const bgOk = (() => { try { return fs.existsSync(bg) && fs.statSync(bg).size > 0; } catch (e) { return false; } })();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4cartao-'));
  try {
    const acento = tipo === 'saida' && Number(fundo) === 1 ? ACENTOS.saida : (ACENTOS[Number(fundo)] || ACENTOS[1]);
    const overlayPath = path.join(dir, 'overlay.png'); fs.writeFileSync(overlayPath, overlayPng(acento));
    const mascaraPath = path.join(dir, 'mascara.png'); fs.writeFileSync(mascaraPath, mascaraPng());
    const titulo = tipo === 'saida' ? 'A T É   L O G O' : 'B E M - V I N D O';
    const nomeTxt = `» ${(cortar(nome, 26) || 'Novo membro').toUpperCase()} «`;
    const grupoTxt = (cortar(grupo, 40) || 'Grupo').toUpperCase();
    const membrosNum = Number(membros);
    const membrosTxt = membrosNum > 0 ? `${membrosNum} ${membrosNum === 1 ? 'MEMBRO' : 'MEMBROS'} NO GRUPO` : '';
    const botTxt = `[ ${(cortar(botNome, 30) || 'M4 BOT').toUpperCase()} ]`;
    // Texto via arquivo: nome de grupo/pessoa com : ' % não quebra o filtro.
    const linhas = [
      { txt: titulo, y: 54, size: 36, cor: '0x' + acento.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase() },
      { txt: nomeTxt, y: 398, size: tamanhoFonte(nomeTxt, 56, 30, 20), cor: 'white' },
      { txt: grupoTxt, y: 492, size: tamanhoFonte(grupoTxt, 38, 24, 30), cor: 'white' },
      { txt: membrosTxt, y: 544, size: 32, cor: '0xBBBBBB' },
      { txt: botTxt, y: 632, size: 26, cor: 'white@0.75' },
    ].filter(l => l.txt);
    const draw = f ? linhas.map((l, i) => {
      const tp = path.join(dir, `t${i}.txt`); fs.writeFileSync(tp, l.txt, 'utf-8');
      return `drawtext=fontfile=${f}:textfile=${tp}:fontsize=${l.size}:fontcolor=${l.cor}:shadowcolor=black@0.8:shadowx=3:shadowy=3:x=(w-text_w)/2:y=${l.y}`;
    }).join(',') : '';

    const fotoReal = fotoBuf && fotoBuf.length ? fotoBuf : null;
    const tentativas = [
      { foto: fotoReal, texto: !!draw },
      { foto: fotoReal, texto: false },
      { foto: null, texto: !!draw },
      { foto: null, texto: false },
    ].filter((t, i, arr) => arr.findIndex(x => x.foto === t.foto && x.texto === t.texto) === i);

    let ultimoErro = null;
    for (const tentativa of tentativas) {
      const fotoPath = path.join(dir, 'foto.img');
      fs.writeFileSync(fotoPath, tentativa.foto || avatarSemFoto());
      const filtro =
        `[0:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}[bg];` +
        `[1:v]scale=${FOTO_D}:${FOTO_D}:force_original_aspect_ratio=increase,crop=${FOTO_D}:${FOTO_D},format=rgba[pf];` +
        `[3:v]format=gray[mask];[pf][mask]alphamerge[pfc];` +
        `[bg][2:v]overlay=0:0[b1];[b1][pfc]overlay=(W-w)/2:${FOTO_Y}[b2]` +
        (tentativa.texto && draw ? `;[b2]${draw}[out]` : `[out]`);
      const entradaFundo = bgOk ? ['-i', bg] : ['-f', 'lavfi', '-i', `color=c=0x141414:s=${W}x${H}`];
      const saida = path.join(dir, 'cartao.jpg');
      try {
        await execFileAsync('ffmpeg', ['-y', ...entradaFundo, '-i', fotoPath, '-i', overlayPath, '-i', mascaraPath,
          '-filter_complex', filtro, '-map', '[out]', '-frames:v', '1', '-q:v', '3', saida],
          { timeout: 20000 });
        const buf = fs.readFileSync(saida);
        // JPEG de verdade (FFD8) e com tamanho plausivel.
        if (buf.length > 1000 && buf[0] === 0xFF && buf[1] === 0xD8) return buf;
        throw new Error('cartão saiu vazio ou inválido');
      } catch (e) {
        ultimoErro = e;
        if (e && e.code === 'ENOENT') break; // sem ffmpeg, repetir nao adianta
      }
    }
    const erro = new Error(ultimoErro && ultimoErro.code === 'ENOENT'
      ? 'ffmpeg não encontrado no Termux (instala com: pkg install ffmpeg)'
      : 'ffmpeg não conseguiu gerar o cartão' + (f ? '' : ' (e nenhuma fonte foi achada no aparelho)'));
    erro.codigo = ultimoErro && ultimoErro.code === 'ENOENT' ? 'FFMPEG_AUSENTE' : 'CARTAO_FALHOU';
    erro.causa = ultimoErro;
    throw erro;
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}
module.exports = { gerarCartao, fundoPath, avatarSemFoto, limparNomeCartao, fonte };
