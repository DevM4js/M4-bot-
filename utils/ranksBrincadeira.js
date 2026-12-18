// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Ranks de brincadeira do grupo: painel bonito, foto normal do
// 1º lugar (nunca figurinha) e menção de verdade em todo mundo.
// $rankativo/$ranklegal usam dados reais do grupo; os outros são
// zoeira com porcentagem fixa durante o dia, pra render discussão
// sem mudar a cada vez que alguém chama o comando.
const config = require('../config');
const db = require('./db');
const atividade = require('./atividade');
const { metadata, podeAdmin } = require('./grupo');
const { obterFoto } = require('./fotoPerfil');
const { normalizarJid, digitosDe } = require('./identidade');
const { responder } = require('./header');

const RANKS = {
  rankgays: {
    titulo: '🌈 *RANK GAYS*',
    subtitulo: 'Zoeira oficial do dia 😂',
    rodape: 'É brincadeira, hein! Amanhã o rank pode virar 👀',
    tipo: 'zoeira',
  },
  rankcorno: {
    titulo: '🤘 *RANK CORNO*',
    subtitulo: 'Quem tá levando chifre na zoeira de hoje 😂',
    rodape: 'É brincadeira, hein! Amanhã pode mudar 👀',
    tipo: 'zoeira',
  },
  ranklesbicas: {
    titulo: '🌈 *RANK LÉSBICAS*',
    subtitulo: 'Zoeira oficial do dia 😂',
    rodape: 'É brincadeira, hein! Amanhã o rank pode virar 👀',
    tipo: 'zoeira',
  },
  rankpassivas: {
    titulo: '🍑 *RANK PASSIVAS*',
    subtitulo: 'Zoeira oficial do dia 😂',
    rodape: 'É brincadeira, hein! Amanhã o rank pode virar 👀',
    tipo: 'zoeira',
  },
  ranklegal: {
    titulo: '😎 *RANK LEGAL*',
    subtitulo: 'Reputação e participação de verdade no grupo',
    rodape: 'Quer subir? Participa, ajuda a galera e usa $rep + @pessoa ⭐',
    tipo: 'legal',
  },
  rankativo: {
    titulo: '🔥 *RANK ATIVO*',
    subtitulo: 'Mensagens, comandos e figurinhas de cada um',
    rodape: 'Quer subir? Manda mensagem e usa os comandos do bot 🚀',
    tipo: 'ativo',
    somenteAdmin: true,
  },
};

function fmt(n) {
  return Number(n || 0).toLocaleString('pt-BR');
}

function dataHojeSP(agora) {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(agora || new Date());
  } catch (e) {
    return (agora || new Date()).toISOString().slice(0, 10);
  }
}

// Hash estável (cyrb53): mesma entrada = mesmo número, sem depender
// de Math.random. É ele que congela a zoeira durante o dia.
function hashEstavel(texto) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  const s = String(texto || '');
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

function percentualDoDia(grupoJid, rank, chavePessoa, data) {
  const h = hashEstavel([data || dataHojeSP(), grupoJid, rank, chavePessoa].join('|'));
  // Faixa 45–100: rank de zoeira tem que ser dramático 😂
  return 45 + (h % 56);
}

function idsDoParticipante(p) {
  if (!p) return [];
  if (typeof p === 'string') {
    const n = normalizarJid(p);
    return n ? [n] : [];
  }
  const ids = [];
  for (const campo of [p.phoneNumber, p.id, p.participantAlt, p.lid]) {
    const n = normalizarJid(campo);
    if (n && !ids.includes(n)) ids.push(n);
  }
  return ids;
}

function jidParaMencionar(ids) {
  return ids.find(id => id.endsWith('@s.whatsapp.net')) || ids[0] || null;
}

function chavePessoa(ids) {
  const tel = ids.find(id => id.endsWith('@s.whatsapp.net'));
  return digitosDe(tel || ids[0] || '');
}

function idsDoBot(sock) {
  const ids = new Set();
  const user = (sock && sock.user) || {};
  for (const bruto of [user.id, user.lid]) {
    const n = normalizarJid(bruto);
    if (n) ids.add(digitosDe(n));
  }
  const numeroBot = String(config.botNumber || '').replace(/[^0-9]/g, '');
  if (numeroBot.length >= 12) ids.add(numeroBot);
  return ids;
}

async function participantesDoGrupo(sock, grupoJid) {
  let lista = [];
  if (sock && typeof sock.groupMetadata === 'function') {
    let timer = null;
    try {
      const meta = await Promise.race([
        metadata(sock, grupoJid),
        new Promise(resolve => { timer = setTimeout(() => resolve(null), 6000); }),
      ]);
      if (timer) clearTimeout(timer);
      if (meta && Array.isArray(meta.participants)) lista = meta.participants;
    } catch (e) { /* cai pro plano B abaixo */ }
  }
  // Plano B: quem o bot já viu falando no grupo (contadores do
  // $perfil). Assim o rank não fica vazio se o metadata falhar.
  if (!lista.length) {
    lista = Object.keys(atividade.perfisGrupo(grupoJid)).map(id => ({ id }));
  }

  const botIds = idsDoBot(sock);
  const pessoas = [];
  for (const participante of lista) {
    const ids = idsDoParticipante(participante);
    if (!ids.length) continue;
    if (ids.some(id => botIds.has(digitosDe(id)))) continue;
    // A mesma pessoa pode aparecer em dois formatos (LID/telefone):
    // junta tudo numa entrada só pra não duplicar no rank.
    const existente = pessoas.find(p => p.ids.some(id => ids.includes(id)));
    const nome = participante && typeof participante === 'object'
      ? (participante.name || participante.notify || participante.pushName || participante.verifiedName || '')
      : '';
    if (existente) {
      for (const id of ids) if (!existente.ids.includes(id)) existente.ids.push(id);
      if (!existente.nome && nome) existente.nome = nome;
      existente.mencao = jidParaMencionar(existente.ids);
      existente.chave = chavePessoa(existente.ids);
    } else {
      pessoas.push({ ids, nome, mencao: jidParaMencionar(ids), chave: chavePessoa(ids) });
    }
  }
  return pessoas.filter(p => p.mencao && p.chave);
}

function reputacaoDe(ids, todas) {
  let total = 0;
  for (const id of ids) {
    if (typeof todas[id] === 'number') total += todas[id];
  }
  return total;
}

function montarRanking(rank, grupoJid, pessoas, opcoes) {
  const def = RANKS[rank];
  const data = (opcoes && opcoes.data) || dataHojeSP();
  const reputacoes = db.read('reputacao.json', {});
  const linhas = pessoas.map(pessoa => {
    const stats = atividade.perfilGrupo(grupoJid, pessoa.ids);
    const reputacao = reputacaoDe(pessoa.ids, reputacoes);
    const desempate = hashEstavel([data, grupoJid, rank, 'desempate', pessoa.chave].join('|'));
    let pontos = 0;
    let percentual = 0;
    if (def.tipo === 'zoeira') {
      percentual = percentualDoDia(grupoJid, rank, pessoa.chave, data);
      pontos = percentual;
    } else if (def.tipo === 'ativo') {
      // Atividade total: mensagens + comandos + figurinhas.
      pontos = (stats.mensagens || 0) + (stats.comandos || 0) + (stats.figurinhas || 0);
    } else if (def.tipo === 'legal') {
      pontos = reputacao * 20 + (stats.comandos || 0) * 3 + (stats.mensagens || 0);
    }
    return { ...pessoa, nome: pessoa.nome || stats.nome || '', stats, reputacao, pontos, percentual, desempate };
  });

  linhas.sort((a, b) =>
    b.pontos - a.pontos ||
    (b.stats.mensagens || 0) - (a.stats.mensagens || 0) ||
    (b.stats.comandos || 0) - (a.stats.comandos || 0) ||
    (b.stats.figurinhas || 0) - (a.stats.figurinhas || 0) ||
    b.desempate - a.desempate);

  if (def.tipo !== 'zoeira') {
    const maior = linhas.length ? linhas[0].pontos : 0;
    for (const linha of linhas) {
      linha.percentual = maior > 0
        ? Math.max(0, Math.min(100, Math.round((linha.pontos / maior) * 100)))
        : 0;
    }
  }
  return linhas.slice(0, 10);
}

function medalha(posicao) {
  return ['🥇', '🥈', '🥉'][posicao] || `${posicao + 1}.`;
}

function textoDoRank(rank, linhas) {
  const def = RANKS[rank];
  // Cada pessoa num bloco claro e espacado, top 1 em cima do
  // top 2, sem apertar tudo numa linha so.
  const blocos = linhas.map((linha, i) => {
    const mencao = '@' + digitosDe(linha.mencao);
    const cabeca = `${medalha(i)} *${i + 1}º LUGAR*\n${mencao}`;
    if (def.tipo === 'ativo') {
      return cabeca +
        `\n💬 Mensagens: *${fmt(linha.stats.mensagens)}*` +
        `\n🤖 Comandos: *${fmt(linha.stats.comandos)}*` +
        `\n🎨 Figurinhas: *${fmt(linha.stats.figurinhas)}*` +
        `\n📊 Atividade: *${linha.percentual}%*`;
    }
    if (def.tipo === 'legal') {
      return cabeca +
        `\n😎 Legal: *${linha.percentual}%*` +
        `\n⭐ Reputação: *${fmt(linha.reputacao)}*` +
        `\n🤖 Comandos: *${fmt(linha.stats.comandos)}*`;
    }
    return cabeca + `\n📊 *${linha.percentual}%*`;
  });
  const corpo = blocos.join('\n\n');
  const semMovimento = def.tipo !== 'zoeira' && linhas.every(l => l.pontos <= 0)
    ? '\n\n😅 Ainda ninguém pontuou aqui. Bora movimentar o grupo!'
    : '';
  return `╭━━━『 🏆 RANK DO GRUPO 』━━━╮\n\n${def.titulo}\n${def.subtitulo}\n\n━━━━━━━━━━━━━━━\n\n${corpo}${semMovimento}\n\n━━━━━━━━━━━━━━━\n\n${def.rodape}\n\n╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`;
}

async function executarRank(rank, sock, msg) {
  const jid = msg && msg.key && msg.key.remoteJid;
  const prefixo = config.prefix || '$';
  if (!jid || !jid.endsWith('@g.us')) {
    await responder(sock, jid, msg,
      `🏆 *RANK É COISA DE GRUPO!*\n\n━━━━━━━━━━━━━━━\n\n` +
      `O ${prefixo}${rank} mostra o top 10 marcando a galera, então só funciona dentro de um grupo 😅\n` +
      `Chama o bot num grupo e tenta de novo!`);
    return;
  }

  if (RANKS[rank].somenteAdmin && !(await podeAdmin(sock, msg))) {
    await responder(sock, jid, msg,
      `🔒 *SÓ PRA ADM!*\n\n━━━━━━━━━━━━━━━\n\n` +
      `O ${prefixo}${rank} é só pra ADM do grupo (e pro dono) 👑\n` +
      `Os outros ranks estão liberados pra todo mundo no ${prefixo}menuplay!`);
    return;
  }

  const pessoas = await participantesDoGrupo(sock, jid);
  if (!pessoas.length) {
    await responder(sock, jid, msg,
      '🏆 *RANK DO GRUPO*\n\n━━━━━━━━━━━━━━━\n\nNão consegui ver quem tá no grupo agora 😅\nTenta de novo daqui a pouquinho!');
    return;
  }

  const linhas = montarRanking(rank, jid, pessoas);
  const texto = textoDoRank(rank, linhas);
  const mentions = linhas.map(l => l.mencao);
  // Foto NORMAL de perfil de quem ficou em 1º (nada de figurinha).
  // Sem foto/privada, vai a imagem padrão estilo WhatsApp.
  const foto = await obterFoto(sock, linhas[0].ids);
  try {
    await sock.sendMessage(jid, { image: foto.image, caption: texto, mentions }, { quoted: msg });
  } catch (e) {
    await sock.sendMessage(jid, { text: texto, mentions }, { quoted: msg });
  }
}

function criarComandoRank(rank, aliases, description) {
  return {
    name: rank,
    aliases: aliases || [],
    description,
    async run(sock, msg) { await executarRank(rank, sock, msg); },
  };
}

module.exports = {
  RANKS,
  criarComandoRank,
  executarRank,
  _internals: { dataHojeSP, hashEstavel, percentualDoDia, montarRanking, textoDoRank, participantesDoGrupo },
};
