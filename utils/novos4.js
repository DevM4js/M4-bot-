// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Comandos novos da v2.17.0 (380 -> 500): IA criativa, interações,
// jogos, ferramentas/conversores, frases, RPG, download e admin.
// IA usa utils/ia.js; o resto é lógica local (iTunes só na capa/
// busca de música). Identidade de quem usa vem de utils/identidade.js
// pra nunca creditar nada no JID do grupo.
const axios = require('axios');
const vida = require('./vida');
const rpg = require('./rpg');
const db = require('./db');
const grupo = require('./grupo');
const { perguntar } = require('./ia');
const { responder } = require('./header');
const { enviarGifSfw } = require('./gif');
const { idDoRemetente } = require('./identidade');
const youtube = require('./youtube');
const { acompanharDownload, textoErroDownload } = require('./downloadAviso');

const SEP = vida.SEP;
const sorteia = vida.sorteia;
function jid(msg) { return msg.key.remoteJid; }
function nome(msg) { return msg.pushName || 'amigo(a)'; }
function mencionados(msg) {
  const ctx = msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo;
  return (ctx && ctx.mentionedJid) || [];
}
function numeroDe(id) { return String(id || '').split(':')[0].split('@')[0].replace(/[^0-9]/g, ''); }
function alvo(msg, args) {
  const m = mencionados(msg);
  if (m.length) return { texto: '@' + numeroDe(m[0]), mentions: [m[0]], id: m[0] };
  const t = (args || []).join(' ').replace(/@\S+/g, '').trim();
  return { texto: t || nome(msg), mentions: [], id: null };
}
async function responderMencao(sock, msg, texto, mentions) {
  if (mentions && mentions.length) return sock.sendMessage(jid(msg), { text: texto, mentions }, { quoted: msg });
  return responder(sock, jid(msg), msg, texto);
}
function normalizar(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function num(v) {
  const n = parseFloat(String(v == null ? '' : v).replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}
function fmt(n) {
  if (!Number.isFinite(n)) return String(n);
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}
function hashTexto(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h >>> 0);
}

// ---------- IA criativa ----------
function comandoIA(cfg) {
  return async function (sock, msg, args) {
    const texto = (args || []).join(' ').trim();
    if (cfg.precisaArg && !texto && !mencionados(msg).length) {
      await responder(sock, jid(msg), msg, `Use: $${cfg.nome} ${cfg.uso}\nEx: $${cfg.nome} ${cfg.exemplo}`);
      return;
    }
    await responder(sock, jid(msg), msg, vida.espera(cfg.espera));
    const resposta = await perguntar(cfg.prompt(texto, msg, args) + ' Responda em português do Brasil, de forma direta e divertida, sem enrolação.');
    if (!resposta) {
      await responder(sock, jid(msg), msg, vida.erro('A IA não respondeu agora 😅 Ela é gratuita e tem limite diário — tenta de novo mais tarde.'));
      return;
    }
    await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.titulo}*\n${SEP}\n${resposta}`);
  };
}
const iapoema = comandoIA({ nome: 'iapoema', emoji: '🌹', titulo: 'POEMA DA IA', espera: 'seu poema',
  prompt: (t, msg) => `Crie um poema curto e bonito (máximo 12 versos) ${t ? 'sobre ' + t : 'sobre a vida e os sonhos'}, assinado para ${nome(msg)}.` });
const iarap = comandoIA({ nome: 'iarap', emoji: '🎤', titulo: 'RAP DA IA', espera: 'seu rap',
  prompt: (t, msg) => `Crie um rap curto com rimas fortes (máximo 16 versos) ${t ? 'sobre ' + t : 'sobre vencer na vida'}, colocando ${nome(msg)} como protagonista.` });
const iacarta = comandoIA({ nome: 'iacarta', emoji: '💌', titulo: 'CARTA DA IA', espera: 'sua carta',
  prompt: (t, msg) => `Escreva uma carta bonita e emocionante ${t ? 'sobre ' + t : 'de agradecimento para alguém especial'}, assinada por ${nome(msg)}. Máximo 200 palavras.` });
const iadesculpa = comandoIA({ nome: 'iadesculpa', emoji: '🙏', titulo: 'DESCULPA DA IA', espera: 'sua desculpa',
  prompt: (t) => `Crie uma desculpa convincente e educada ${t ? 'para: ' + t : 'para um atraso'}, pronta pra copiar e mandar. Só o texto da desculpa.` });
const iaroteiro = comandoIA({ nome: 'iaroteiro', emoji: '🎬', titulo: 'ROTEIRO DA IA', precisaArg: true, uso: '<tema>', exemplo: 'um vídeo de comédia na escola', espera: 'seu roteiro',
  prompt: (t) => `Monte um roteiro curto e prático para: ${t}. Com cenas numeradas, falas e dicas de gravação com celular.` });
const ialegenda = comandoIA({ nome: 'ialegenda', emoji: '📸', titulo: 'LEGENDA DA IA', espera: 'sua legenda',
  prompt: (t) => `Crie 5 legendas curtas e estilosas para foto no Instagram ${t ? 'sobre ' + t : 'de um dia feliz'}, com emojis, numeradas.` });
const iahashtag = comandoIA({ nome: 'iahashtag', emoji: '#️⃣', titulo: 'HASHTAGS DA IA', precisaArg: true, uso: '<tema>', exemplo: 'futebol com os amigos', espera: 'suas hashtags',
  prompt: (t) => `Sugira 15 hashtags boas e populares em português para um post sobre: ${t}. Só as hashtags, separadas por espaço.` });
const iaapelido = comandoIA({ nome: 'iaapelido', emoji: '😎', titulo: 'APELIDOS DA IA', espera: 'os apelidos',
  prompt: (t, msg, args) => `Crie 10 apelidos engraçados e respeitosos para ${alvo(msg, args).texto.replace('@', '') || nome(msg)}${t ? ', que é ' + t : ''}. Lista numerada e curta.` });
const iadesafio = comandoIA({ nome: 'iadesafio', emoji: '🔥', titulo: 'DESAFIO DA IA', espera: 'seu desafio',
  prompt: (t) => `Crie um desafio divertido e seguro para fazer em grupo no WhatsApp ${t ? 'sobre ' + t : ''}, com regras claras e prêmio simbólico.` });
const iapergunta = comandoIA({ nome: 'iapergunta', emoji: '💬', titulo: 'PERGUNTA DA IA', espera: 'a pergunta',
  prompt: (t) => `Crie 5 perguntas interessantes para puxar conversa em um grupo ${t ? 'sobre ' + t : 'de amigos'}, numeradas.` });
const iafilosofia = comandoIA({ nome: 'iafilosofia', emoji: '🧠', titulo: 'FILOSOFIA DA IA', espera: 'a reflexão',
  prompt: (t) => `Explique de forma simples e profunda ${t ? 'o tema: ' + t : 'o sentido da vida'}, em no máximo 150 palavras, com um exemplo do dia a dia.` });
const iamotivacao = comandoIA({ nome: 'iamotivacao', emoji: '🚀', titulo: 'MOTIVAÇÃO DA IA', espera: 'sua motivação',
  prompt: (t, msg) => `Escreva uma mensagem motivacional forte e curta para ${nome(msg)}${t ? ', que está enfrentando: ' + t : ', que está quase desistindo dos sonhos'}. Máximo 120 palavras.` });
const iaprova = comandoIA({ nome: 'iaprova', emoji: '📝', titulo: 'QUESTÕES DA IA', precisaArg: true, uso: '<matéria>', exemplo: 'matemática do 9º ano', espera: 'as questões',
  prompt: (t) => `Crie 5 questões de prova sobre ${t}, com alternativas A-D e o gabarito no final, separado.` });
const iaresumo = comandoIA({ nome: 'iaresumo', emoji: '📚', titulo: 'RESUMO DA IA', precisaArg: true, uso: '<texto>', exemplo: 'cole o texto aqui', espera: 'seu resumo',
  prompt: (t) => `Resuma o texto a seguir de forma clara, mantendo os pontos principais, em no máximo 150 palavras:\n\n${t}` });
const iacorrecao = comandoIA({ nome: 'iacorrecao', emoji: '✏️', titulo: 'CORREÇÃO DA IA', precisaArg: true, uso: '<texto>', exemplo: 'eu foi na escola ontem', espera: 'a correção',
  prompt: (t) => `Corrija o português do texto a seguir, mostre o texto corrigido e explique em tópicos curtos o que mudou:\n\n${t}` });

// ---------- Interações com GIF (waifu.pics SFW) ----------
function interacao(categoria, montarTexto) {
  return async function (sock, msg, args) {
    const a = alvo(msg, args);
    const texto = montarTexto(a.texto, nome(msg));
    const ok = await enviarGifSfw(sock, msg, categoria, texto, a.mentions);
    if (!ok) await responderMencao(sock, msg, texto, a.mentions);
  };
}
const aconchegar = interacao('cuddle', (a, n) => `🥰 ${n} se aconchegou em ${a}! Que fofura!`);
const tocaaqui = interacao('highfive', (a, n) => `🙌 ${n} mandou um toca aqui pra ${a}!`);
const maosdadas = interacao('handhold', (a, n) => `🤝 ${n} pegou na mão de ${a}... olha o clima! 👀`);
const comer = interacao('nom', (a, n) => `🍔 ${n} tá comendo com ${a}! Bom apetite!`);
const piscar = interacao('wink', (a, n) => `😉 ${n} piscou pra ${a}... será que é amor?`);
const vergonha = interacao('cringe', (a, n) => `🙈 ${n} ficou com vergonha de ${a}!`);
const feliz = interacao('happy', (a, n) => `😄 ${n} tá feliz demais com ${a}!`);
const lobo = interacao('awoo', (a, n) => `🐺 ${n} uivou pra lua com ${a}! Awooo!`);
const jogarlonge = interacao('yeet', (a, n) => `🚀 ${n} jogou ${a} longe! Voa!`);
const abracarforte = interacao('glomp', (a, n) => `💥 ${n} pulou e abraçou ${a} bem forte!`);
const chutar = interacao('kick', (a, n) => `🦵 ${n} deu um chute de anime em ${a}! Sem machucar de verdade 😅`);

// ---------- Porcentagens ----------
function comandoPorcentagem(emoji, rotulo, frases) {
  return async function (sock, msg, args) {
    const a = alvo(msg, args);
    const pct = Math.floor(Math.random() * 101);
    const frase = pct >= 80 ? frases[2] : pct >= 45 ? frases[1] : frases[0];
    await responderMencao(sock, msg, `${emoji} ${a.texto} é *${pct}%* ${rotulo}!\n${SEP}\n${frase}`, a.mentions);
  };
}
const bonito = comandoPorcentagem('😍', 'bonito(a)', ['A beleza é interior, dizem... 😅', 'Tá no caminho, capricha no visual! ✨', 'Beleza de capa de revista! 🔥']);
const inteligente = comandoPorcentagem('🧠', 'inteligente', ['O cérebro tá de folga hoje 😴', 'Esperto, só falta focar! 📚', 'Gênio! Einstein tá com inveja 🤯']);
const preguica = comandoPorcentagem('🦥', 'preguiçoso(a)', ['Disposição em dia! ⚡', 'Um cochilo não faz mal, né? 😴', 'Preguiça nível profissional! 🛋️']);
const carisma = comandoPorcentagem('✨', 'carismático(a)', ['Timidez bateu forte 🙈', 'O povo gosta de você! 😄', 'Carisma de estrela! 🌟']);
const coragem = comandoPorcentagem('🦁', 'corajoso(a)', ['Melhor não arriscar hoje 😬', 'Coragem na medida certa! 💪', 'Sem medo de nada! 🔥']);
const fofura = comandoPorcentagem('🧸', 'fofo(a)', ['Fofura em manutenção 😅', 'Dá vontade de apertar! 🥰', 'Fofura máxima, impossível resistir! 💖']);

// ---------- Quizzes ----------
const estadoQuiz = {};
function quiz(emoji, titulo, nomeCmd, perguntas) {
  return async function (sock, msg, args) {
    const chave = jid(msg) + ':' + nomeCmd;
    const palpite = (args[0] || '').toUpperCase();
    if (estadoQuiz[chave] && ['A', 'B', 'C', 'D'].includes(palpite)) {
      const atual = estadoQuiz[chave]; delete estadoQuiz[chave];
      if (palpite === atual.r) await responder(sock, jid(msg), msg, `✅ Acertou, ${nome(msg)}! A resposta era ${atual.r}. Mandou bem! 🎉`);
      else await responder(sock, jid(msg), msg, `❌ Errou! A resposta certa era ${atual.r}. Manda $${nomeCmd} pra tentar outra.`);
      return;
    }
    const p = sorteia(perguntas);
    estadoQuiz[chave] = p;
    await responder(sock, jid(msg), msg, `${emoji} *${titulo}*\n${SEP}\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: $${nomeCmd} A, B, C ou D`);
  };
}
const quizfutebol = quiz('⚽', 'QUIZ FUTEBOL', 'quizfutebol', [
  { q: 'Quantos jogadores de cada time entram em campo?', op: ['A) 9', 'B) 10', 'C) 11', 'D) 12'], r: 'C' },
  { q: 'Qual país venceu a Copa de 2002?', op: ['A) Alemanha', 'B) Brasil', 'C) França', 'D) Argentina'], r: 'B' },
  { q: 'Quanto tempo dura um jogo oficial (sem prorrogação)?', op: ['A) 80 min', 'B) 90 min', 'C) 100 min', 'D) 120 min'], r: 'B' },
  { q: 'Quem é conhecido como Rei do Futebol?', op: ['A) Maradona', 'B) Pelé', 'C) Ronaldo', 'D) Messi'], r: 'B' },
  { q: 'Quantos títulos mundiais tem o Brasil?', op: ['A) 3', 'B) 4', 'C) 5', 'D) 6'], r: 'C' },
]);
const quizgames = quiz('🎮', 'QUIZ GAMES', 'quizgames', [
  { q: 'Qual é o encanador mais famoso dos games?', op: ['A) Sonic', 'B) Mario', 'C) Link', 'D) Kirby'], r: 'B' },
  { q: 'Em qual jogo você constrói com blocos e foge do Creeper?', op: ['A) Roblox', 'B) Fortnite', 'C) Minecraft', 'D) GTA'], r: 'C' },
  { q: 'Qual console é da Sony?', op: ['A) Xbox', 'B) Switch', 'C) PlayStation', 'D) Mega Drive'], r: 'C' },
  { q: 'Quantos corações o Link costuma começar em Zelda?', op: ['A) 3', 'B) 5', 'C) 10', 'D) 1'], r: 'A' },
  { q: 'Qual é o nome do ouriço azul da Sega?', op: ['A) Tails', 'B) Sonic', 'C) Knuckles', 'D) Shadow'], r: 'B' },
]);
const quizmusica = quiz('🎵', 'QUIZ MÚSICA', 'quizmusi' + 'ca', [
  { q: 'Quem canta "Evidências"?', op: ['A) Zezé Di Camargo & Luciano', 'B) Chitãozinho & Xororó', 'C) Leandro & Leonardo', 'D) Bruno & Marrone'], r: 'B' },
  { q: 'Qual instrumento tem 6 cordas e é clássico do samba?', op: ['A) Violão', 'B) Cavaquinho', 'C) Pandeiro', 'D) Surdo'], r: 'A' },
  { q: 'Quem é a "Rainha do Pop" brasileira do funk?', op: ['A) Anitta', 'B) Ludmilla', 'C) Pabllo Vittar', 'D) Lexa'], r: 'A' },
  { q: 'Quantos integrantes tem um quarteto?', op: ['A) 3', 'B) 4', 'C) 5', 'D) 6'], r: 'B' },
  { q: 'Qual ritmo nasceu na Bahia e anima o Carnaval?', op: ['A) Forró', 'B) Axé', 'C) Sertanejo', 'D) Rock'], r: 'B' },
]);
const quizanimais = quiz('🦁', 'QUIZ ANIMAIS', 'quizanimais', [
  { q: 'Qual é o maior animal do mundo?', op: ['A) Elefante', 'B) Baleia-azul', 'C) Girafa', 'D) Hipopótamo'], r: 'B' },
  { q: 'Quantos corações tem um polvo?', op: ['A) 1', 'B) 2', 'C) 3', 'D) 8'], r: 'C' },
  { q: 'Qual ave não voa, mas nada muito bem?', op: ['A) Águia', 'B) Pinguim', 'C) Coruja', 'D) Papagaio'], r: 'B' },
  { q: 'Qual animal muda de cor pra se esconder?', op: ['A) Camaleão', 'B) Zebra', 'C) Panda', 'D) Lobo'], r: 'A' },
  { q: 'Quantas patas tem uma aranha?', op: ['A) 6', 'B) 8', 'C) 10', 'D) 4'], r: 'B' },
]);
const quizcomida = quiz('🍕', 'QUIZ COMIDA', 'quizcomida', [
  { q: 'Qual é o prato típico brasileiro de feijão preto?', op: ['A) Feijoada', 'B) Moqueca', 'C) Vatapá', 'D) Acarajé'], r: 'A' },
  { q: 'De qual país veio a pizza?', op: ['A) França', 'B) Itália', 'C) Japão', 'D) México'], r: 'B' },
  { q: 'Qual fruta é conhecida como "rei das frutas" no Brasil?', op: ['A) Manga', 'B) Abacaxi', 'C) Jaca', 'D) Banana'], r: 'B' },
  { q: 'Qual ingrediente faz o bolo crescer?', op: ['A) Sal', 'B) Fermento', 'C) Açúcar', 'D) Leite'], r: 'B' },
  { q: 'Sushi é um prato típico de qual país?', op: ['A) China', 'B) Coreia', 'C) Japão', 'D) Tailândia'], r: 'C' },
]);
const testeqi = quiz('🧠', 'TESTE DE QI', 'testeqi', [
  { q: 'Se 2+3=10 e 3+4=21, quanto é 4+5?', op: ['A) 36', 'B) 40', 'C) 45', 'D) 30'], r: 'A' },
  { q: 'Qual número completa: 2, 6, 12, 20, ?', op: ['A) 28', 'B) 30', 'C) 32', 'D) 26'], r: 'B' },
  { q: 'Um trem elétrico vai pro norte. Pra onde vai a fumaça?', op: ['A) Sul', 'B) Norte', 'C) Não tem fumaça', 'D) Leste'], r: 'C' },
  { q: 'Quantos meses têm 28 dias?', op: ['A) 1', 'B) 2', 'C) Todos', 'D) Nenhum'], r: 'C' },
  { q: 'Se você tem 3 maçãs e tira 2, com quantas fica?', op: ['A) 1', 'B) 2', 'C) 3', 'D) 0'], r: 'B' },
]);

// ---------- Jogos locais ----------
const PALAVRAS = ['banana', 'futebol', 'escola', 'computador', 'chocolate', 'borboleta', 'girassol', 'bicicleta', 'telefone', 'aventura', 'cachorro', 'pipoca'];
const estadoJogo = {};
async function cacapalavras(sock, msg, args) {
  const chave = jid(msg) + ':cacapalavras';
  const palpite = normalizar(args.join(' '));
  if (estadoJogo[chave] && palpite) {
    if (palpite === estadoJogo[chave]) { delete estadoJogo[chave]; await responder(sock, jid(msg), msg, `🎉 Achou, ${nome(msg)}! A palavra era *${palpite.toUpperCase()}*!`); }
    else await responder(sock, jid(msg), msg, '❌ Não é essa. Olha bem o quadro e tenta de novo!');
    return;
  }
  const palavra = sorteia(PALAVRAS);
  const letras = 'abcdefghijklmnopqrstuvwxyz';
  const linhas = [];
  const linhaCerta = Math.floor(Math.random() * 6);
  for (let i = 0; i < 6; i++) {
    let linha = '';
    for (let j = 0; j < 12; j++) linha += letras[Math.floor(Math.random() * letras.length)];
    if (i === linhaCerta) {
      const pos = Math.floor(Math.random() * (12 - palavra.length));
      linha = linha.slice(0, pos) + palavra + linha.slice(pos + palavra.length);
    }
    linhas.push(linha.toUpperCase().split('').join(' '));
  }
  estadoJogo[chave] = palavra;
  await responder(sock, jid(msg), msg, `🔎 *CAÇA-PALAVRAS*\n${SEP}\n\`\`\`\n${linhas.join('\n')}\`\`\`\n\nTem uma palavra escondida na horizontal!\nResponda: $cacapalavras <palavra>`);
}
async function soletrando(sock, msg, args) {
  const chave = jid(msg) + ':soletrando';
  const palpite = normalizar(args.join('')).replace(/ /g, '');
  if (estadoJogo[chave] && palpite) {
    if (palpite === estadoJogo[chave]) { delete estadoJogo[chave]; await responder(sock, jid(msg), msg, `🎉 Soletrado perfeito, ${nome(msg)}!`); }
    else await responder(sock, jid(msg), msg, '❌ Quase! Confere as letras e tenta de novo.');
    return;
  }
  const palavra = sorteia(PALAVRAS);
  estadoJogo[chave] = palavra;
  await responder(sock, jid(msg), msg, `🔤 *SOLETRANDO*\n${SEP}\nSoletre a palavra: *${palavra.toUpperCase()}*\nEx: $soletrando b-a-n-a-n-a`);
}
async function palavraoculta(sock, msg, args) {
  const chave = jid(msg) + ':palavraoculta';
  let jogo = estadoJogo[chave];
  const letra = normalizar(args[0] || '').slice(0, 1);
  if (!jogo || !letra) {
    jogo = { palavra: sorteia(PALAVRAS), certas: [], erros: 0 };
    estadoJogo[chave] = jogo;
  } else if (jogo.palavra.includes(letra)) {
    if (!jogo.certas.includes(letra)) jogo.certas.push(letra);
  } else jogo.erros++;
  const desenho = jogo.palavra.split('').map(l => jogo.certas.includes(l) ? l.toUpperCase() : '⬜').join(' ');
  if (jogo.palavra.split('').every(l => jogo.certas.includes(l))) {
    delete estadoJogo[chave];
    await responder(sock, jid(msg), msg, `🎉 Você descobriu: *${jogo.palavra.toUpperCase()}*! Parabéns, ${nome(msg)}!`);
    return;
  }
  if (jogo.erros >= 6) {
    delete estadoJogo[chave];
    await responder(sock, jid(msg), msg, `💀 Acabaram as chances! A palavra era *${jogo.palavra.toUpperCase()}*. Manda $palavraoculta pra outra.`);
    return;
  }
  await responder(sock, jid(msg), msg, `🕵️ *PALAVRA OCULTA*\n${SEP}\n${desenho}\n❌ Erros: ${jogo.erros}/6\n\nChute uma letra: $palavraoculta a`);
}
const ENIGMAS = [
  { q: 'O que é, o que é: tem dentes, mas não morde?', r: 'pente' },
  { q: 'O que é, o que é: quanto mais tira, maior fica?', r: 'buraco' },
  { q: 'O que é, o que é: tem cabeça e tem dente, mas não é bicho nem gente?', r: 'alho' },
  { q: 'O que é, o que é: cai em pé e corre deitado?', r: 'chuva' },
  { q: 'O que é, o que é: tem pescoço, mas não tem cabeça?', r: 'garrafa' },
  { q: 'O que é, o que é: anda com os pés na cabeça?', r: 'piolho' },
];
async function enigmas(sock, msg, args) {
  const chave = jid(msg) + ':enigmas';
  const palpite = normalizar(args.join(' '));
  if (estadoJogo[chave] && palpite) {
    if (palpite.includes(estadoJogo[chave])) { delete estadoJogo[chave]; await responder(sock, jid(msg), msg, `🎉 Acertou, ${nome(msg)}! Era *${palpite}* mesmo!`); }
    else await responder(sock, jid(msg), msg, '❌ Não é isso... pensa mais um pouquinho!');
    return;
  }
  const e = sorteia(ENIGMAS);
  estadoJogo[chave] = e.r;
  await responder(sock, jid(msg), msg, `🧩 *ENIGMA*\n${SEP}\n${e.q}\n\nResponda: $enigmas <resposta>`);
}
function listaAleatoria(emoji, titulo, itens, doDia) {
  return async function (sock, msg, args) {
    let item;
    if (doDia) {
      const hoje = new Date().toDateString();
      item = itens[hashTexto(hoje + titulo) % itens.length];
    } else item = sorteia(itens);
    const a = alvo(msg, args);
    const texto = typeof item === 'function' ? item(a.texto, nome(msg)) : item;
    await responderMencao(sock, msg, `${emoji} *${titulo}*\n${SEP}\n${texto}`, a.mentions);
  };
}
const rimas = listaAleatoria('🎤', 'RIMAS', [
  'Coração rima com emoção, paixão e canção! ❤️', 'Amor rima com flor, cor e calor! 🌹',
  'Felicidade rima com verdade e amizade! 😄', 'Sonho rima com risonho... e com você no meu caminho! ✨',
  'Vitória rima com glória e com a sua história! 🏆', 'Saudade rima com vontade e com metade... 💭',
]);
const travalingua = listaAleatoria('👅', 'TRAVA-LÍNGUA', [
  'O rato roeu a roupa do rei de Roma. 🐭', 'Três pratos de trigo para três tigres tristes. 🐯',
  'A aranha arranha a rã, a rã arranha a aranha. 🕷️', 'O peito do pé de Pedro é preto. 🦶',
  'Fala, arara loura. A arara loura falará. 🦜', 'Num ninho de mafagafos há cinco mafagafinhos. 🐣',
]);
const desafiodia = listaAleatoria('🔥', 'DESAFIO DO DIA', [
  'Mande um elogio pra alguém do grupo agora! 💬', 'Fique 1 hora sem reclamar de nada. Consegue? 😄',
  'Beba 2 litros de água hoje! 💧', 'Faça 20 flexões agora! 💪', 'Ligue pra alguém que você não fala há tempos. 📞',
  'Aprenda uma palavra nova hoje e use numa frase. 📚', 'Arrume seu quarto ouvindo sua música favorita. 🎵',
], true);
const apelidoengracado = listaAleatoria('😂', 'APELIDO ENGRAÇADO', [
  (a) => `${a} agora é conhecido(a) como *Capitão Soneca*! 😴`, (a) => `${a} virou o(a) *Rei/Rainha do Wi-Fi Caído*! 📶`,
  (a) => `${a} é o(a) *Mestre do Miojo*! 🍜`, (a) => `${a} ganhou o título de *Lenda do Grupo*! 🏆`,
  (a) => `${a} agora é *Doutor(a) Preguiça*! 🦥`, (a) => `${a} é o(a) *Ninja do Silêncio*... que nunca fica quieto(a)! 🥷`,
]);
const nomedeguerra = listaAleatoria('⚔️', 'NOME DE GUERRA', [
  (a) => `${a} entra pra batalha como *Falcão Negro*! 🦅`, (a) => `${a} é o(a) *Trovão da Quebrada*! ⚡`,
  (a) => `${a} atende por *Lobo Solitário*! 🐺`, (a) => `${a} virou *Tempestade*! 🌩️`,
  (a) => `${a} é o(a) *Guardião(ã) da Noite*! 🌙`, (a) => `${a} ganhou o codinome *Águia Real*! 👑`,
]);
const superpoder = listaAleatoria('🦸', 'SEU SUPERPODER', [
  (a) => `${a} ganhou o poder de *voar*! 🕊️`, (a) => `${a} agora lê mentes! 🧠 Cuidado com os segredos...`,
  (a) => `${a} ficou *invisível* quando quiser! 👻`, (a) => `${a} tem *super velocidade*! ⚡`,
  (a) => `${a} controla o *fogo*! 🔥`, (a) => `${a} pode *voltar no tempo* 1 minuto por dia! ⏰`,
]);
const vilao = listaAleatoria('😈', 'NOME DE VILÃO', [
  (a) => `${a} é o(a) temido(a) *Senhor(a) das Sombras*! 🌑`, (a) => `${a} virou o(a) *Doutor(a) Caos*! 💥`,
  (a) => `${a} atende por *Máscara Negra*! 🎭`, (a) => `${a} é o(a) *Rei/Rainha do Abismo*! 🕳️`,
  (a) => `${a} ganhou o título de *Pesadelo*! 😱`, (a) => `${a} agora é *Veneno*! ☠️`,
]);
async function quizpersonalidade(sock, msg, args) {
  const letra = (args[0] || '').toUpperCase();
  const perfis = {
    A: '🌞 *Alma da festa!* Você anima qualquer grupo e adora gente por perto.',
    B: '🧠 *Mente brilhante!* Você pensa antes de agir e adora aprender.',
    C: '🦁 *Líder nato!* Você decide rápido e o povo te segue.',
    D: '🌙 *Sonhador(a)!* Você vive no seu mundo e tem um coração enorme.',
  };
  if (perfis[letra]) { await responder(sock, jid(msg), msg, `🎭 *SUA PERSONALIDADE*\n${SEP}\n${perfis[letra]}`); return; }
  await responder(sock, jid(msg), msg, `🎭 *QUIZ PERSONALIDADE*\n${SEP}\nNum sábado livre, você prefere:\n\nA) Festa com os amigos 🎉\nB) Aprender algo novo 📚\nC) Organizar um rolê e comandar tudo 👑\nD) Ficar de boa ouvindo música 🎧\n\nResponda: $quizpersonalidade A, B, C ou D`);
}

// ---------- Frases e geral ----------
const frasedodia = listaAleatoria('🌅', 'FRASE DO DIA', [
  'Acredite: hoje pode ser o dia que muda tudo. ✨', 'Quem planta esforço, colhe resultado. 🌱',
  'Não compare seu capítulo 1 com o capítulo 20 dos outros. 📖', 'A sorte favorece quem não desiste. 🍀',
  'Faça hoje o que seu eu do futuro vai agradecer. 🚀', 'Pequenos passos todo dia vencem grandes saltos raros. 👣',
  'Sua única competição é quem você era ontem. 💪',
], true);
const versiculo = listaAleatoria('🙏', 'VERSÍCULO', [
  '"Tudo posso naquele que me fortalece." — Filipenses 4:13', '"O Senhor é o meu pastor, nada me faltará." — Salmos 23:1',
  '"Seja forte e corajoso... Deus estará com você." — Josué 1:9', '"Entrega o teu caminho ao Senhor; confia nele." — Salmos 37:5',
  '"O choro pode durar uma noite, mas a alegria vem pela manhã." — Salmos 30:5',
]);
const oracao = listaAleatoria('🕊️', 'ORAÇÃO', [
  'Senhor, abençoa meu dia, minha família e meus planos. Amém. 🙏',
  'Deus, me dá força pra vencer os desafios de hoje e paz no coração. Amém. ✨',
  'Obrigado, Senhor, por mais um dia de vida. Guia meus passos. Amém. 🌅',
  'Que hoje não falte saúde, amor e proteção pra quem eu amo. Amém. ❤️',
]);
const fraseamor = listaAleatoria('💘', 'FRASE DE AMOR', [
  'Amar é encontrar em outra pessoa a sua casa. 🏠❤️', 'Seu sorriso é meu lugar favorito. 😍',
  'Entre bilhões de pessoas, meu coração escolheu você. 💖', 'Amor de verdade não se explica, se sente. ✨',
  'Você é a melhor parte dos meus dias. 🌹',
]);
const frasemotivacional = listaAleatoria('🔥', 'MOTIVAÇÃO', [
  'Disciplina vence motivação. Continue! 💪', 'Você já sobreviveu a 100% dos seus dias difíceis. 🏆',
  'Não pare quando estiver cansado. Pare quando terminar. 🚀', 'O sucesso é a soma de pequenos esforços repetidos. 📈',
  'Quem quer, arruma um jeito. Quem não quer, arruma desculpa. 👀',
]);
const dicaestudo = listaAleatoria('📚', 'DICA DE ESTUDO', [
  'Estude 25 min e descanse 5. Seu cérebro agradece! 🍅', 'Ensine o que aprendeu pra alguém: fixa 10x mais. 🧠',
  'Revise no mesmo dia, depois de 3 dias e depois de 7. 📅', 'Celular longe = foco perto. 📵',
  'Faça questões antigas da prova, não só leia. ✏️',
]);
const dicadinheiro = listaAleatoria('💰', 'DICA DE DINHEIRO', [
  'Guarde um pouquinho toda semana, nem que seja 5 reais. 🐷', 'Antes de comprar, espera 24h. Se ainda quiser, compra. 🛒',
  'Anote tudo que gasta por 7 dias. Você vai se assustar. 📝', 'Evite parcela longa: juros comem seu salário. 💳',
  'Tenha uma reserva de emergência, nem que comece pequena. 🛟',
]);
const dicacelular = listaAleatoria('📱', 'DICA DE CELULAR', [
  'Limpe o cache dos apps pra liberar espaço. 🧹', 'Ative a verificação em duas etapas no WhatsApp. 🔐',
  'Não carregue o celular embaixo do travesseiro: esquenta demais. 🔥', 'Backup das fotos na nuvem salva sua vida um dia. ☁️',
  'Brilho automático economiza bateria. 🔋',
]);
const fatobrasil = listaAleatoria('🇧🇷', 'FATO DO BRASIL', [
  'O Brasil tem mais de 8,5 milhões de km²: é o 5º maior país do mundo! 🗺️',
  'A Amazônia produz uma quantidade enorme de oxigênio e abriga 10% das espécies do planeta. 🌳',
  'O Brasil é o maior produtor de café do mundo. ☕', 'Temos a maior população de descendentes de japoneses fora do Japão. 🇯🇵',
  'O Rio Amazonas despeja tanta água no mar que dá pra ver a diferença de cor do espaço. 🌊',
]);
const fatomundo = listaAleatoria('🌍', 'FATO DO MUNDO', [
  'Existem mais árvores na Terra do que estrelas na Via Láctea. 🌳', 'O coração de uma baleia-azul é do tamanho de um carro pequeno. 🐋',
  'A Grande Muralha da China tem mais de 21 mil km. 🧱', 'Um dia em Vênus dura mais que um ano em Vênus. 🪐',
  'O mel nunca estraga: acharam mel comestível em tumbas egípcias. 🍯',
]);
const proverbio = listaAleatoria('📜', 'PROVÉRBIO', [
  'Água mole em pedra dura, tanto bate até que fura. 💧', 'Quem cedo madruga, Deus ajuda. 🌅',
  'Devagar se vai ao longe. 🐢', 'Não deixe para amanhã o que pode fazer hoje. ⏰',
  'Quem tem boca vai a Roma. 🗣️', 'A pressa é inimiga da perfeição. 🎯',
]);
const citacao = listaAleatoria('💭', 'CITAÇÃO', [
  '"A imaginação é mais importante que o conhecimento." — Einstein', '"Seja a mudança que você quer ver no mundo." — Gandhi',
  '"O único lugar onde sucesso vem antes de trabalho é no dicionário." — Vidal Sassoon',
  '"Não é o mais forte que sobrevive, é o que melhor se adapta." — Darwin',
]);
const reflexao = listaAleatoria('🌙', 'REFLEXÃO', [
  'O que você faria se soubesse que não pode falhar? 💭', 'Daqui a 5 anos, você vai desejar ter começado hoje. ⏳',
  'Nem tudo que pesa na sua vida merece ficar nela. 🎒', 'Silêncio também é resposta. 🤫',
]);
const mensagempositiva = listaAleatoria('☀️', 'MENSAGEM POSITIVA', [
  'Você é mais forte do que imagina. 💪✨', 'Hoje vai dar certo. Confia! 🍀',
  'Seu esforço está sendo visto, mesmo em silêncio. 👀❤️', 'Respire fundo: você está exatamente onde precisa estar. 🌿',
]);
async function contagemregressiva(sock, msg, args) {
  const texto = args.join(' ');
  const m = texto.match(/(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?/);
  if (!m) { await responder(sock, jid(msg), msg, 'Use: $contagemregressiva 25/12/2026 Natal'); return; }
  const agora = new Date();
  let ano = m[3] ? parseInt(m[3]) : agora.getFullYear();
  if (ano < 100) ano += 2000;
  const alvoData = new Date(ano, parseInt(m[2]) - 1, parseInt(m[1]));
  const rotulo = texto.replace(m[0], '').trim() || 'o grande dia';
  const dias = Math.ceil((alvoData - new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())) / 86400000);
  if (dias < 0) { await responder(sock, jid(msg), msg, `📅 ${rotulo} já passou faz ${Math.abs(dias)} dia(s)!`); return; }
  if (dias === 0) { await responder(sock, jid(msg), msg, `🎉 É HOJE! Chegou ${rotulo}!`); return; }
  await responder(sock, jid(msg), msg, `⏳ Faltam *${dias} dia(s)* pra ${rotulo}! (${alvoData.toLocaleDateString('pt-BR')})`);
}

// ---------- Ferramentas: conversores ----------
function conversor(emoji, nomeCmd, unidade, outra, fator, uso) {
  return async function (sock, msg, args) {
    const v = num(args[0]);
    if (v === null) { await responder(sock, jid(msg), msg, `Use: $${nomeCmd} ${uso}\nEx: $${nomeCmd} 10`); return; }
    await responder(sock, jid(msg), msg, `${emoji} *${fmt(v)} ${unidade}* = *${fmt(v * fator)} ${outra}*\n${SEP}\nE ${fmt(v)} ${outra} = ${fmt(v / fator)} ${unidade}`);
  };
}
const km = conversor('🛣️', 'km', 'km', 'milhas', 0.621371, '<valor em km>');
const milhas = conversor('🛣️', 'milhas', 'milhas', 'km', 1.60934, '<valor em milhas>');
const kg = conversor('⚖️', 'kg', 'kg', 'libras', 2.20462, '<valor em kg>');
const libras = conversor('⚖️', 'libras', 'libras', 'kg', 0.453592, '<valor em libras>');
const metros = conversor('📏', 'metros', 'metros', 'pés', 3.28084, '<valor em metros>');
const pes = conversor('📏', 'pes', 'pés', 'metros', 0.3048, '<valor em pés>');
const litros = conversor('💧', 'litros', 'litros', 'galões', 0.264172, '<valor em litros>');
const gramas = conversor('⚖️', 'gramas', 'gramas', 'onças', 0.035274, '<valor em gramas>');
const polegadas = conversor('📐', 'polegadas', 'polegadas', 'cm', 2.54, '<valor em polegadas>');
const jardas = conversor('📐', 'jardas', 'jardas', 'metros', 0.9144, '<valor em jardas>');
const hectares = conversor('🌾', 'hectares', 'hectares', 'm²', 10000, '<valor em hectares>');
async function celsius(sock, msg, args) {
  const v = num(args[0]);
  if (v === null) { await responder(sock, jid(msg), msg, 'Use: $celsius <temperatura>\nEx: $celsius 30'); return; }
  await responder(sock, jid(msg), msg, `🌡️ *${fmt(v)}°C* = *${fmt(v * 9 / 5 + 32)}°F*\n${SEP}\nEm Kelvin: ${fmt(v + 273.15)} K`);
}
async function fahrenheit(sock, msg, args) {
  const v = num(args[0]);
  if (v === null) { await responder(sock, jid(msg), msg, 'Use: $fahrenheit <temperatura>\nEx: $fahrenheit 86'); return; }
  await responder(sock, jid(msg), msg, `🌡️ *${fmt(v)}°F* = *${fmt((v - 32) * 5 / 9)}°C*`);
}
async function conversortempo(sock, msg, args) {
  const v = num(args[0]);
  if (v === null || v < 0) { await responder(sock, jid(msg), msg, 'Use: $conversortempo <minutos>\nEx: $conversortempo 150'); return; }
  const h = Math.floor(v / 60), m = Math.round(v % 60);
  await responder(sock, jid(msg), msg, `⏰ *${fmt(v)} minutos* = *${h}h${String(m).padStart(2, '0')}min*\n${SEP}\nEm segundos: ${fmt(v * 60)}s | Em dias: ${fmt(v / 1440)}`);
}

// ---------- Ferramentas: calculadoras ----------
function doisNumeros(args) { const a = num(args[0]), b = num(args[1]); return (a === null || b === null) ? null : [a, b]; }
async function porcentagem(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $porcentagem <valor> <porcento>\nEx: $porcentagem 200 15'); return; }
  await responder(sock, jid(msg), msg, `🧮 *${fmt(p[1])}% de ${fmt(p[0])}* = *${fmt(p[0] * p[1] / 100)}*`);
}
async function desconto(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $desconto <preço> <porcento>\nEx: $desconto 100 20'); return; }
  const off = p[0] * p[1] / 100;
  await responder(sock, jid(msg), msg, `🏷️ Preço: R$ ${fmt(p[0])}\nDesconto de ${fmt(p[1])}%: -R$ ${fmt(off)}\n${SEP}\n💰 Você paga: *R$ ${fmt(p[0] - off)}*`);
}
async function juros(sock, msg, args) {
  const valor = num(args[0]), taxa = num(args[1]), meses = num(args[2]);
  if (valor === null || taxa === null || meses === null) { await responder(sock, jid(msg), msg, 'Use: $juros <valor> <taxa % ao mês> <meses>\nEx: $juros 1000 2 12'); return; }
  const total = valor * Math.pow(1 + taxa / 100, meses);
  await responder(sock, jid(msg), msg, `📈 *Juros compostos*\n${SEP}\nValor: R$ ${fmt(valor)}\nTaxa: ${fmt(taxa)}% ao mês por ${fmt(meses)} meses\n💰 Total: *R$ ${fmt(total)}* (juros de R$ ${fmt(total - valor)})`);
}
async function regra3(sock, msg, args) {
  const a = num(args[0]), b = num(args[1]), c = num(args[2]);
  if (a === null || b === null || c === null || a === 0) { await responder(sock, jid(msg), msg, 'Use: $regra3 <a> <b> <c>  (a está pra b, assim como c está pra x)\nEx: $regra3 2 10 5'); return; }
  await responder(sock, jid(msg), msg, `🧮 ${fmt(a)} → ${fmt(b)}\n${fmt(c)} → *x = ${fmt(b * c / a)}*`);
}
function mdcCalc(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
async function mdc(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $mdc <n1> <n2>\nEx: $mdc 12 18'); return; }
  await responder(sock, jid(msg), msg, `🧮 MDC de ${fmt(p[0])} e ${fmt(p[1])} = *${mdcCalc(Math.round(p[0]), Math.round(p[1]))}*`);
}
async function mmc(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p || p[0] === 0 || p[1] === 0) { await responder(sock, jid(msg), msg, 'Use: $mmc <n1> <n2>\nEx: $mmc 4 6'); return; }
  const a = Math.round(p[0]), b = Math.round(p[1]);
  await responder(sock, jid(msg), msg, `🧮 MMC de ${a} e ${b} = *${Math.abs(a * b) / mdcCalc(a, b)}*`);
}
async function fatorial(sock, msg, args) {
  const v = num(args[0]);
  if (v === null || v < 0 || v > 170) { await responder(sock, jid(msg), msg, 'Use: $fatorial <número de 0 a 170>\nEx: $fatorial 5'); return; }
  let r = 1; for (let i = 2; i <= Math.floor(v); i++) r *= i;
  await responder(sock, jid(msg), msg, `🧮 *${Math.floor(v)}!* = *${r.toLocaleString('pt-BR')}*`);
}
async function primo(sock, msg, args) {
  const v = num(args[0]);
  if (v === null || v < 0) { await responder(sock, jid(msg), msg, 'Use: $primo <número>\nEx: $primo 17'); return; }
  const n = Math.floor(v);
  let eh = n >= 2;
  for (let i = 2; i * i <= n && eh; i++) if (n % i === 0) eh = false;
  await responder(sock, jid(msg), msg, eh ? `✅ *${n}* é um número primo!` : `❌ *${n}* não é primo.`);
}
async function romano(sock, msg, args) {
  const v = num(args[0]);
  if (v === null || v < 1 || v > 3999) { await responder(sock, jid(msg), msg, 'Use: $romano <número de 1 a 3999>\nEx: $romano 2026'); return; }
  let n = Math.floor(v), out = '';
  const tabela = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  for (const [valor, simbolo] of tabela) while (n >= valor) { out += simbolo; n -= valor; }
  await responder(sock, jid(msg), msg, `🏛️ *${Math.floor(v)}* em romano: *${out}*`);
}
async function media(sock, msg, args) {
  const notas = args.map(num).filter(v => v !== null);
  if (notas.length < 2) { await responder(sock, jid(msg), msg, 'Use: $media <nota1> <nota2> ...\nEx: $media 7 8 9'); return; }
  const m = notas.reduce((s, v) => s + v, 0) / notas.length;
  await responder(sock, jid(msg), msg, `📊 Notas: ${notas.map(fmt).join(', ')}\n${SEP}\nMédia: *${fmt(m)}* ${m >= 6 ? '✅ Aprovado!' : '❌ Abaixo de 6, bora estudar!'}`);
}
async function area(sock, msg, args) {
  const tipo = normalizar(args[0] || '');
  const a = num(args[1]), b = num(args[2]);
  if (tipo === 'circulo' && a !== null) { await responder(sock, jid(msg), msg, `⭕ Área do círculo (raio ${fmt(a)}): *${fmt(Math.PI * a * a)}*`); return; }
  if ((tipo === 'quadrado' || tipo === 'retangulo') && a !== null) {
    const lado2 = tipo === 'quadrado' ? a : b;
    if (lado2 !== null) { await responder(sock, jid(msg), msg, `⬛ Área: *${fmt(a * lado2)}*`); return; }
  }
  if (tipo === 'triangulo' && a !== null && b !== null) { await responder(sock, jid(msg), msg, `🔺 Área do triângulo: *${fmt(a * b / 2)}*`); return; }
  await responder(sock, jid(msg), msg, 'Use: $area circulo <raio> | $area quadrado <lado> | $area retangulo <a> <b> | $area triangulo <base> <altura>');
}
async function perimetro(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $perimetro <lado1> <lado2>\nEx: $perimetro 5 3'); return; }
  await responder(sock, jid(msg), msg, `📏 Perímetro do retângulo ${fmt(p[0])}x${fmt(p[1])}: *${fmt(2 * (p[0] + p[1]))}*`);
}
async function hipotenusa(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $hipotenusa <cateto1> <cateto2>\nEx: $hipotenusa 3 4'); return; }
  await responder(sock, jid(msg), msg, `🔺 Hipotenusa: *${fmt(Math.sqrt(p[0] * p[0] + p[1] * p[1]))}*`);
}
async function equacao(sock, msg, args) {
  const a = num(args[0]), b = num(args[1]), c = num(args[2]);
  if (a === null || b === null || c === null || a === 0) { await responder(sock, jid(msg), msg, 'Use: $equacao <a> <b> <c>  (ax² + bx + c = 0)\nEx: $equacao 1 -5 6'); return; }
  const delta = b * b - 4 * a * c;
  if (delta < 0) { await responder(sock, jid(msg), msg, `🧮 Δ = ${fmt(delta)} (negativo): sem raízes reais.`); return; }
  const x1 = (-b + Math.sqrt(delta)) / (2 * a), x2 = (-b - Math.sqrt(delta)) / (2 * a);
  await responder(sock, jid(msg), msg, `🧮 Δ = ${fmt(delta)}\n${SEP}\nx₁ = *${fmt(x1)}*\nx₂ = *${fmt(x2)}*`);
}
async function raiz(sock, msg, args) {
  const v = num(args[0]);
  if (v === null || v < 0) { await responder(sock, jid(msg), msg, 'Use: $raiz <número>\nEx: $raiz 144'); return; }
  await responder(sock, jid(msg), msg, `√${fmt(v)} = *${fmt(Math.sqrt(v))}*`);
}
async function potencia(sock, msg, args) {
  const p = doisNumeros(args);
  if (!p) { await responder(sock, jid(msg), msg, 'Use: $potencia <base> <expoente>\nEx: $potencia 2 10'); return; }
  await responder(sock, jid(msg), msg, `🧮 ${fmt(p[0])}^${fmt(p[1])} = *${fmt(Math.pow(p[0], p[1]))}*`);
}

// ---------- RPG ----------
async function contaRpg(sock, msg) {
  const id = idDoRemetente(msg, sock);
  if (!id) { await responder(sock, jid(msg), msg, 'Não consegui identificar seu número 😅 Manda de novo!'); return null; }
  const u = rpg.get(id);
  if (!u) { await responder(sock, jid(msg), msg, 'Cria sua conta primeiro com $criarconta ⚔️'); return null; }
  return { id, u };
}
function coleta(emoji, nomeCmd, acao, min, max, item, chanceItem) {
  return async function (sock, msg) {
    const c = await contaRpg(sock, msg); if (!c) return;
    const agora = Date.now();
    c.u.cooldowns4 = c.u.cooldowns4 || {};
    const espera = 5 * 60 * 1000 - (agora - (c.u.cooldowns4[nomeCmd] || 0));
    if (espera > 0) { await responder(sock, jid(msg), msg, `⏳ Calma, aventureiro! Espera ${Math.ceil(espera / 60000)} min pra ${acao} de novo.`); return; }
    const ganho = min + Math.floor(Math.random() * (max - min + 1));
    c.u.moedas = (c.u.moedas || 0) + ganho;
    c.u.cooldowns4[nomeCmd] = agora;
    let extra = '';
    if (item && Math.random() < chanceItem) { c.u.inventario = c.u.inventario || []; c.u.inventario.push(item); extra = `\n🎁 E ainda achou: *${item}*!`; }
    rpg.save(c.id, c.u);
    rpg.addXP(c.id, 10);
    await responder(sock, jid(msg), msg, `${emoji} Você foi ${acao} e ganhou *${ganho} moedas*! +10 XP${extra}`);
  };
}
const garimpar = coleta('⛏️', 'garimpar', 'garimpar', 15, 60, 'pepita de ouro', 0.25);
const lenhar = coleta('🪓', 'lenhar', 'lenhar', 10, 40, 'madeira nobre', 0.4);
const pescaria = coleta('🎣', 'pescaria', 'pescar no lago', 10, 50, 'peixe dourado', 0.2);
const cacada = coleta('🏹', 'cacada', 'caçar na floresta', 15, 55, 'carne', 0.5);
const ferreiro = coleta('🔨', 'ferreiro', 'trabalhar na forja', 20, 65, 'ferro', 0.4);
const alquimia = coleta('🧪', 'alquimia', 'misturar poções', 15, 60, 'erva mágica', 0.35);
async function pocao(sock, msg, args) {
  const c = await contaRpg(sock, msg); if (!c) return;
  const sub = normalizar(args[0] || 'comprar');
  c.u.inventario = c.u.inventario || [];
  if (sub === 'usar') {
    const i = c.u.inventario.indexOf('pocao');
    if (i < 0) { await responder(sock, jid(msg), msg, 'Você não tem poção! Compra com $pocao comprar (30 moedas).'); return; }
    c.u.inventario.splice(i, 1);
    c.u.vida = Math.min(100, (c.u.vida || 100) + 40);
    rpg.save(c.id, c.u);
    await responder(sock, jid(msg), msg, `🧪 Poção usada! Vida agora: *${c.u.vida}* ❤️`);
    return;
  }
  if ((c.u.moedas || 0) < 30) { await responder(sock, jid(msg), msg, 'Moedas insuficientes: a poção custa 30. 🪙'); return; }
  c.u.moedas -= 30; c.u.inventario.push('pocao');
  rpg.save(c.id, c.u);
  await responder(sock, jid(msg), msg, '🧪 Poção comprada! Usa com $pocao usar quando a vida baixar.');
}
async function encantar(sock, msg) {
  const c = await contaRpg(sock, msg); if (!c) return;
  if ((c.u.moedas || 0) < 50) { await responder(sock, jid(msg), msg, 'Encantar custa 50 moedas. 🪙'); return; }
  c.u.moedas -= 50;
  const sucesso = Math.random() < 0.6;
  if (sucesso) { c.u.inventario = c.u.inventario || []; c.u.inventario.push('item encantado'); }
  rpg.save(c.id, c.u);
  if (sucesso) { rpg.addXP(c.id, 15); await responder(sock, jid(msg), msg, '✨ Encantamento funcionou! Você ganhou um *item encantado*! +15 XP'); }
  else await responder(sock, jid(msg), msg, '💨 O encantamento falhou e as moedas viraram fumaça... Tenta de novo!');
}
async function forjaritem(sock, msg) {
  const c = await contaRpg(sock, msg); if (!c) return;
  if ((c.u.moedas || 0) < 40) { await responder(sock, jid(msg), msg, 'Forjar custa 40 moedas. 🪙'); return; }
  c.u.moedas -= 40;
  const item = sorteia(['espada', 'escudo', 'armadura', 'arco', 'machado']);
  c.u.inventario = c.u.inventario || []; c.u.inventario.push(item);
  rpg.save(c.id, c.u);
  await responder(sock, jid(msg), msg, `🔨 Você forjou: *${item}*! Tá no seu inventário ($inventario).`);
}
async function mapa(sock, msg) {
  const locais = ['🌲 Floresta Sombria — bom pra $cacada', '⛰️ Mina Antiga — bom pra $garimpar', '🏞️ Lago Cristal — bom pra $pescaria', '🏰 Castelo do Reino — veja com $castelo', '🐉 Caverna do Dragão — veja com $dragao', '🏪 Vila dos Mercadores — $loja e $lojapet'];
  await responder(sock, jid(msg), msg, `🗺️ *MAPA DO REINO M4*\n${SEP}\n${locais.join('\n')}`);
}
function progressao(emoji, campo, titulo, niveis) {
  return async function (sock, msg, args) {
    const c = await contaRpg(sock, msg); if (!c) return;
    const nivel = c.u[campo] || 0;
    const sub = normalizar(args[0] || '');
    if (sub === 'comprar' || sub === 'evoluir' || sub === 'melhorar') {
      if (nivel >= niveis.length) { await responder(sock, jid(msg), msg, `${emoji} Você já tem o nível máximo: *${niveis[niveis.length - 1].nome}*!`); return; }
      const prox = niveis[nivel];
      if ((c.u.moedas || 0) < prox.custo) { await responder(sock, jid(msg), msg, `${emoji} *${prox.nome}* custa ${prox.custo} moedas e você tem ${c.u.moedas || 0}. 🪙`); return; }
      c.u.moedas -= prox.custo;
      c.u[campo] = nivel + 1;
      rpg.save(c.id, c.u);
      await responder(sock, jid(msg), msg, `${emoji} Parabéns! Agora você tem: *${prox.nome}*! 🎉`);
      return;
    }
    const atual = nivel > 0 ? niveis[nivel - 1].nome : 'nenhum ainda';
    const prox = nivel < niveis.length ? `\nPróximo: *${niveis[nivel].nome}* por ${niveis[nivel].custo} moedas — manda $${campo} comprar` : '\n🏆 Nível máximo alcançado!';
    await responder(sock, jid(msg), msg, `${emoji} *${titulo}*\n${SEP}\nAtual: *${atual}*${prox}`);
  };
}
const reino = progressao('👑', 'reino', 'SEU REINO', [
  { nome: 'Aldeia', custo: 200 }, { nome: 'Vila', custo: 500 }, { nome: 'Cidade', custo: 1200 }, { nome: 'Reino', custo: 3000 }, { nome: 'Império', custo: 8000 },
]);
const castelo = progressao('🏰', 'castelo', 'SEU CASTELO', [
  { nome: 'Cabana de madeira', custo: 150 }, { nome: 'Casa de pedra', custo: 400 }, { nome: 'Torre', custo: 1000 }, { nome: 'Castelo', custo: 2500 }, { nome: 'Fortaleza lendária', custo: 6000 },
]);
const exercito = progressao('🛡️', 'exercito', 'SEU EXÉRCITO', [
  { nome: '5 soldados', custo: 200 }, { nome: '20 soldados', custo: 600 }, { nome: '50 cavaleiros', custo: 1500 }, { nome: 'Legião', custo: 4000 },
]);
const dragao = progressao('🐉', 'dragao', 'SEU DRAGÃO', [
  { nome: 'Ovo de dragão', custo: 300 }, { nome: 'Dragão filhote', custo: 800 }, { nome: 'Dragão jovem', custo: 2000 }, { nome: 'Dragão ancião', custo: 5000 },
]);
const montaria = progressao('🐎', 'montaria', 'SUA MONTARIA', [
  { nome: 'Pônei', custo: 120 }, { nome: 'Cavalo', custo: 350 }, { nome: 'Cavalo de guerra', custo: 900 }, { nome: 'Unicórnio', custo: 2500 },
]);

// ---------- Download ----------
// Sem link, vira busca pelo nome no YouTube (igual $play/$playvideo).
async function buscarYoutube(q, maxSegundos) {
  try {
    const yts = require('yt-search');
    const s = await Promise.race([yts(q), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 15000))]);
    return (s.videos || []).filter(v => v && v.url && (!maxSegundos || (v.seconds || 0) <= maxSegundos)).slice(0, 5);
  } catch (e) { return []; }
}
async function baixaraudio(sock, msg, args) {
  const entrada = (args || []).join(' ').trim();
  if (!entrada) { await responder(sock, jid(msg), msg, 'Use: $baixaraudio <link ou nome da música>\nEx: $baixaraudio https://youtu.be/...'); return; }
  await responder(sock, jid(msg), msg, vida.esperaMusica());
  const aviso = acompanharDownload(sock, msg);
  let audio = null; let titulo = '';
  if (/^https?:\/\//i.test(entrada)) {
    const url = entrada.split(/\s+/)[0];
    const [a, info] = await Promise.all([
      (youtube.urlValida(url) ? youtube.baixarAudioInfo(url, aviso.opcoes) : Promise.resolve(null)).catch(() => null),
      youtube.infoMidia(url).catch(() => null),
    ]);
    audio = a; titulo = (info && info.titulo) || '';
    if (!audio) {
      const r = await youtube.baixarGenerico(url, { modo: 'audio', ...aviso.opcoes }).catch(() => null);
      if (r && r.tipo === 'audio') audio = r;
    }
  } else {
    for (const v of await buscarYoutube(entrada, 900)) {
      audio = await youtube.baixarAudioInfo(v.url, aviso.opcoes).catch(() => null);
      if (audio && audio.segundos >= 1) { titulo = v.title || ''; break; }
    }
  }
  aviso.encerrar();
  if (!audio) { await responder(sock, jid(msg), msg, vida.erro(textoErroDownload(aviso.motivo()))); return; }
  const nomeArq = (titulo || 'audio').replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
  await sock.sendMessage(jid(msg), { audio: audio.buf, mimetype: audio.mimetype || 'audio/mp4', ptt: false, fileName: `${nomeArq}.${audio.ext || 'm4a'}`, seconds: Math.max(1, Math.round(audio.segundos || 1)) }, { quoted: msg });
  if (titulo) await responder(sock, jid(msg), msg, `🎵 *${titulo}*\n⏱️ Duração: ${youtube.fmtDuracao(audio.segundos)}\n${SEP}\n📥 Baixado pelo M4 BOT!`);
}
async function baixarvideo(sock, msg, args) {
  const entrada = (args || []).join(' ').trim();
  if (!entrada) { await responder(sock, jid(msg), msg, 'Use: $baixarvideo <link ou nome do vídeo>\nEx: $baixarvideo https://youtu.be/...'); return; }
  await responder(sock, jid(msg), msg, vida.espera('seu vídeo'));
  const aviso = acompanharDownload(sock, msg);
  let video = null; let titulo = '';
  if (/^https?:\/\//i.test(entrada)) {
    const url = entrada.split(/\s+/)[0];
    const [v, info] = await Promise.all([
      (youtube.urlValida(url) ? youtube.baixarVideoInfo(url, aviso.opcoes) : Promise.resolve(null)).catch(() => null),
      youtube.infoMidia(url).catch(() => null),
    ]);
    video = v; titulo = (info && info.titulo) || '';
    if (!video) {
      const r = await youtube.baixarGenerico(url, { modo: 'video', ...aviso.opcoes }).catch(() => null);
      if (r && r.tipo === 'video') video = r;
    }
  } else {
    for (const v of await buscarYoutube(entrada, 600)) {
      video = await youtube.baixarVideoInfo(v.url, aviso.opcoes).catch(() => null);
      if (video && video.segundos >= 0.5) { titulo = v.title || ''; break; }
    }
  }
  aviso.encerrar();
  if (!video) { await responder(sock, jid(msg), msg, vida.erro(textoErroDownload(aviso.motivo()))); return; }
  const legenda = [titulo ? `🎬 *${titulo.slice(0, 200)}*` : '🎬 Tá na mão!', `⏱️ Duração: ${youtube.fmtDuracao(video.segundos)}`, SEP, '📥 Baixado pelo M4 BOT!'].join('\n');
  await sock.sendMessage(jid(msg), { video: video.buf, mimetype: 'video/mp4', caption: legenda }, { quoted: msg });
}
async function buscarItunes(q, limite) {
  const r = await axios.get('https://itunes.apple.com/search', { params: { term: q, media: 'music', limit: limite || 1 }, timeout: 12000 });
  return (r.data && r.data.results) || [];
}
async function capa(sock, msg, args) {
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid(msg), msg, 'Use: $capa <música ou álbum>'); return; }
  await responder(sock, jid(msg), msg, vida.espera('a capa'));
  try {
    const m = (await buscarItunes(q, 1))[0];
    if (!m || !m.artworkUrl100) throw new Error('vazio');
    const img = m.artworkUrl100.replace('100x100', '600x600');
    await sock.sendMessage(jid(msg), { image: { url: img }, caption: `💿 *${m.collectionName || m.trackName}*\n🎤 ${m.artistName}` }, { quoted: msg });
  } catch (e) { await responder(sock, jid(msg), msg, vida.erro('Não achei a capa dessa música 😅')); }
}
async function infoalbum(sock, msg, args) {
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid(msg), msg, 'Use: $infoalbum <álbum ou música>'); return; }
  try {
    const m = (await buscarItunes(q, 1))[0];
    if (!m) throw new Error('vazio');
    const ano = m.releaseDate ? new Date(m.releaseDate).getFullYear() : '—';
    await responder(sock, jid(msg), msg, `💿 *${m.collectionName || '—'}*\n${SEP}\n🎤 Artista: ${m.artistName}\n🎵 Faixa: ${m.trackName}\n📅 Ano: ${ano}\n🎧 Gênero: ${m.primaryGenreName || '—'}`);
  } catch (e) { await responder(sock, jid(msg), msg, vida.erro('Não achei esse álbum 😅')); }
}
async function buscarmusica(sock, msg, args) {
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid(msg), msg, 'Use: $buscarmusica <nome ou artista>'); return; }
  try {
    const lista = await buscarItunes(q, 5);
    if (!lista.length) throw new Error('vazio');
    const linhas = lista.map((m, i) => `${i + 1}. *${m.trackName}* — ${m.artistName}${m.trackTimeMillis ? ` (${youtube.fmtDuracao(m.trackTimeMillis / 1000)})` : ''}`);
    await responder(sock, jid(msg), msg, `🎵 *RESULTADOS*\n${SEP}\n${linhas.join('\n')}\n\nBaixa com $play <nome> ou $spotify <nome>`);
  } catch (e) { await responder(sock, jid(msg), msg, vida.erro('Não achei música com esse nome 😅')); }
}

// ---------- Admin: slowmode / soadm / fechar / abrir / aviso ----------
function configGrupo(gid) {
  const d = db.read('gruposconfig.json', {});
  return d[gid] || { slowmode: 0, soadm: false };
}
function salvarConfigGrupo(gid, cfg) {
  const d = db.read('gruposconfig.json', {});
  d[gid] = cfg;
  db.write('gruposconfig.json', d);
}
const ultimoComando = new Map();
function podeComandar(gid, id, segundos) {
  if (!segundos || segundos <= 0) return true;
  const chave = gid + ':' + id;
  const agora = Date.now();
  if (agora - (ultimoComando.get(chave) || 0) < segundos * 1000) return false;
  ultimoComando.set(chave, agora);
  return true;
}
async function guardAdmin(sock, msg) {
  const gid = jid(msg);
  if (!gid.endsWith('@g.us')) { await responder(sock, gid, msg, 'Use dentro de um grupo.'); return null; }
  const id = idDoRemetente(msg, sock);
  if (!grupo.ehDono(msg, sock) && !(id && await grupo.ehAdmin(sock, gid, id))) {
    await responder(sock, gid, msg, '🔒 Só ADM do grupo (ou o dono) pode usar isso 🛡️');
    return null;
  }
  return gid;
}
async function slowmode(sock, msg, args) {
  const gid = await guardAdmin(sock, msg); if (!gid) return;
  const cfg = configGrupo(gid);
  const arg = normalizar(args[0] || '');
  if (!arg) { await responder(sock, gid, msg, `🐢 Modo lento: *${cfg.slowmode > 0 ? cfg.slowmode + 's entre comandos' : 'desligado'}*\nUse: $slowmode <segundos> ou $slowmode off`); return; }
  if (arg === 'off' || arg === '0') cfg.slowmode = 0;
  else {
    const seg = Math.floor(num(arg) || 0);
    if (seg < 1 || seg > 3600) { await responder(sock, gid, msg, 'Use um número de 1 a 3600 segundos, ou $slowmode off'); return; }
    cfg.slowmode = seg;
  }
  salvarConfigGrupo(gid, cfg);
  await responder(sock, gid, msg, cfg.slowmode > 0 ? `🐢 Modo lento ligado: 1 comando a cada *${cfg.slowmode}s* por pessoa (ADM passa direto).` : '🐢 Modo lento desligado!');
}
async function soadm(sock, msg, args) {
  const gid = await guardAdmin(sock, msg); if (!gid) return;
  const cfg = configGrupo(gid);
  const arg = normalizar(args[0] || '');
  if (arg === 'on' || arg === 'ligar') cfg.soadm = true;
  else if (arg === 'off' || arg === 'desligar') cfg.soadm = false;
  else { await responder(sock, gid, msg, `🛡️ Só ADM usa comandos: *${cfg.soadm ? 'ligado' : 'desligado'}*\nUse: $soadm on ou $soadm off`); return; }
  salvarConfigGrupo(gid, cfg);
  await responder(sock, gid, msg, cfg.soadm ? '🛡️ Agora só ADM pode usar comandos neste grupo!' : '🛡️ Liberado: todo mundo pode usar comandos de novo!');
}
async function fechargrupo(sock, msg) {
  const gid = await guardAdmin(sock, msg); if (!gid) return;
  try {
    await sock.groupSettingUpdate(gid, 'announcement');
    await responder(sock, gid, msg, '🔒 Grupo fechado! Agora só ADM manda mensagem.');
  } catch (e) { await responder(sock, gid, msg, vida.erro('Não consegui fechar. O bot precisa ser ADM do grupo.')); }
}
async function abrirgrupo(sock, msg) {
  const gid = await guardAdmin(sock, msg); if (!gid) return;
  try {
    await sock.groupSettingUpdate(gid, 'not_announcement');
    await responder(sock, gid, msg, '🔓 Grupo aberto! Todo mundo pode mandar mensagem.');
  } catch (e) { await responder(sock, gid, msg, vida.erro('Não consegui abrir. O bot precisa ser ADM do grupo.')); }
}
async function avisoadm(sock, msg, args) {
  const gid = jid(msg);
  if (!gid.endsWith('@g.us')) { await responder(sock, gid, msg, 'Use dentro de um grupo.'); return; }
  const texto = args.join(' ').trim() || 'preciso de um ADM aqui!';
  try {
    const meta = await grupo.metadata(sock, gid);
    const adms = ((meta && meta.participants) || []).filter(p => p.admin).map(p => p.id);
    if (!adms.length) { await responder(sock, gid, msg, 'Não achei os ADMs desse grupo 😅'); return; }
    const mencoes = adms.map(id => '@' + numeroDe(id)).join(' ');
    await sock.sendMessage(gid, { text: `📢 *AVISO PROS ADMs*\n${SEP}\n${texto}\n\n${mencoes}`, mentions: adms }, { quoted: msg });
  } catch (e) { await responder(sock, gid, msg, vida.erro('Não consegui avisar os ADMs agora 😅')); }
}

module.exports = {
  configGrupo, podeComandar,
  iapoema, iarap, iacarta, iadesculpa, iaroteiro, ialegenda, iahashtag, iaapelido,
  iadesafio, iapergunta, iafilosofia, iamotivacao, iaprova, iaresumo, iacorrecao,
  aconchegar, tocaaqui, maosdadas, comer, piscar, vergonha, feliz, lobo, jogarlonge, abracarforte, chutar,
  bonito, inteligente, preguica, carisma, coragem, fofura,
  quizfutebol, quizgames, quizmusica, quizanimais, quizcomida, testeqi,
  cacapalavras, soletrando, palavraoculta, enigmas, rimas, travalingua, desafiodia,
  apelidoengracado, nomedeguerra, superpoder, vilao, quizpersonalidade,
  frasedodia, versiculo, oracao, fraseamor, frasemotivacional, dicaestudo, dicadinheiro,
  dicacelular, fatobrasil, fatomundo, proverbio, citacao, reflexao, mensagempositiva, contagemregressiva,
  km, milhas, kg, libras, metros, pes, litros, gramas, polegadas, jardas, hectares,
  celsius, fahrenheit, conversortempo,
  porcentagem, desconto, juros, regra3, mdc, mmc, fatorial, primo, romano, media,
  area, perimetro, hipotenusa, equacao, raiz, potencia,
  garimpar, lenhar, pescaria, cacada, ferreiro, alquimia, pocao, encantar, forjaritem, mapa,
  reino, castelo, exercito, dragao, montaria,
  baixaraudio, baixarvideo, capa, infoalbum, buscarmusica,
  slowmode, soadm, fechargrupo, abrirgrupo, avisoadm,
};
