// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Implementações dos comandos novos da v2.14.0. A maioria é lógica
// local (responde na hora, sem depender de API); cripto usa a
// CoinGecko gratuita registrada em utils/apis.js.
const axios = require('axios');
const apis = require('./apis');
const vida = require('./vida');
const { responder } = require('./header');
const grupo = require('./grupo');

const { idDoRemetente } = require('./identidade');
function jid(msg) { return msg.key.remoteJid; }
// Remetente resolvido (telefone/LID, nunca o JID do grupo):
// o participant cru quebrava a conta RPG de quem criou a conta.
function remetente(msg, sock) { return idDoRemetente(msg, sock) || msg.key.remoteJid; }
function mencionado(msg) {
  const ctx = msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo;
  return (ctx && ctx.mentionedJid && ctx.mentionedJid[0]) || null;
}
function numeroDe(id) { return String(id || '').split(':')[0].split('@')[0].replace(/[^0-9]/g, ''); }
function alvoTexto(msg, args) {
  const alvo = mencionado(msg);
  if (alvo) return { texto: '@' + numeroDe(alvo), mentions: [alvo] };
  const nome = (args || []).join(' ').trim();
  return { texto: nome || 'você', mentions: [] };
}
async function responderMencao(sock, msg, texto, mentions) {
  if (mentions && mentions.length) {
    return sock.sendMessage(jid(msg), { text: texto, mentions }, { quoted: msg });
  }
  return responder(sock, jid(msg), msg, texto);
}
function hashTexto(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}
function hojeSaoPaulo() {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const p = Object.fromEntries(partes.map(x => [x.type, x.value]));
  return new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day)));
}
function formatarData(d) {
  return d.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}
function parseData(texto) {
  const m = String(texto || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const dia = Number(m[1]), mes = Number(m[2]), ano = Number(m[3]);
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null;
  return d;
}
function dinheiro(valor, moeda) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: moeda });
}

async function cripto(sock, msg, id, nome, simbolo, emoji) {
  await responder(sock, jid(msg), msg, vida.espera(`a cotação do ${nome}`));
  try {
    const r = await axios.get(apis.get('coingecko') + '/api/v3/simple/price', {
      params: { ids: id, vs_currencies: 'brl,usd', include_24hr_change: true },
      timeout: 15000,
    });
    const d = r.data && r.data[id];
    if (!d || !d.brl) throw new Error('sem cotação');
    const variacao = Number(d.brl_24h_change || 0);
    const seta = variacao >= 0 ? '▲' : '▼';
    await responder(sock, jid(msg), msg, [
      `${emoji} *${nome.toUpperCase()} (${simbolo})*`,
      vida.SEP,
      `🇧🇷 Real: ${dinheiro(d.brl, 'BRL')}`,
      `🇺🇸 Dólar: ${dinheiro(d.usd, 'USD')}`,
      `${seta} Últimas 24h: ${variacao.toFixed(2).replace('.', ',')}%`,
      vida.SEP,
      'Fonte: CoinGecko (grátis) 🦎',
    ].join('\n'));
  } catch (e) {
    await responder(sock, jid(msg), msg, vida.erro(`ver a cotação do ${nome} agora. Tenta de novo daqui a pouco!`));
  }
}
const bitcoin = (sock, msg) => cripto(sock, msg, 'bitcoin', 'Bitcoin', 'BTC', '₿');
const ethereum = (sock, msg) => cripto(sock, msg, 'ethereum', 'Ethereum', 'ETH', '♦️');

const RESPOSTAS_BOLA8 = [
  'Com certeza! ✅', 'É bem provável 😄', 'Os sinais dizem que sim ✨',
  'Pode apostar que sim! 🔥', 'Melhor não contar com isso 😅',
  'Minha resposta é não 🙈', 'Pergunta de novo mais tarde 🔮',
  'Tá nebuloso... tenta outra vez 🌫️', 'Sem dúvida nenhuma! 👑',
  'Não apostaria nisso 👀', 'Sim, mas com calma 😌', 'O destino sorriu pra você 🍀',
];
async function bola8(sock, msg, args) {
  const pergunta = (args || []).join(' ').trim();
  if (!pergunta) {
    await responder(sock, jid(msg), msg, '🎱 Me faz uma pergunta!\nExemplo: $bola8 vou ficar rico?');
    return;
  }
  await responder(sock, jid(msg), msg, [
    '🎱 *BOLA MÁGICA*', vida.SEP,
    `❓ ${pergunta}`,
    `🔮 ${vida.sorteia(RESPOSTAS_BOLA8)}`,
  ].join('\n'));
}

const ELOGIOS = [
  'você é simplesmente incrível, nunca duvide disso! ✨',
  'seu brilho chega antes de você entrar no grupo 😎',
  'você tem uma energia que melhora o dia de todo mundo 🌟',
  'inteligente, gente boa e ainda estiloso(a). Combo perfeito! 🔥',
  'o grupo fica mais legal só porque você tá nele 😄',
  'você nasceu pra vencer, só falta o mundo descobrir 👑',
  'seu sorriso deveria ser considerado patrimônio nacional 😁',
  'você é a prova de que gente boa ainda existe ❤️',
];
async function elogio(sock, msg, args) {
  const alvo = alvoTexto(msg, args);
  await responderMencao(sock, msg, `💖 *ELOGIO DO DIA*\n${vida.SEP}\n${alvo.texto}, ${vida.sorteia(ELOGIOS)}`, alvo.mentions);
}

const CANTADAS = [
  'Você é Wi-Fi? Porque tô sentindo uma conexão forte aqui 📶❤️',
  'Seu nome é Google? Porque você tem tudo que eu procuro 🔎😍',
  'Você acredita em amor à primeira vista ou passo de novo? 👀',
  'Se beleza fosse crime, você pegava prisão perpétua 🚨😄',
  'Você é um mapa? Porque me perdi no seu olhar 🗺️✨',
  'Me empresta um beijo? Prometo devolver com juros 😘',
  'Você não é pescoço, mas mexeu com a minha cabeça 😅❤️',
  'Se eu fosse um gato, passava minhas sete vidas com você 🐱💖',
];
async function cantada(sock, msg, args) {
  const alvo = alvoTexto(msg, args);
  const prefixo = alvo.texto === 'você' ? '' : `${alvo.texto}, `;
  await responderMencao(sock, msg, `😏 *CANTADA*\n${vida.SEP}\n${prefixo}${vida.sorteia(CANTADAS)}`, alvo.mentions);
}

const DESCULPAS = [
  'Meu cachorro comeu meu despertador e ainda pediu sobremesa 🐶',
  'O trânsito estava tão parado que fiz amizade com o carro do lado 🚗',
  'Meu celular atualizou e levou minha pontualidade junto 📱',
  'Fiquei preso num elevador com um papagaio que não parava de falar 🦜',
  'A fila do café tinha mais gente que show de graça ☕',
  'Meu GPS decidiu conhecer a cidade antes de me levar ao destino 🗺️',
  'O despertador tocou, mas meu cérebro pediu mais cinco minutos 😴',
  'Um gato deitou no meu tênis e eu respeitei a autoridade dele 🐱',
];
async function desculpa(sock, msg) {
  await responder(sock, jid(msg), msg, `🙈 *DESCULPA PRONTA*\n${vida.SEP}\n${vida.sorteia(DESCULPAS)}`);
}

const TAROT = [
  ['☀️ O Sol', 'alegria, clareza e energia boa chegando'],
  ['🌙 A Lua', 'intuição forte; confia no que você sente'],
  ['⭐ A Estrela', 'esperança renovada e um desejo ganhando força'],
  ['🎡 A Roda da Fortuna', 'uma virada inesperada pode mudar o jogo'],
  ['💪 A Força', 'calma e coragem resolvem o que a pressa complica'],
  ['❤️ Os Enamorados', 'escolha com o coração, mas sem fechar os olhos'],
  ['🏆 O Carro', 'foco e movimento: hora de avançar sem medo'],
  ['🌍 O Mundo', 'um ciclo se completa e outro começa melhor'],
  ['🃏 O Louco', 'começo novo, leveza e coragem pra arriscar'],
  ['👑 O Imperador', 'organização e liderança vão te colocar no controle'],
  ['🌸 A Imperatriz', 'criatividade, cuidado e abundância em volta'],
  ['⚖️ A Justiça', 'verdade e equilíbrio: cada um colhe o que plantou'],
];
async function tarot(sock, msg) {
  const hoje = hojeSaoPaulo().toISOString().slice(0, 10);
  const carta = TAROT[hashTexto(hoje + remetente(msg, sock)) % TAROT.length];
  await responder(sock, jid(msg), msg, [
    '🔮 *TAROT DO DIA*', vida.SEP,
    `🃏 Sua carta: *${carta[0]}*`,
    `✨ ${carta[1]}.`,
    vida.SEP,
    'Volta amanhã pra tirar outra carta! 🌙',
  ].join('\n'));
}

async function sorte(sock, msg) {
  const hoje = hojeSaoPaulo().toISOString().slice(0, 10);
  const h = hashTexto('sorte' + hoje + remetente(msg, sock));
  const numero = (h % 100) + 1;
  const cores = ['vermelho ❤️', 'azul 💙', 'verde 💚', 'amarelo 💛', 'roxo 💜', 'preto 🖤', 'branco 🤍', 'laranja 🧡'];
  const frases = [
    'Hoje é um ótimo dia pra tentar aquilo que você vem adiando! 🍀',
    'Uma surpresa boa pode aparecer quando você menos esperar ✨',
    'Confia no seu instinto: ele tá afiado hoje 🔮',
    'Sorte é boa, mas sua atitude hoje vai fazer a diferença 💪',
    'Guarda esse número: ele pode ser seu amuleto do dia 👑',
  ];
  await responder(sock, jid(msg), msg, [
    '🍀 *SUA SORTE DE HOJE*', vida.SEP,
    `🎲 Número da sorte: *${numero}*`,
    `🎨 Cor da sorte: *${cores[h % cores.length]}*`,
    `✨ ${frases[h % frases.length]}`,
  ].join('\n'));
}

function numeroBR(texto) {
  const n = Number(String(texto || '').replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
}
async function imc(sock, msg, args) {
  const peso = numeroBR(args && args[0]);
  let altura = numeroBR(args && args[1]);
  if (!peso || !altura || peso <= 0 || altura <= 0) {
    await responder(sock, jid(msg), msg, '⚖️ Use: $imc <peso> <altura>\nExemplo: $imc 70 1,75');
    return;
  }
  if (altura > 3) altura /= 100;
  const valor = peso / (altura * altura);
  let faixa;
  if (valor < 18.5) faixa = 'abaixo do peso';
  else if (valor < 25) faixa = 'peso saudável ✅';
  else if (valor < 30) faixa = 'sobrepeso';
  else if (valor < 35) faixa = 'obesidade grau I';
  else if (valor < 40) faixa = 'obesidade grau II';
  else faixa = 'obesidade grau III';
  await responder(sock, jid(msg), msg, [
    '⚖️ *SEU IMC*', vida.SEP,
    `📏 Peso: ${peso.toLocaleString('pt-BR')} kg`,
    `📐 Altura: ${altura.toLocaleString('pt-BR')} m`,
    `🧮 IMC: *${valor.toFixed(1).replace('.', ',')}* — ${faixa}`,
    vida.SEP,
    'Isso é só uma referência rápida, não substitui um profissional de saúde 💙',
  ].join('\n'));
}

async function idade(sock, msg, args) {
  const nascimento = parseData(args && args[0]);
  if (!nascimento) {
    await responder(sock, jid(msg), msg, '🎂 Use: $idade <dd/mm/aaaa>\nExemplo: $idade 15/06/2000');
    return;
  }
  const hoje = hojeSaoPaulo();
  if (nascimento > hoje) {
    await responder(sock, jid(msg), msg, '🤔 Essa data ainda não chegou. Confere o ano aí!');
    return;
  }
  let anos = hoje.getUTCFullYear() - nascimento.getUTCFullYear();
  const aniversarioEsteAno = new Date(Date.UTC(hoje.getUTCFullYear(), nascimento.getUTCMonth(), nascimento.getUTCDate()));
  if (hoje < aniversarioEsteAno) anos--;
  let proximo = aniversarioEsteAno;
  if (proximo < hoje) proximo = new Date(Date.UTC(hoje.getUTCFullYear() + 1, nascimento.getUTCMonth(), nascimento.getUTCDate()));
  const dias = Math.round((proximo - hoje) / 86400000);
  const totalDias = Math.round((hoje - nascimento) / 86400000);
  await responder(sock, jid(msg), msg, [
    '🎂 *SUA IDADE*', vida.SEP,
    `🎉 Você tem *${anos} anos*`,
    `📅 Já viveu ${totalDias.toLocaleString('pt-BR')} dias`,
    dias === 0 ? '🥳 E hoje é seu aniversário! Parabéns!' : `🎁 Faltam ${dias} dia${dias === 1 ? '' : 's'} pro seu próximo aniversário`,
  ].join('\n'));
}

async function diaspara(sock, msg, args) {
  const alvo = parseData(args && args[0]);
  if (!alvo) {
    await responder(sock, jid(msg), msg, '📅 Use: $diaspara <dd/mm/aaaa>\nExemplo: $diaspara 25/12/2026');
    return;
  }
  const hoje = hojeSaoPaulo();
  const dias = Math.round((alvo - hoje) / 86400000);
  let texto;
  if (dias > 0) texto = `⏳ Faltam *${dias} dia${dias === 1 ? '' : 's'}* para ${formatarData(alvo)}`;
  else if (dias === 0) texto = `🎉 É hoje! ${formatarData(alvo)} chegou!`;
  else texto = `📆 ${formatarData(alvo)} já passou há ${Math.abs(dias)} dia${Math.abs(dias) === 1 ? '' : 's'}`;
  await responder(sock, jid(msg), msg, `📅 *CONTAGEM*\n${vida.SEP}\n${texto}`);
}

function textoArgs(args) { return (args || []).join(' ').trim(); }
async function base64(sock, msg, args) {
  const texto = textoArgs(args);
  if (!texto) return responder(sock, jid(msg), msg, '🔐 Use: $base64 <texto>');
  const codigo = Buffer.from(texto, 'utf8').toString('base64');
  return responder(sock, jid(msg), msg, `🔐 *BASE64*\n${vida.SEP}\n${codigo}`);
}
async function desbase64(sock, msg, args) {
  const codigo = textoArgs(args).replace(/\s+/g, '');
  if (!codigo) return responder(sock, jid(msg), msg, '🔓 Use: $desbase64 <código>');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(codigo) || codigo.length % 4 === 1) {
    return responder(sock, jid(msg), msg, vida.erro('esse código não parece Base64 válido. Confere e tenta de novo!'));
  }
  const texto = Buffer.from(codigo, 'base64').toString('utf8');
  return responder(sock, jid(msg), msg, `🔓 *TEXTO DECODIFICADO*\n${vida.SEP}\n${texto}`);
}
async function hex(sock, msg, args) {
  const texto = textoArgs(args);
  if (!texto) return responder(sock, jid(msg), msg, '🔢 Use: $hex <texto>');
  const codigo = Buffer.from(texto, 'utf8').toString('hex').toUpperCase().match(/.{1,2}/g).join(' ');
  return responder(sock, jid(msg), msg, `🔢 *HEXADECIMAL*\n${vida.SEP}\n${codigo}`);
}
async function maiuscula(sock, msg, args) {
  const texto = textoArgs(args);
  if (!texto) return responder(sock, jid(msg), msg, '🔠 Use: $maiuscula <texto>');
  return responder(sock, jid(msg), msg, `🔠 ${texto.toLocaleUpperCase('pt-BR')}`);
}
async function minuscula(sock, msg, args) {
  const texto = textoArgs(args);
  if (!texto) return responder(sock, jid(msg), msg, '🔡 Use: $minuscula <texto>');
  return responder(sock, jid(msg), msg, `🔡 ${texto.toLocaleLowerCase('pt-BR')}`);
}
async function embaralhar(sock, msg, args) {
  const texto = textoArgs(args);
  if (!texto) return responder(sock, jid(msg), msg, '🔀 Use: $embaralhar <texto>');
  const letras = [...texto];
  for (let i = letras.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [letras[i], letras[k]] = [letras[k], letras[i]];
  }
  return responder(sock, jid(msg), msg, `🔀 *EMBARALHADO*\n${vida.SEP}\n${letras.join('')}`);
}

async function avatar(sock, msg) {
  const alvo = mencionado(msg) || remetente(msg, sock);
  await responder(sock, jid(msg), msg, vida.espera('a foto de perfil'));
  try {
    if (!sock.profilePictureUrl) throw new Error('sem profilePictureUrl');
    const url = await sock.profilePictureUrl(alvo, 'image');
    if (!url) throw new Error('sem foto');
    await sock.sendMessage(jid(msg), {
      image: { url },
      caption: `📸 Foto de perfil de @${numeroDe(alvo)}`,
      mentions: [alvo],
    }, { quoted: msg });
  } catch (e) {
    await responderMencao(
      sock, msg,
      `📸 @${numeroDe(alvo)} não tem foto de perfil pública ou ela está escondida 🙈`,
      [alvo]
    );
  }
}

async function infogrupo(sock, msg) {
  const chat = jid(msg);
  if (!chat.endsWith('@g.us')) {
    await responder(sock, chat, msg, '👥 Esse comando é pra usar dentro de um grupo!');
    return;
  }
  const meta = await grupo.metadata(sock, chat);
  if (!meta) {
    await responder(sock, chat, msg, vida.erro('não consegui ler as informações do grupo agora.'));
    return;
  }
  const participantes = meta.participants || [];
  const admins = participantes.filter(p => p.admin).length;
  const linhas = [
    '👥 *INFORMAÇÕES DO GRUPO*', vida.SEP,
    `📌 Nome: *${meta.subject || 'Sem nome'}*`,
    `👥 Membros: *${participantes.length}*`,
    `🛡️ ADMs: *${admins}*`,
  ];
  if (meta.creation) linhas.push(`🎂 Criado em: ${formatarData(new Date(meta.creation * 1000))}`);
  if (meta.desc) linhas.push(vida.SEP, `📝 Descrição:\n${meta.desc}`);
  await responder(sock, chat, msg, linhas.join('\n'));
}

async function listadm(sock, msg) {
  const chat = jid(msg);
  if (!chat.endsWith('@g.us')) {
    await responder(sock, chat, msg, '🛡️ Esse comando é pra usar dentro de um grupo!');
    return;
  }
  const meta = await grupo.metadata(sock, chat);
  if (!meta) {
    await responder(sock, chat, msg, vida.erro('não consegui ler a lista de ADMs agora.'));
    return;
  }
  const admins = (meta.participants || []).filter(p => p.admin);
  if (!admins.length) {
    await responder(sock, chat, msg, '🛡️ Não achei nenhum ADM neste grupo 🤔');
    return;
  }
  const lista = admins.map((p, i) => `${i + 1}. @${numeroDe(p.id)}${p.admin === 'superadmin' ? ' 👑' : ''}`).join('\n');
  await sock.sendMessage(chat, {
    text: `🛡️ *ADMs DO GRUPO* (${admins.length})\n${vida.SEP}\n${lista}`,
    mentions: admins.map(p => p.id),
  }, { quoted: msg });
}

function domingoPascoa(ano) {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(ano, mes - 1, dia));
}
function somarDias(data, dias) {
  const d = new Date(data);
  d.setUTCDate(d.getUTCDate() + dias);
  return d;
}
function feriadosDoAno(ano) {
  const pascoa = domingoPascoa(ano);
  const fixos = [
    [1, 1, '🎉 Confraternização Universal'],
    [4, 21, '⚔️ Tiradentes'],
    [5, 1, '👷 Dia do Trabalhador'],
    [9, 7, '🇧🇷 Independência do Brasil'],
    [10, 12, '🙏 Nossa Senhora Aparecida'],
    [11, 2, '🕯️ Finados'],
    [11, 15, '🏛️ Proclamação da República'],
    [11, 20, '✊ Consciência Negra'],
    [12, 25, '🎄 Natal'],
  ].map(([mes, dia, nome]) => ({ data: new Date(Date.UTC(ano, mes - 1, dia)), nome }));
  const moveis = [
    { data: somarDias(pascoa, -48), nome: '🎭 Carnaval (segunda)' },
    { data: somarDias(pascoa, -47), nome: '🎭 Carnaval (terça)' },
    { data: somarDias(pascoa, -2), nome: '✝️ Sexta-feira Santa' },
    { data: somarDias(pascoa, 60), nome: '🕊️ Corpus Christi' },
  ];
  return [...fixos, ...moveis].sort((a, b) => a.data - b.data);
}
async function feriado(sock, msg) {
  const hoje = hojeSaoPaulo();
  const proximos = [...feriadosDoAno(hoje.getUTCFullYear()), ...feriadosDoAno(hoje.getUTCFullYear() + 1)]
    .filter(f => f.data >= hoje)
    .slice(0, 6);
  const linhas = proximos.map(f => {
    const dias = Math.round((f.data - hoje) / 86400000);
    const quando = dias === 0 ? 'é hoje! 🎉' : dias === 1 ? 'é amanhã!' : `faltam ${dias} dias`;
    return `📅 ${formatarData(f.data)} — ${f.nome} (${quando})`;
  });
  await responder(sock, jid(msg), msg, `🇧🇷 *PRÓXIMOS FERIADOS*\n${vida.SEP}\n${linhas.join('\n')}`);
}

module.exports = {
  bitcoin, ethereum, bola8, elogio, cantada, desculpa, tarot, sorte,
  imc, idade, diaspara, base64, desbase64, hex, maiuscula, minuscula,
  embaralhar, avatar, infogrupo, listadm, feriado,
};
