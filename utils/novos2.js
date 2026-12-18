// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Comandos novos (parte 1): IA criativa, jogos, zoeira, aprender e
// extras. IA usa utils/ia.js (Pollinations gratis); jogos e listas
// sao logica local; podcast/noticias usam APIs/RSS gratis.
const axios = require('axios');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const apis = require('./apis');
const vida = require('./vida');
const rpg = require('./rpg');
const { perguntar } = require('./ia');
const { responder } = require('./header');

const SEP = vida.SEP;
const sorteia = vida.sorteia;
const { idDoRemetente } = require('./identidade');
function jid(msg) { return msg.key.remoteJid; }
// Remetente resolvido (telefone/LID, nunca o JID do grupo):
// o participant cru quebrava a conta RPG de quem criou a conta.
function remetente(msg, sock) { return idDoRemetente(msg, sock) || msg.key.remoteJid; }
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
function hashTexto(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h >>> 0);
}
function diaDoAno() {
  const agora = new Date();
  return Math.floor((agora - new Date(agora.getFullYear(), 0, 0)) / 86400000);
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
    const prompt = cfg.prompt(texto, msg, args);
    const resposta = await perguntar(prompt + ' Responda em português do Brasil, de forma direta e divertida, sem enrolação.');
    if (!resposta) {
      await responder(sock, jid(msg), msg, vida.erro('A IA não respondeu agora 😅 Ela é gratuita e tem limite diário — tenta de novo mais tarde.'));
      return;
    }
    await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.titulo}*\n${SEP}\n${resposta}`);
  };
}
const iahistoria = comandoIA({ nome: 'iahistoria', emoji: '📖', titulo: 'HISTÓRIA DA IA', precisaArg: true, uso: '<nome ou tema>', exemplo: 'um dragão que tinha medo de fogo', espera: 'sua história',
  prompt: (t) => `Crie uma história curta e emocionante (máximo 250 palavras) sobre: ${t}. Com começo, meio e um final surpreendente.` });
const iacantada = comandoIA({ nome: 'iacantada', emoji: '💘', titulo: 'CANTADA DA IA', precisaArg: false, espera: 'sua cantada',
  prompt: (t, msg, args) => `Crie uma cantada engraçada e respeitosa em português para ${alvo(msg, args).texto.replace('@', '') || 'uma pessoa especial'}. Só a cantada, sem explicação.` });
const iapiada = comandoIA({ nome: 'iapiada', emoji: '😂', titulo: 'PIADA DA IA', precisaArg: false, espera: 'sua piada',
  prompt: (t, msg) => `Conte uma piada curta e engraçada em português colocando o nome ${nome(msg)} como personagem principal.` });
const iacurriculo = comandoIA({ nome: 'iacurriculo', emoji: '📄', titulo: 'CURRÍCULO DA IA', precisaArg: true, uso: '<profissão>', exemplo: 'vendedor', espera: 'seu currículo',
  prompt: (t, msg) => `Monte um modelo de currículo simples e profissional para ${nome(msg)}, que quer trabalhar como ${t}. Inclua objetivo, experiência (com espaços para preencher), habilidades e formação. Formato pronto para copiar.` });
const iabio = comandoIA({ nome: 'iabio', emoji: '📸', titulo: 'BIO DA IA', precisaArg: false, espera: 'sua bio',
  prompt: (t, msg) => `Crie 3 opções de bio curta e estilosa para o Instagram de ${nome(msg)}${t ? ', que gosta de ' + t : ''}. Use emojis, cada bio em no máximo 2 linhas.` });
const ianomebebe = comandoIA({ nome: 'ianomebebe', emoji: '👶', titulo: 'NOMES DE BEBÊ', precisaArg: false, espera: 'os nomes de bebê',
  prompt: (t) => `Sugira 10 nomes bonitos de bebê ${t ? '(' + t + ')' : '(meninos e meninas)'} com o significado de cada um, em lista curta.` });
const ianomepet = comandoIA({ nome: 'ianomepet', emoji: '🐾', titulo: 'NOMES DE PET', precisaArg: false, espera: 'os nomes de pet',
  prompt: (t) => `Sugira 10 nomes criativos e engraçados para um pet ${t || '(cachorro ou gato)'}, em lista curta.` });
const ianomeloja = comandoIA({ nome: 'ianomeloja', emoji: '🏪', titulo: 'NOMES DE LOJA', precisaArg: true, uso: '<tipo de loja>', exemplo: 'loja de roupas', espera: 'os nomes da loja',
  prompt: (t) => `Sugira 10 nomes criativos e marcantes para uma ${t}, com uma frase curta explicando cada um.` });
const iatatuagem = comandoIA({ nome: 'iatatuagem', emoji: '🖋️', titulo: 'IDEIA DE TATUAGEM', precisaArg: false, espera: 'sua ideia de tatuagem',
  prompt: (t) => `Sugira 5 ideias de tatuagem ${t ? 'sobre ' + t : 'estilosas'} com o significado de cada uma e onde fica legal fazer. Lista curta.` });
const iatreino = comandoIA({ nome: 'iatreino', emoji: '💪', titulo: 'TREINO DA IA', precisaArg: false, espera: 'seu treino',
  prompt: (t) => `Monte um treino simples de academia para iniciante${t ? ' focado em ' + t : ''}, com exercícios, séries e repetições, dividido por dia da semana. Seja direto.` });
const iadieta = comandoIA({ nome: 'iadieta', emoji: '🥗', titulo: 'DIETA DA IA', precisaArg: false, espera: 'sua dieta',
  prompt: (t) => `Monte uma dieta simples e barata de um dia (café, almoço, lanche e janta)${t ? ' para ' + t : ' para comer melhor'}. Comidas comuns do Brasil, sem exagero.` });
const iaredacao = comandoIA({ nome: 'iaredacao', emoji: '✍️', titulo: 'REDAÇÃO DA IA', precisaArg: true, uso: '<tema>', exemplo: 'a importância da leitura', espera: 'sua redação',
  prompt: (t) => `Escreva uma redação escolar curta (introdução, desenvolvimento e conclusão) sobre o tema: ${t}. Linguagem simples, máximo 300 palavras.` });
const iacodigo = comandoIA({ nome: 'iacodigo', emoji: '💻', titulo: 'CÓDIGO EXPLICADO', precisaArg: true, uso: '<dúvida ou código>', exemplo: 'o que é uma variável em JavaScript?', espera: 'a explicação',
  prompt: (t) => `Explique de forma simples, como para um iniciante que programa pelo celular: ${t}. Use um exemplo curto de código se ajudar.` });
const iagiria = comandoIA({ nome: 'iagiria', emoji: '🗣️', titulo: 'TRADUTOR DE GÍRIA', precisaArg: true, uso: '<gíria>', exemplo: 'oxente', espera: 'a tradução da gíria',
  prompt: (t) => `Explique o que significa a gíria brasileira "${t}", de qual estado/região ela é e dê um exemplo de frase usando ela.` });

// ---------- Jogos ----------
const estados = {}; // chave: comando:jid
function estado(cmd, msg) { return estados[cmd + ':' + jid(msg)]; }
function setEstado(cmd, msg, v) { if (v) estados[cmd + ':' + jid(msg)] = v; else delete estados[cmd + ':' + jid(msg)]; }

function tabuleiro(t) { return `${t[0]} | ${t[1]} | ${t[2]}\n---------\n${t[3]} | ${t[4]} | ${t[5]}\n---------\n${t[6]} | ${t[7]} | ${t[8]}`; }
function vencedorVelha(t) {
  const l = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (const [a,b,c] of l) if (t[a] !== '⬜' && t[a] === t[b] && t[b] === t[c]) return t[a];
  return null;
}
async function velhabet(sock, msg, args) {
  const j = jid(msg); const id = remetente(msg, sock); const n = parseInt(args[0]);
  const jogo = estado('velhabet', msg);
  if (!jogo) {
    const aposta = n;
    if (!aposta || aposta < 10) { await responder(sock, j, msg, '🎲 *VELHA VALENDO MOEDAS*\n' + SEP + '\nUse: $velhabet <valor> (mínimo 10 moedas)\nEx: $velhabet 50\nGanhou, leva o dobro! Empate devolve a aposta.'); return; }
    const u = rpg.get(id);
    if (!u) { await responder(sock, j, msg, 'Cria sua conta primeiro com $criarconta ⚔️'); return; }
    if (u.moedas < aposta) { await responder(sock, j, msg, `Você só tem ${u.moedas} moedas 😅 Aposta um valor menor.`); return; }
    u.moedas -= aposta; rpg.save(id, u);
    setEstado('velhabet', msg, { t: Array(9).fill('⬜'), aposta, jogador: id });
    await responder(sock, j, msg, `🎲 *VELHA VALENDO ${aposta} MOEDAS!*\n${SEP}\nVocê é o ❌, o bot é o ⭕.\n${tabuleiro(estado('velhabet', msg).t)}\n\nJogue com: $velhabet <1-9>`);
    return;
  }
  if (jogo.jogador !== id) { await responder(sock, j, msg, 'Esse jogo já tem jogador 😅 Espera acabar pra apostar.'); return; }
  const t = jogo.t;
  if (!n || n < 1 || n > 9 || t[n - 1] !== '⬜') { await responder(sock, j, msg, 'Jogada inválida. Use $velhabet <1-9> numa casa vazia (⬜).'); return; }
  t[n - 1] = '❌';
  const fim = async (texto, premio) => {
    setEstado('velhabet', msg, null);
    const u = rpg.get(id); if (u && premio) { u.moedas += premio; rpg.save(id, u); }
    await responder(sock, j, msg, texto + (u ? `\n💰 Seu saldo: ${u.moedas} moedas.` : ''));
  };
  if (vencedorVelha(t) === '❌') { await fim(`🎉 *VOCÊ GANHOU ${jogo.aposta * 2} MOEDAS!*\n\n${tabuleiro(t)}`, jogo.aposta * 2); return; }
  if (!t.includes('⬜')) { await fim(`🤝 *EMPATE!* Aposta devolvida.\n\n${tabuleiro(t)}`, jogo.aposta); return; }
  const livres = t.map((x, i) => x === '⬜' ? i : -1).filter(i => i >= 0);
  // bot tenta ganhar ou bloquear
  let jogada = null;
  for (const simbolo of ['⭕', '❌']) {
    for (const i of livres) { const copia = t.slice(); copia[i] = simbolo; if (vencedorVelha(copia) === simbolo) { jogada = i; break; } }
    if (jogada !== null) break;
  }
  if (jogada === null) jogada = livres[Math.floor(Math.random() * livres.length)];
  t[jogada] = '⭕';
  if (vencedorVelha(t) === '⭕') { await fim(`🤖 *O BOT GANHOU!* Você perdeu ${jogo.aposta} moedas.\n\n${tabuleiro(t)}`, 0); return; }
  if (!t.includes('⬜')) { await fim(`🤝 *EMPATE!* Aposta devolvida.\n\n${tabuleiro(t)}`, jogo.aposta); return; }
  await responder(sock, j, msg, `🎲 *VELHA VALENDO ${jogo.aposta} MOEDAS*\n\n${tabuleiro(t)}\n\nSua vez: $velhabet <1-9>`);
}

// Quiz genérico: pergunta + respostas aceitas (sem acento)
function jogoQuiz(cfg) {
  return async function (sock, msg, args) {
    const j = jid(msg); const palpite = normalizar(args.join(' '));
    const atual = estado(cfg.nome, msg);
    if (atual && palpite) {
      if (palpite === 'desistir') { setEstado(cfg.nome, msg, null); await responder(sock, j, msg, `🏳️ A resposta era: *${atual.resposta}*\nManda $${cfg.nome} pra jogar de novo!`); return; }
      const acertou = atual.aceitas.some(a => palpite === a || palpite.includes(a));
      if (acertou) {
        setEstado(cfg.nome, msg, null);
        await responder(sock, j, msg, sorteia([`✅ *ACERTOU!* Era ${atual.resposta}! Parabéns, ${nome(msg)}! 🎉`, `🎯 Na mosca, ${nome(msg)}! Resposta: ${atual.resposta}!`]));
        return;
      }
      atual.tentativas++;
      if (atual.tentativas >= 3) {
        setEstado(cfg.nome, msg, null);
        await responder(sock, j, msg, `❌ Acabaram as tentativas! A resposta era: *${atual.resposta}*\nManda $${cfg.nome} pra tentar outra.`);
        return;
      }
      await responder(sock, j, msg, `❌ Não é isso... tenta de novo! (${atual.tentativas}/3 tentativas)\n💡 Dica: começa com a letra *${atual.resposta[0].toUpperCase()}*`);
      return;
    }
    const item = sorteia(cfg.itens);
    setEstado(cfg.nome, msg, { resposta: item[1], aceitas: item[2] || [normalizar(item[1])], tentativas: 0 });
    await responder(sock, j, msg, `${cfg.emoji} *${cfg.titulo}*\n${SEP}\n${item[0]}\n\nResponda com: $${cfg.nome} <resposta>`);
  };
}
const quebracabeca = jogoQuiz({ nome: 'quebracabeca', emoji: '🧩', titulo: 'QUEBRA-CABEÇA', itens: [
  ['Complete a sequência: 2, 4, 8, 16, ?', '32'], ['Complete: 1, 1, 2, 3, 5, 8, ?', '13'],
  ['🍎🍌🍎🍌🍎 ?', 'banana', ['banana', '🍌']], ['Complete: 100, 90, 80, 70, ?', '60'],
  ['Se 3 gatos pegam 3 ratos em 3 minutos, quantos gatos pegam 100 ratos em 100 minutos?', '3', ['3', 'tres']],
  ['Complete: A, C, E, G, ?', 'I', ['i']], ['Quanto é metade de 2 + 2?', '3', ['3', 'tres']],
  ['🌕🌖🌗🌘 ?', 'lua nova', ['lua nova', '🌑']], ['Complete: 5, 10, 20, 40, ?', '80'],
  ['Um tijolo pesa 1kg + meio tijolo. Quanto pesa o tijolo?', '2kg', ['2', 'dois']],
]});
const jogocores = jogoQuiz({ nome: 'jogocores', emoji: '🎨', titulo: 'ADIVINHE A COR', itens: [
  ['🔴🟠🟡🟢🔵🟣 Qual cor vem depois do azul no arco-íris?', 'roxo', ['roxo', 'violeta']],
  ['Misturando azul + amarelo, que cor sai?', 'verde'], ['Misturando vermelho + branco, que cor sai?', 'rosa'],
  ['Misturando preto + branco, que cor sai?', 'cinza'], ['Qual é a cor do céu num dia limpo?', 'azul'],
  ['Qual cor é a mistura de vermelho + azul?', 'roxo', ['roxo', 'violeta']],
  ['Qual é a cor da grama?', 'verde'], ['Qual é a cor do sol no desenho das crianças?', 'amarelo'],
]});
const capital = jogoQuiz({ nome: 'capital', emoji: '🌍', titulo: 'ADIVINHE A CAPITAL', itens: [
  ['Qual é a capital do Japão?', 'Tóquio', ['toquio']], ['Qual é a capital da França?', 'Paris', ['paris']],
  ['Qual é a capital da Argentina?', 'Buenos Aires', ['buenos aires']], ['Qual é a capital de Portugal?', 'Lisboa', ['lisboa']],
  ['Qual é a capital do Canadá?', 'Ottawa', ['ottawa', 'otawa']], ['Qual é a capital da Austrália?', 'Camberra', ['camberra', 'canberra']],
  ['Qual é a capital da Alemanha?', 'Berlim', ['berlim']], ['Qual é a capital do México?', 'Cidade do México', ['cidade do mexico']],
  ['Qual é a capital da Coreia do Sul?', 'Seul', ['seul']], ['Qual é a capital do Egito?', 'Cairo', ['cairo']],
]});
const bandeira = jogoQuiz({ nome: 'bandeira', emoji: '🏳️', titulo: 'ADIVINHE A BANDEIRA', itens: [
  ['🇯🇵 Que país é esse?', 'Japão', ['japao']], ['🇦🇷 Que país é esse?', 'Argentina', ['argentina']],
  ['🇵🇹 Que país é esse?', 'Portugal', ['portugal']], ['🇨🇦 Que país é esse?', 'Canadá', ['canada']],
  ['🇩🇪 Que país é esse?', 'Alemanha', ['alemanha']], ['🇰🇷 Que país é esse?', 'Coreia do Sul', ['coreia']],
  ['🇮🇹 Que país é esse?', 'Itália', ['italia']], ['🇲🇽 Que país é esse?', 'México', ['mexico']],
  ['🇪🇸 Que país é esse?', 'Espanha', ['espanha']], ['🇺🇸 Que país é esse?', 'Estados Unidos', ['estados unidos', 'eua', 'america']],
]});
const filmeemoji = jogoQuiz({ nome: 'filmeemoji', emoji: '🎬', titulo: 'FILME POR EMOJI', itens: [
  ['🦁👑 Que filme é esse?', 'O Rei Leão', ['rei leao']], ['🚢🧊💔 Que filme é esse?', 'Titanic', ['titanic']],
  ['🕷️👨 Que filme é esse?', 'Homem-Aranha', ['homem aranha', 'aranha']], ['🦖🏝️ Que filme é esse?', 'Jurassic Park', ['jurassic']],
  ['🧙⚡👓 Que filme é esse?', 'Harry Potter', ['harry potter', 'potter']], ['🐠🔍 Que filme é esse?', 'Procurando Nemo', ['nemo']],
  ['🦇🌃 Que filme é esse?', 'Batman', ['batman']], ['👽🚲🌕 Que filme é esse?', 'E.T.', ['et', 'e t']],
  ['❄️👸⛄ Que filme é esse?', 'Frozen', ['frozen']], ['🏎️⚡ Que filme é esse?', 'Carros', ['carros']],
]});
const musicaemoji = jogoQuiz({ nome: 'musicaemoji', emoji: '🎵', titulo: 'MÚSICA POR EMOJI', itens: [
  ['🎂🎉👏 Que música é essa?', 'Parabéns pra Você', ['parabens']], ['🌙⭐😴 Que música de ninar é essa?', 'Nana Neném', ['nana', 'dorme nenem']],
  ['🐸💧🦶 Que música infantil é essa?', 'O Sapo Não Lava o Pé', ['sapo']], ['🕷️🧱🌧️ Que música infantil é essa?', 'A Dona Aranha', ['aranha']],
  ['🎄🎅🔔 Que música de Natal é essa?', 'Jingle Bells', ['jingle', 'bate o sino']], ['🦋🌸 Que música infantil é essa?', 'Borboletinha', ['borboletinha', 'borboleta']],
  ['🚣🌊 Que música infantil é essa?', 'A Canoa Virou', ['canoa']], ['🐥🎨 Que música infantil é essa?', 'Pintinho Amarelinho', ['pintinho']],
]});
const jogoanimal = jogoQuiz({ nome: 'jogoanimal', emoji: '🐾', titulo: 'ADIVINHE O ANIMAL', itens: [
  ['Sou o maior animal terrestre, tenho tromba. Quem sou eu?', 'elefante'], ['Tenho pescoço comprido e como folhas das árvores. Quem sou eu?', 'girafa'],
  ['Sou o rei da selva e tenho juba. Quem sou eu?', 'leão', ['leao']], ['Ando devagar e carrego minha casa nas costas. Quem sou eu?', 'tartaruga'],
  ['Pulo muito, guardo o filhote na bolsa e vivo na Austrália. Quem sou eu?', 'canguru'],
  ['Sou preto e branco, como bambu e vivo na China. Quem sou eu?', 'panda'],
  ['Tenho 8 patas e teço teias. Quem sou eu?', 'aranha'], ['Sou o maior animal do oceano. Quem sou eu?', 'baleia'],
  ['Repito o que você fala e tenho bico curvo. Quem sou eu?', 'papagaio'], ['Durmo de cabeça para baixo e voo à noite. Quem sou eu?', 'morcego'],
]});
const jogoprofissao = jogoQuiz({ nome: 'jogoprofissao', emoji: '👷', titulo: 'ADIVINHE A PROFISSÃO', itens: [
  ['Apago incêndios e salvo pessoas. Quem sou eu?', 'bombeiro'], ['Cuido dos doentes no hospital. Quem sou eu?', 'médico', ['medico', 'medica']],
  ['Ensino na escola. Quem sou eu?', 'professor', ['professor', 'professora']], ['Faço pão bem cedinho. Quem sou eu?', 'padeiro'],
  ['Corto cabelo no salão. Quem sou eu?', 'cabeleireiro', ['cabeleireiro', 'barbeiro']],
  ['Piloto avião pelo mundo. Quem sou eu?', 'piloto'], ['Conserto carros na oficina. Quem sou eu?', 'mecânico', ['mecanico']],
  ['Faço comida gostosa no restaurante. Quem sou eu?', 'cozinheiro', ['cozinheiro', 'chef']],
  ['Prendo bandidos e protejo a cidade. Quem sou eu?', 'policial', ['policial', 'policia']],
  ['Construo casas tijolo por tijolo. Quem sou eu?', 'pedreiro'],
]});

async function numerosecreto(sock, msg, args) {
  const j = jid(msg); const chute = parseInt(args[0]);
  let jogo = estado('numerosecreto', msg);
  if (!jogo) {
    jogo = { segredo: 1 + Math.floor(Math.random() * 1000), tentativas: 0 };
    setEstado('numerosecreto', msg, jogo);
    await responder(sock, j, msg, `🔢 *NÚMERO SECRETO*\n${SEP}\nPensei num número de 1 a 1000!\nChuta com: $numerosecreto <número>`);
    return;
  }
  if (!chute) { await responder(sock, j, msg, `Chuta um número de 1 a 1000: $numerosecreto <número> (já foram ${jogo.tentativas} tentativas)`); return; }
  jogo.tentativas++;
  if (chute === jogo.segredo) {
    setEstado('numerosecreto', msg, null);
    await responder(sock, j, msg, `🎉 *ACERTOU, ${nome(msg)}!* O número era ${chute}!\nTentativas: ${jogo.tentativas} ${jogo.tentativas <= 10 ? '🏆 Você é um gênio!' : '😄'}`);
    return;
  }
  await responder(sock, j, msg, chute < jogo.segredo
    ? `⬆️ Maior que ${chute}! (tentativa ${jogo.tentativas})`
    : `⬇️ Menor que ${chute}! (tentativa ${jogo.tentativas})`);
}

const verdades = ['Qual foi a coisa mais vergonhosa que você já fez?', 'Você já stalkou o ex nas redes sociais?', 'Qual é o seu maior medo?', 'Você já mentiu hoje? Sobre o quê?', 'Qual foi a pior nota que você já tirou?', 'Você já comeu comida que caiu no chão?', 'Qual é o segredo que você nunca contou pra ninguém aqui?', 'Você já fingiu estar doente pra faltar?'];
const consequencias = ['Manda um áudio cantando o refrão da sua música favorita!', 'Muda sua foto de perfil por 1 hora para o que o grupo escolher!', 'Manda uma foto fazendo careta!', 'Escreve "eu amo o M4 BOT" 5 vezes seguidas!', 'Manda um áudio imitando um animal que o grupo escolher!', 'Fica 10 minutos sem mandar mensagem!', 'Manda a última foto da sua galeria (se for apropriada)!', 'Troca seu nome no grupo por "fã do M4 BOT" por 1 dia!'];
async function verdadeconsequencia(sock, msg) {
  const verdade = Math.random() < 0.5;
  await responder(sock, jid(msg), msg, verdade
    ? `💬 *VERDADE!*\n${SEP}\n${sorteia(verdades)}`
    : `🔥 *CONSEQUÊNCIA!*\n${SEP}\n${sorteia(consequencias)}`);
}
const quememaisPerguntas = ['dormir até tarde', 'esquecer o aniversário de alguém', 'comer o último pedaço de pizza', 'ficar rico um dia', 'chorar vendo filme', 'chegar atrasado', 'perder o celular', 'virar famoso na internet', 'comer besteira todo dia', 'dormir na aula ou no trabalho'];
async function quememais(sock, msg) {
  const j = jid(msg);
  let escolhido = null;
  if (j.endsWith('@g.us')) {
    try {
      const meta = await sock.groupMetadata(j);
      const pessoas = (meta.participants || []).map(p => p.id).filter(Boolean);
      if (pessoas.length) escolhido = sorteia(pessoas);
    } catch (e) { /* segue sem marcar */ }
  }
  const pergunta = sorteia(quememaisPerguntas);
  if (escolhido) {
    await sock.sendMessage(j, { text: `🤔 *QUEM É MAIS PROVÁVEL...*\n${SEP}\nQuem é mais provável de ${pergunta}?\n\nO bot acha que é @${numeroDe(escolhido)}! 😂`, mentions: [escolhido] }, { quoted: msg });
  } else {
    await responder(sock, j, msg, `🤔 *QUEM É MAIS PROVÁVEL...*\n${SEP}\nQuem é mais provável de ${pergunta}?\nMarca a pessoa aí! 👀`);
  }
}
const preferencias = [['pizza', 'hambúrguer'], ['praia', 'montanha'], ['filme', 'série'], ['cachorro', 'gato'], ['verão', 'inverno'], ['futebol', 'videogame'], ['doce', 'salgado'], ['madrugar', 'dormir tarde'], ['cidade', 'interior'], ['chocolate', 'sorvete']];
async function prefere(sock, msg) {
  const [a, b] = sorteia(preferencias);
  await responder(sock, jid(msg), msg, `🤷 *VOCÊ PREFERE?*\n${SEP}\n🅰️ ${a}\n🅱️ ${b}\n\nResponde aí no grupo! 👀`);
}
async function cacatesouro(sock, msg, args) {
  const j = jid(msg); const n = parseInt(args[0]);
  let jogo = estado('cacatesouro', msg);
  const grade = (jogo) => {
    let s = '';
    for (let i = 1; i <= 9; i++) { s += jogo.cavados.includes(i) ? '🕳️' : '⬜'; if (i % 3 === 0) s += '\n'; }
    return s.trim();
  };
  if (!jogo) {
    jogo = { tesouro: 1 + Math.floor(Math.random() * 9), cavados: [] };
    setEstado('cacatesouro', msg, jogo);
    await responder(sock, j, msg, `🏴‍☠️ *CAÇA AO TESOURO!*\n${SEP}\nEscondi um tesouro de 50 moedas num desses 9 lugares:\n${grade(jogo)}\n\nCava com: $cacatesouro <1-9> (conta da esquerda pra direita, de cima pra baixo)`);
    return;
  }
  if (!n || n < 1 || n > 9) { await responder(sock, j, msg, `Cava num lugar de 1 a 9: $cacatesouro <1-9>\n${grade(jogo)}`); return; }
  if (jogo.cavados.includes(n)) { await responder(sock, j, msg, 'Aí já cavaram e não tinha nada 😅 Escolhe outro lugar!'); return; }
  if (n === jogo.tesouro) {
    setEstado('cacatesouro', msg, null);
    const id = remetente(msg, sock); const u = rpg.get(id);
    let extra = '\nCria conta com $criarconta pra guardar moedas da próxima vez!';
    if (u) { u.moedas += 50; rpg.save(id, u); extra = `\n💰 +50 moedas! Saldo: ${u.moedas} moedas.`; }
    await responder(sock, j, msg, `🎉 *${nome(msg)} ACHOU O TESOURO!* 🏴‍☠️💰${extra}`);
    return;
  }
  jogo.cavados.push(n);
  await responder(sock, j, msg, `🕳️ Nada aqui, ${nome(msg)}... continua cavando!\n${grade(jogo)}`);
}
const roletaCooldown = {};
async function roletapremio(sock, msg) {
  const j = jid(msg); const id = remetente(msg, sock);
  const agora = Date.now();
  if (roletaCooldown[id] && agora - roletaCooldown[id] < 3600000) {
    const min = Math.ceil((3600000 - (agora - roletaCooldown[id])) / 60000);
    await responder(sock, j, msg, `🎡 A roleta tá descansando 😅 Volta em ${min} min!`);
    return;
  }
  roletaCooldown[id] = agora;
  const premios = [0, 10, 20, 50, 50, 100, 100, 200, 500, 0];
  const premio = sorteia(premios);
  const u = rpg.get(id);
  let extra = '';
  if (premio > 0 && u) { u.moedas += premio; rpg.save(id, u); extra = `\n💰 Saldo: ${u.moedas} moedas.`; }
  else if (premio > 0) extra = '\nCria conta com $criarconta pra guardar o prêmio da próxima vez!';
  await responder(sock, j, msg, premio > 0
    ? `🎡 *ROLETA DO PRÊMIO*\n${SEP}\nGirando... girando...\n🎉 Você ganhou *${premio} moedas*, ${nome(msg)}!${extra}`
    : `🎡 *ROLETA DO PRÊMIO*\n${SEP}\nGirando... girando...\n😅 Não foi dessa vez, ${nome(msg)}. Volta em 1 hora!`);
}
async function bingo(sock, msg) {
  const j = jid(msg); const id = remetente(msg, sock);
  let jogo = estado('bingo', msg);
  if (!jogo) { jogo = { sorteados: [], cartelas: {} }; setEstado('bingo', msg, jogo); }
  if (!jogo.cartelas[id]) {
    const numeros = new Set();
    while (numeros.size < 15) numeros.add(1 + Math.floor(Math.random() * 75));
    jogo.cartelas[id] = [...numeros].sort((a, b) => a - b);
  }
  const cartela = jogo.cartelas[id];
  const marcados = cartela.map(n => jogo.sorteados.includes(n) ? `✅${n}` : `${n}`).join(' ');
  await responder(sock, j, msg, `🎱 *BINGO M4 BOT*\n${SEP}\nSua cartela, ${nome(msg)}:\n${marcados}\n\nSorteados (${jogo.sorteados.length}): ${jogo.sorteados.join(', ') || 'nenhum ainda'}\n\nSortear número: $bingonumero`);
}
async function bingonumero(sock, msg) {
  const j = jid(msg);
  let jogo = estado('bingo', msg);
  if (!jogo) { await responder(sock, j, msg, '🎱 Nenhum bingo rolando! Começa com $bingo pra pegar sua cartela.'); return; }
  if (jogo.sorteados.length >= 75) { setEstado('bingo', msg, null); await responder(sock, j, msg, '🎱 Acabaram os números! Manda $bingo pra começar outro jogo.'); return; }
  let n;
  do { n = 1 + Math.floor(Math.random() * 75); } while (jogo.sorteados.includes(n));
  jogo.sorteados.push(n);
  const vencedores = Object.entries(jogo.cartelas)
    .filter(([, cartela]) => cartela.every(x => jogo.sorteados.includes(x)))
    .map(([id]) => id);
  if (vencedores.length) {
    setEstado('bingo', msg, null);
    await sock.sendMessage(j, { text: `🎱 Saiu o número *${n}*!\n${SEP}\n🎉 *BINGO!!!* ${vencedores.map(id => '@' + numeroDe(id)).join(' ')} completou a cartela e venceu! 🏆`, mentions: vencedores }, { quoted: msg });
    return;
  }
  await responder(sock, j, msg, `🎱 Saiu o número *${n}*!\nSorteados (${jogo.sorteados.length}): ${jogo.sorteados.join(', ')}\nConfere sua cartela com $bingo`);
}

// ---------- Zoeira ----------
async function fatossobre(sock, msg, args) {
  const a = alvo(msg, args);
  const fatos = [
    `${a.texto} já zerou o jogo da vida, só tá jogando o modo livre agora 😎`,
    `Cientistas confirmam: ${a.texto} é 90% água e 10% lenda 💧🔥`,
    `${a.texto} não dorme, só recarrega as energias igual celular 🔋`,
    `O Google pesquisou ${a.texto} pra aprender umas coisas 🔍`,
    `${a.texto} já venceu o Wi-Fi numa queda de braço 📶💪`,
    `Quando ${a.texto} entra no grupo, até o bot fica online mais rápido ⚡`,
    `${a.texto} tem tanta sorte que o trevo de 4 folhas procura ele(a) 🍀`,
  ];
  await responderMencao(sock, msg, `🤯 *FATOS SOBRE ${a.texto.toUpperCase()}*\n${SEP}\n• ${sorteia(fatos)}\n• ${sorteia(fatos)}`, a.mentions);
}
async function suamae(sock, msg) {
  const piadas = [
    'Sua mãe é tão legal que até o M4 BOT pede conselho pra ela 😄',
    'Sua mãe cozinha tão bem que restaurante chique pede a receita dela 🍽️',
    'Sua mãe é tão forte que abre pote de conserva só olhando 💪',
    'Sua mãe tem um coração tão grande que cabe o grupo inteiro ❤️',
    'Sua mãe é tão esperta que ela já sabia dessa piada antes de eu contar 😂',
    'Sua mãe dança tão bem que a festa só começa quando ela chega 💃',
  ];
  await responder(sock, jid(msg), msg, `😂 *SUA MÃE...*\n${SEP}\n${sorteia(piadas)}`);
}
async function trollar(sock, msg, args) {
  const a = alvo(msg, args);
  const trolladas = [
    `🚨 ATENÇÃO: ${a.texto} foi promovido(a) a presidente do grupo... brincadeira, senta lá 😂`,
    `${a.texto}, seu prêmio de 1 milhão de moedas chegou! ...era só teste, foi mal 🤣`,
    `Parabéns ${a.texto}, você ganhou um iPhone! Clique aqui: link-que-nao-existe 😜`,
    `${a.texto} acabou de ganhar o título de pessoa mais trollada do grupo 🏆😂`,
    `⚠️ ${a.texto}, detectamos que você é muito bonito(a). Isso é um alerta, não um erro 😎`,
  ];
  await responderMencao(sock, msg, sorteia(trolladas), a.mentions);
}
async function susto(sock, msg) {
  await responder(sock, jid(msg), msg, `👻\n\n\n*BUUUUUUU!* 😱\n${SEP}\nTe assustei, ${nome(msg)}? 😂`);
}
async function grito(sock, msg, args) {
  const texto = (args.join(' ') || 'AAAAAA').toUpperCase();
  await responder(sock, jid(msg), msg, `📢 *${texto}!!!*\n${SEP}\n${texto.split('').join(' ')} 😂`);
}
async function mimica(sock, msg) {
  const desafios = ['um macaco comendo banana 🐒', 'alguém escovando os dentes 🪥', 'um jogador fazendo gol ⚽', 'alguém andando de bicicleta 🚲', 'um gato caçando um rato 🐱', 'alguém tocando guitarra 🎸', 'um pinguim andando no gelo 🐧', 'alguém nadando 🏊'];
  await responder(sock, jid(msg), msg, `🎭 *MÍMICA!*\n${SEP}\n${nome(msg)}, faz a mímica de: *${sorteia(desafios)}*\nGrupo, adivinha o que é! 👀`);
}
async function imitacao(sock, msg, args) {
  const a = alvo(msg, args);
  const frases = [
    `"oi gente, cheguei" — ${a.texto} entrando no grupo 😂`,
    `"alguém viu meu carregador?" — ${a.texto} todo dia 🔌`,
    `"só mais 5 minutinhos" — ${a.texto} acordando ⏰`,
    `"tô com fome" — ${a.texto} 10 minutos depois de comer 🍔`,
    `"já tô chegando" — ${a.texto} ainda em casa 🏠😂`,
  ];
  await responderMencao(sock, msg, `🎤 *IMITAÇÃO*\n${SEP}\n${sorteia(frases)}`, a.mentions);
}
const UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
async function baixarTTS(texto) {
  const r = await axios.get(apis.get('audio') + '/translate_tts', {
    params: { ie: 'UTF-8', tl: 'pt-BR', client: 'tw-ob', q: texto.slice(0, 200) },
    responseType: 'arraybuffer', timeout: 15000, headers: { 'User-Agent': UA },
  });
  const buf = Buffer.from(r.data);
  if (!buf.length) throw new Error('audio vazio');
  return buf;
}
function comandoVoz(cfg) {
  return async function (sock, msg, args) {
    const texto = args.join(' ').trim();
    if (!texto) { await responder(sock, jid(msg), msg, `Use: $${cfg.nome} <texto>\nEx: $${cfg.nome} ${cfg.exemplo}`); return; }
    await responder(sock, jid(msg), msg, vida.espera(cfg.espera));
    try {
      const original = await baixarTTS(texto);
      let audio = original;
      // Tenta mudar o tom com ffmpeg; sem ffmpeg, manda o áudio normal.
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4voz-'));
      const entrada = path.join(dir, 'in.mp3'); const saida = path.join(dir, 'out.mp3');
      try {
        fs.writeFileSync(entrada, original);
        await new Promise((resolve, reject) => {
          execFile('ffmpeg', ['-y', '-i', entrada, '-filter:a', `asetrate=44100*${cfg.fator},aresample=44100,atempo=${(1 / cfg.fator).toFixed(3)}`, saida],
            { timeout: 30000 }, (err) => err ? reject(err) : resolve());
        });
        const convertido = fs.readFileSync(saida);
        if (convertido.length) audio = convertido;
      } catch (e) { /* sem ffmpeg: audio normal */ }
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
      const { extrairAudioInfo } = require('./sticker');
      const opus = await extrairAudioInfo(audio, 0, 'opus').catch(() => null);
      if (opus) {
        await sock.sendMessage(jid(msg), { audio: opus.buffer, mimetype: 'audio/ogg; codecs=opus', ptt: true, seconds: Math.max(1, Math.round(opus.segundos)) }, { quoted: msg });
      } else {
        const { normalizarAudioWhatsapp } = require('./video');
        const pronto = await normalizarAudioWhatsapp(audio, { minSegundos: 0.3 }).catch(() => null);
        if (!pronto) throw new Error('audio nao validou');
        await sock.sendMessage(jid(msg), { audio: pronto.buf, mimetype: pronto.mimetype, ptt: false, seconds: Math.max(1, Math.round(pronto.segundos)) }, { quoted: msg });
      }
    } catch (e) {
      await responder(sock, jid(msg), msg, vida.erro('gerar o áudio agora. Tenta de novo daqui a pouco.'));
    }
  };
}
const vozgrossa = comandoVoz({ nome: 'vozgrossa', fator: 0.7, exemplo: 'eu sou o chefão', espera: 'sua voz grossa' });
const vozfina = comandoVoz({ nome: 'vozfina', fator: 1.6, exemplo: 'oi gente, tudo bem?', espera: 'sua voz fina' });
async function textoemoji(sock, msg, args) {
  const texto = args.join(' ').trim();
  if (!texto) { await responder(sock, jid(msg), msg, 'Use: $textoemoji <texto>\nEx: $textoemoji ola'); return; }
  const convertido = texto.toLowerCase().split('').map(c => {
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 97);
    if (c >= '0' && c <= '9') return c + '️⃣';
    return c === ' ' ? '   ' : c;
  }).join(' ');
  await responder(sock, jid(msg), msg, convertido.slice(0, 1500));
}
async function textogrande(sock, msg, args) {
  const texto = args.join(' ').trim();
  if (!texto) { await responder(sock, jid(msg), msg, 'Use: $textogrande <texto>\nEx: $textogrande gol'); return; }
  await responder(sock, jid(msg), msg, `*${texto.toUpperCase().split('').join(' ')}*`);
}
async function textoarcoiris(sock, msg, args) {
  const texto = args.join(' ').trim();
  if (!texto) { await responder(sock, jid(msg), msg, 'Use: $textoarcoiris <texto>\nEx: $textoarcoiris eu amo o m4 bot'); return; }
  const cores = ['🟥', '🟧', '🟨', '🟩', '🟦', '🟪'];
  const convertido = texto.split(/\s+/).map((p, i) => `${cores[i % cores.length]} ${p}`).join(' ');
  await responder(sock, jid(msg), msg, `🌈 ${convertido}`);
}
async function textoinvisivel(sock, msg, args) {
  const texto = args.join(' ').trim();
  if (!texto) { await responder(sock, jid(msg), msg, 'Use: $textoinvisivel <texto>\nEx: $textoinvisivel segredo'); return; }
  const invisivel = texto.split('').map(() => '​').join('') + '⁠';
  await sock.sendMessage(jid(msg), { text: invisivel }, { quoted: msg });
  await responder(sock, jid(msg), msg, '👻 Mandei a mensagem invisível aí em cima! (o WhatsApp não mostra texto invisível de verdade, é só zoeira 😂)');
}

// ---------- Aprender ----------
async function tabuada(sock, msg, args) {
  const n = parseInt(args[0]);
  if (!n || n < 1 || n > 100) { await responder(sock, jid(msg), msg, 'Use: $tabuada <número de 1 a 100>\nEx: $tabuada 7'); return; }
  const linhas = [];
  for (let i = 1; i <= 10; i++) linhas.push(`${n} x ${i} = ${n * i}`);
  await responder(sock, jid(msg), msg, `✖️ *TABUADA DO ${n}*\n${SEP}\n${linhas.join('\n')}`);
}
const formulas = {
  formulamat: ['🧮 *FÓRMULAS DE MATEMÁTICA*', [
    'Área do quadrado: lado²', 'Área do retângulo: base x altura', 'Área do triângulo: (base x altura) / 2',
    'Área do círculo: π x raio²', 'Bhaskara: x = (-b ± √(b² - 4ac)) / 2a', 'Teorema de Pitágoras: a² = b² + c²',
    'Porcentagem: (parte / total) x 100', 'Média: soma dos valores / quantidade',
    'Perímetro do quadrado: 4 x lado', 'Volume do cubo: lado³',
  ]],
  formulafisica: ['⚛️ *FÓRMULAS DE FÍSICA*', [
    'Velocidade média: Vm = ΔS / Δt', 'Força: F = m x a', 'Peso: P = m x g (g ≈ 10 m/s²)',
    'Energia cinética: Ec = (m x v²) / 2', 'Trabalho: τ = F x d', 'Potência: P = τ / Δt',
    'Lei de Ohm: U = R x i', 'Pressão: p = F / A', 'Densidade: d = m / V', 'Frequência: f = 1 / T',
  ]],
  formulaquimica: ['🧪 *FÓRMULAS DE QUÍMICA*', [
    'Água: H₂O', 'Gás carbônico: CO₂', 'Oxigênio: O₂', 'Sal de cozinha: NaCl',
    'Ácido clorídrico: HCl', 'Soda cáustica: NaOH', 'Glicose: C₆H₁₂O₆', 'Metano: CH₄',
    'Amônia: NH₃', 'Álcool (etanol): C₂H₅OH', 'pH menor que 7 = ácido, maior que 7 = básico',
  ]],
};
function comandoFormula(chave) {
  return async function (sock, msg) {
    const [titulo, lista] = formulas[chave];
    await responder(sock, jid(msg), msg, `${titulo}\n${SEP}\n${lista.map(f => '• ' + f).join('\n')}`);
  };
}
const formulamat = comandoFormula('formulamat');
const formulafisica = comandoFormula('formulafisica');
const formulaquimica = comandoFormula('formulaquimica');
const verbosIrregulares = {
  ser: ['sou', 'és', 'é', 'somos', 'sois', 'são'], estar: ['estou', 'estás', 'está', 'estamos', 'estais', 'estão'],
  ter: ['tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'], ir: ['vou', 'vais', 'vai', 'vamos', 'ides', 'vão'],
  fazer: ['faço', 'fazes', 'faz', 'fazemos', 'fazeis', 'fazem'], poder: ['posso', 'podes', 'pode', 'podemos', 'podeis', 'podem'],
  querer: ['quero', 'queres', 'quer', 'queremos', 'quereis', 'querem'], saber: ['sei', 'sabes', 'sabe', 'sabemos', 'sabeis', 'sabem'],
  dizer: ['digo', 'dizes', 'diz', 'dizemos', 'dizeis', 'dizem'], ver: ['vejo', 'vês', 'vê', 'vemos', 'vedes', 'veem'],
  vir: ['venho', 'vens', 'vem', 'vimos', 'vindes', 'vêm'], dar: ['dou', 'dás', 'dá', 'damos', 'dais', 'dão'],
};
async function verbo(sock, msg, args) {
  const v = normalizar(args[0] || '');
  if (!v) { await responder(sock, jid(msg), msg, 'Use: $verbo <verbo>\nEx: $verbo cantar'); return; }
  let formas = verbosIrregulares[v];
  if (!formas) {
    const radical = v.slice(0, -2); const fim = v.slice(-2);
    if (fim === 'ar') formas = [radical + 'o', radical + 'as', radical + 'a', radical + 'amos', radical + 'ais', radical + 'am'];
    else if (fim === 'er') formas = [radical + 'o', radical + 'es', radical + 'e', radical + 'emos', radical + 'eis', radical + 'em'];
    else if (fim === 'ir') formas = [radical + 'o', radical + 'es', radical + 'e', radical + 'imos', radical + 'is', radical + 'em'];
  }
  if (!formas) { await responder(sock, jid(msg), msg, `Não conheço o verbo "${args[0]}" 😅 Tenta um terminado em -ar, -er ou -ir. Ex: $verbo cantar`); return; }
  const pessoas = ['Eu', 'Tu', 'Ele/Ela', 'Nós', 'Vós', 'Eles/Elas'];
  await responder(sock, jid(msg), msg, `📚 *VERBO ${v.toUpperCase()}* (presente)\n${SEP}\n${pessoas.map((p, i) => `${p} ${formas[i]}`).join('\n')}`);
}
const sinonimos = { feliz: 'alegre, contente, radiante', triste: 'abatido, melancólico, desanimado', grande: 'enorme, gigante, imenso', pequeno: 'minúsculo, miúdo, reduzido', bonito: 'lindo, belo, formoso', feio: 'horrendo, desagradável', rapido: 'veloz, ágil, ligeiro', lento: 'devagar, vagaroso', casa: 'lar, moradia, residência', carro: 'automóvel, veículo', amigo: 'companheiro, parceiro, colega', amor: 'carinho, afeto, paixão', medo: 'receio, temor, pavor', coragem: 'bravura, ousadia, valentia', inteligente: 'esperto, sábio, astuto', comecar: 'iniciar, principiar', terminar: 'acabar, concluir, finalizar', falar: 'dizer, conversar, expressar', olhar: 'ver, observar, enxergar', dinheiro: 'grana, capital, verba' };
const antonimos = { feliz: 'triste', triste: 'feliz', grande: 'pequeno', pequeno: 'grande', bonito: 'feio', feio: 'bonito', rapido: 'lento', lento: 'rápido', alto: 'baixo', baixo: 'alto', quente: 'frio', frio: 'quente', dia: 'noite', noite: 'dia', amor: 'ódio', coragem: 'medo', comecar: 'terminar', terminar: 'começar', abrir: 'fechar', fechar: 'abrir', subir: 'descer', descer: 'subir', entrar: 'sair', sair: 'entrar', rico: 'pobre', pobre: 'rico', forte: 'fraco', fraco: 'forte', novo: 'velho', velho: 'novo' };
function comandoPalavra(cfg) {
  return async function (sock, msg, args) {
    const palavra = (args[0] || '').trim();
    if (!palavra) { await responder(sock, jid(msg), msg, `Use: $${cfg.nome} <palavra>\nEx: $${cfg.nome} ${cfg.exemplo}`); return; }
    const local = cfg.dicionario[normalizar(palavra)];
    if (local) { await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.titulo} DE "${palavra.toUpperCase()}"*\n${SEP}\n${local}`); return; }
    await responder(sock, jid(msg), msg, vida.espera('a resposta'));
    const resposta = await perguntar(`Qual é ${cfg.pergunta} da palavra "${palavra}" em português? Responda só com ${cfg.resposta}, sem enrolação.`);
    if (!resposta) { await responder(sock, jid(msg), msg, vida.erro(`Não achei ${cfg.titulo.toLowerCase()} de "${palavra}" agora 😅`)); return; }
    await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.titulo} DE "${palavra.toUpperCase()}"*\n${SEP}\n${resposta}`);
  };
}
const sinonimo = comandoPalavra({ nome: 'sinonimo', emoji: '🔤', titulo: 'SINÔNIMOS', exemplo: 'feliz', dicionario: sinonimos, pergunta: 'o sinônimo', resposta: 'os sinônimos separados por vírgula' });
const antonimo = comandoPalavra({ nome: 'antonimo', emoji: '🔄', titulo: 'ANTÔNIMO', exemplo: 'grande', dicionario: antonimos, pergunta: 'o antônimo (oposto)', resposta: 'o antônimo' });
async function significado(sock, msg, args) {
  const palavra = (args[0] || '').trim();
  if (!palavra) { await responder(sock, jid(msg), msg, 'Use: $significado <palavra>\nEx: $significado saudade'); return; }
  await responder(sock, jid(msg), msg, vida.espera('o significado'));
  try {
    const r = await axios.get('https://api.dicionario-aberto.net/word/' + encodeURIComponent(palavra.toLowerCase()), { timeout: 12000 });
    const xml = (Array.isArray(r.data) ? r.data[0] : r.data)?.xml || '';
    const m = xml.match(/<def>([\s\S]*?)<\/def>/);
    const def = m ? m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split('. ')[0] : '';
    if (def) { await responder(sock, jid(msg), msg, `📖 *${palavra.toUpperCase()}*\n${SEP}\n${def}.`); return; }
    throw new Error('sem definicao');
  } catch (e) {
    const resposta = await perguntar(`O que significa a palavra "${palavra}" em português? Explique em uma frase simples.`);
    if (resposta) { await responder(sock, jid(msg), msg, `📖 *${palavra.toUpperCase()}*\n${SEP}\n${resposta}`); return; }
    await responder(sock, jid(msg), msg, vida.erro(`Não achei o significado de "${palavra}" 😅 Confere a ortografia e tenta de novo.`));
  }
}
const palavrasIngles = [['apple', 'maçã'], ['friend', 'amigo'], ['house', 'casa'], ['water', 'água'], ['book', 'livro'], ['dog', 'cachorro'], ['cat', 'gato'], ['sun', 'sol'], ['moon', 'lua'], ['love', 'amor'], ['happy', 'feliz'], ['school', 'escola'], ['food', 'comida'], ['music', 'música'], ['day', 'dia'], ['night', 'noite'], ['star', 'estrela'], ['tree', 'árvore'], ['car', 'carro'], ['money', 'dinheiro'], ['time', 'tempo'], ['work', 'trabalho'], ['game', 'jogo'], ['phone', 'celular'], ['heart', 'coração'], ['dream', 'sonho'], ['light', 'luz'], ['world', 'mundo'], ['life', 'vida'], ['smile', 'sorriso']];
const palavrasEspanhol = [['hola', 'olá'], ['gracias', 'obrigado'], ['casa', 'casa'], ['perro', 'cachorro'], ['gato', 'gato'], ['agua', 'água'], ['libro', 'livro'], ['sol', 'sol'], ['luna', 'lua'], ['amor', 'amor'], ['feliz', 'feliz'], ['escuela', 'escola'], ['comida', 'comida'], ['música', 'música'], ['día', 'dia'], ['noche', 'noite'], ['estrella', 'estrela'], ['árbol', 'árvore'], ['coche', 'carro'], ['dinero', 'dinheiro'], ['tiempo', 'tempo'], ['trabajo', 'trabalho'], ['juego', 'jogo'], ['teléfono', 'telefone'], ['corazón', 'coração'], ['sueño', 'sonho'], ['luz', 'luz'], ['mundo', 'mundo'], ['vida', 'vida'], ['sonrisa', 'sorriso']];
function comandoPalavraDia(cfg) {
  return async function (sock, msg) {
    const [palavra, traducao] = cfg.lista[diaDoAno() % cfg.lista.length];
    await responder(sock, jid(msg), msg, `${cfg.emoji} *PALAVRA DO DIA EM ${cfg.idioma}*\n${SEP}\n*${palavra}* = ${traducao}\n\nAmanhã tem outra! 📚`);
  };
}
const inglesdodia = comandoPalavraDia({ emoji: '🇺🇸', idioma: 'INGLÊS', lista: palavrasIngles });
const espanholdodia = comandoPalavraDia({ emoji: '🇪🇸', idioma: 'ESPANHOL', lista: palavrasEspanhol });
const curiosidades = {
  curiosidadehistoria: ['🏛️ *CURIOSIDADE DE HISTÓRIA*', [
    'A Grande Muralha da China tem mais de 21 mil km de extensão!',
    'Os egípcios antigos usavam mel como remédio e até como pagamento.',
    'O Brasil foi descoberto em 1500, mas só virou república em 1889.',
    'A primeira Olimpíada foi na Grécia antiga, em 776 a.C.',
    'Cleópatra viveu mais perto da invenção do iPhone do que da construção das pirâmides!',
    'Os vikings chegaram à América quase 500 anos antes de Colombo.',
    'A Torre Eiffel era para ser desmontada depois de 20 anos, mas ficou.',
    'O futebol moderno nasceu na Inglaterra em 1863.',
  ]],
  curiosidadeciencia: ['🔬 *CURIOSIDADE DE CIÊNCIA*', [
    'A água quente pode congelar mais rápido que a água fria. Isso se chama efeito Mpemba!',
    'O polvo tem 3 corações e sangue azul!',
    'Seu corpo produz cerca de 25 milhões de células novas por segundo.',
    'O mel nunca estraga: já acharam mel de 3 mil anos ainda comestível!',
    'As bananas são levemente radioativas (por causa do potássio).',
    'Um raio é 5 vezes mais quente que a superfície do Sol!',
    'O cérebro humano gera eletricidade suficiente para acender uma lâmpada fraquinha.',
    'Existem mais árvores na Terra do que estrelas na Via Láctea.',
  ]],
  curiosidadeespaco: ['🚀 *CURIOSIDADE DO ESPAÇO*', [
    'Um dia em Vênus dura mais que um ano em Vênus!',
    'A Lua está se afastando da Terra cerca de 3,8 cm por ano.',
    'Existem pegadas dos astronautas na Lua que vão durar milhões de anos.',
    'O Sol cabe cerca de 1,3 milhão de Terras dentro dele!',
    'Saturno flutuaria na água, de tão leve que é para o tamanho dele.',
    'A luz do Sol demora cerca de 8 minutos para chegar até nós.',
    'Há mais estrelas no universo do que grãos de areia em todas as praias da Terra.',
    'Marte tem o maior vulcão do sistema solar: o Monte Olimpo, com 22 km de altura!',
  ]],
  curiosidadecorpo: ['🧠 *CURIOSIDADE DO CORPO HUMANO*', [
    'Você produz cerca de 1 litro de saliva por dia!',
    'O nariz consegue lembrar de mais de 50 mil cheiros diferentes.',
    'Seu coração bate cerca de 100 mil vezes por dia.',
    'Os ossos são mais fortes que concreto, proporcionalmente.',
    'Você pisca cerca de 20 mil vezes por dia.',
    'A pele é o maior órgão do corpo e se renova a cada mês.',
    'O estômago produz uma camada nova de muco a cada 2 semanas para não se digerir.',
    'Impressões digitais também existem na língua, cada pessoa tem a sua!',
  ]],
};
function comandoCuriosidade(chave) {
  return async function (sock, msg) {
    const [titulo, lista] = curiosidades[chave];
    await responder(sock, jid(msg), msg, `${titulo}\n${SEP}\n${sorteia(lista)}`);
  };
}
const curiosidadehistoria = comandoCuriosidade('curiosidadehistoria');
const curiosidadeciencia = comandoCuriosidade('curiosidadeciencia');
const curiosidadeespaco = comandoCuriosidade('curiosidadeespaco');
const curiosidadecorpo = comandoCuriosidade('curiosidadecorpo');

// ---------- Extra ----------
async function radio(sock, msg) {
  const radios = [
    ['📻 Jovem Pan FM', 'https://jovempan.com.br/aovivo'],
    ['📻 Band FM', 'https://bandfm.band.uol.com.br'],
    ['📻 Transamérica', 'https://transamericafm.com.br'],
    ['📻 Mix FM', 'https://radiomixfm.com.br'],
    ['📻 Antena 1', 'https://antena1.com.br'],
    ['📻 CBN (notícias)', 'https://cbn.globoradio.globo.com'],
    ['📻 Kiss FM (rock)', 'https://kissfm.com.br'],
    ['📻 Nativa FM (sertanejo)', 'https://nativa.fm'],
  ];
  await responder(sock, jid(msg), msg, `📻 *RÁDIOS ONLINE*\n${SEP}\n${radios.map(r => `${r[0]}\n${r[1]}`).join('\n\n')}\n\nÉ só clicar e ouvir! 🎧`);
}
async function podcast(sock, msg, args) {
  const termo = args.join(' ').trim() || sorteia(['comédia', 'futebol', 'história', 'tecnologia', 'true crime', 'negócios']);
  await responder(sock, jid(msg), msg, vida.espera('um podcast pra você'));
  try {
    const r = await axios.get(apis.get('podcast') + '/search', {
      params: { term: termo, media: 'podcast', limit: 10, country: 'BR' }, timeout: 15000,
    });
    const resultados = (r.data && r.data.results) || [];
    if (!resultados.length) throw new Error('vazio');
    const p = sorteia(resultados);
    await responder(sock, jid(msg), msg, `🎙️ *PODCAST PRA VOCÊ*\n${SEP}\n*${p.collectionName || p.trackName}*\n👤 ${p.artistName || '—'}\n🎭 ${p.primaryGenreName || 'Podcast'}\n🔗 ${p.collectionViewUrl || ''}`);
  } catch (e) {
    await responder(sock, jid(msg), msg, vida.erro('buscar um podcast agora. Tenta de novo daqui a pouco.'));
  }
}
function parseRSS(xml, limite) {
  const itens = [];
  const blocos = String(xml || '').split(/<item>/).slice(1);
  for (const bloco of blocos) {
    const titulo = (bloco.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/) || [])[1];
    const link = (bloco.match(/<link>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/) || [])[1];
    if (titulo) itens.push({ titulo: titulo.replace(/<[^>]+>/g, '').trim(), link: (link || '').trim() });
    if (itens.length >= limite) break;
  }
  return itens;
}
function comandoNoticia(cfg) {
  return async function (sock, msg) {
    await responder(sock, jid(msg), msg, vida.espera(cfg.espera));
    try {
      const r = await axios.get(apis.get(cfg.api), { timeout: 15000, headers: { 'User-Agent': UA }, responseType: 'text' });
      const itens = parseRSS(r.data, 5);
      if (!itens.length) throw new Error('vazio');
      await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.titulo}*\n${SEP}\n${itens.map((n, i) => `${i + 1}. ${n.titulo}${n.link ? '\n' + n.link : ''}`).join('\n\n')}`);
    } catch (e) {
      await responder(sock, jid(msg), msg, vida.erro('buscar as notícias agora. Tenta de novo daqui a pouco.'));
    }
  };
}
const noticiahoje = comandoNoticia({ api: 'noticias', emoji: '📰', titulo: 'NOTÍCIAS DE HOJE', espera: 'as notícias de hoje' });
const noticiafutebol = comandoNoticia({ api: 'noticiafutebol', emoji: '⚽', titulo: 'NOTÍCIAS DE FUTEBOL', espera: 'as notícias de futebol' });
async function compatibilidade(sock, msg, args) {
  const m = mencionados(msg);
  let a, b;
  if (m.length >= 2) { a = '@' + numeroDe(m[0]); b = '@' + numeroDe(m[1]); }
  else if (m.length === 1) { a = nome(msg); b = '@' + numeroDe(m[0]); }
  else {
    const partes = args.join(' ').split(/\s+e\s+|\s*\+\s*/i).map(s => s.trim()).filter(Boolean);
    a = partes[0] || nome(msg); b = partes[1] || 'alguém especial';
  }
  const pct = hashTexto(normalizar(a + b)) % 101;
  const frase = pct >= 90 ? '💍 Almas gêmeas! Casamento à vista!' : pct >= 70 ? '❤️ Combina demais!' : pct >= 50 ? '😊 Tem futuro, só cultivar!' : pct >= 30 ? '😅 Vai precisar de esforço...' : '🙈 Melhor serem só amigos...';
  await responderMencao(sock, msg, `💘 *COMPATIBILIDADE*\n${SEP}\n${a} ❤️ ${b}\n\n*${pct}%* de compatibilidade!\n${frase}`, m.slice(0, 2));
}
const significadosNomes = { maria: 'senhora soberana, cheia de graça', joao: 'Deus é gracioso', ana: 'graciosa, cheia de graça', pedro: 'pedra, firmeza', lucas: 'luminoso, que traz luz', julia: 'jovem, cheia de juventude', gabriel: 'mensageiro de Deus', rafael: 'Deus curou', fernanda: 'ousada para a paz', vinicius: 'vinicultor, aquele que cultiva vinho (e cria bot brabo 😎)', beatriz: 'aquela que traz felicidade', miguel: 'quem é como Deus', alice: 'de linhagem nobre', arthur: 'urso forte, nobre', helena: 'tocha, luz brilhante', davi: 'o amado', laura: 'vitoriosa, triunfadora', enzo: 'senhor do lar, príncipe', valentina: 'valente, forte, cheia de saúde', bernardo: 'forte como um urso' };
async function nomesignificado(sock, msg, args) {
  const nomeBusca = (args[0] || nome(msg)).trim();
  const local = significadosNomes[normalizar(nomeBusca)];
  if (local) { await responder(sock, jid(msg), msg, `✨ *${nomeBusca.toUpperCase()}*\n${SEP}\nSignificado: ${local}`); return; }
  await responder(sock, jid(msg), msg, vida.espera('o significado do nome'));
  const resposta = await perguntar(`Qual é o significado e a origem do nome "${nomeBusca}"? Responda em uma frase curta.`);
  if (!resposta) { await responder(sock, jid(msg), msg, vida.erro(`Não achei o significado de "${nomeBusca}" agora 😅`)); return; }
  await responder(sock, jid(msg), msg, `✨ *${nomeBusca.toUpperCase()}*\n${SEP}\n${resposta}`);
}
async function numerologia(sock, msg, args) {
  const texto = args.join('').trim();
  const m = texto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) { await responder(sock, jid(msg), msg, 'Use: $numerologia <dd/mm/aaaa>\nEx: $numerologia 15/08/2005'); return; }
  let soma = (m[1] + m[2] + m[3]).split('').reduce((s, d) => s + Number(d), 0);
  while (soma > 9 && soma !== 11 && soma !== 22) soma = String(soma).split('').reduce((s, d) => s + Number(d), 0);
  const significados = { 1: 'líder, independente e pioneiro 👑', 2: 'diplomata, sensível e parceiro 🤝', 3: 'criativo, comunicativo e alegre 🎨', 4: 'organizado, trabalhador e firme 🧱', 5: 'livre, aventureiro e curioso 🌍', 6: 'cuidador, família e amor ❤️', 7: 'pensador, espiritual e misterioso 🔮', 8: 'ambicioso, sucesso e dinheiro 💰', 9: 'generoso, sábio e humanitário 🌟', 11: 'número mestre: intuição fortíssima ✨', 22: 'número mestre: construtor de grandes coisas 🏗️' };
  await responder(sock, jid(msg), msg, `🔢 *SUA NUMEROLOGIA*\n${SEP}\nNúmero do caminho de vida: *${soma}*\nVocê é: ${significados[soma] || 'único(a)!'}`);
}
async function pedranascimento(sock, msg, args) {
  const pedras = [['janeiro', 'Granada ❤️ (proteção e energia)'], ['fevereiro', 'Ametista 💜 (calma e sabedoria)'], ['março', 'Água-marinha 💙 (coragem e clareza)'], ['abril', 'Diamante 💎 (força e pureza)'], ['maio', 'Esmeralda 💚 (amor e renovação)'], ['junho', 'Pérola 🤍 (pureza e inocência)'], ['julho', 'Rubi ❤️ (paixão e vitalidade)'], ['agosto', 'Peridoto 💚 (prosperidade)'], ['setembro', 'Safira 💙 (sabedoria e lealdade)'], ['outubro', 'Opala 🌈 (criatividade e esperança)'], ['novembro', 'Topázio 🧡 (força e inteligência)'], ['dezembro', 'Turquesa 🩵 (sorte e proteção)']];
  const arg = normalizar(args.join(' '));
  let idx = parseInt(arg) - 1;
  if (!(idx >= 0 && idx < 12)) idx = pedras.findIndex(p => normalizar(p[0]) === arg);
  if (idx < 0) { await responder(sock, jid(msg), msg, 'Use: $pedranascimento <mês>\nEx: $pedranascimento agosto'); return; }
  await responder(sock, jid(msg), msg, `💎 *PEDRA DE ${pedras[idx][0].toUpperCase()}*\n${SEP}\n${pedras[idx][1]}`);
}
const filmes = [['Interestelar', 'ficção científica que vai explodir sua cabeça 🚀'], ['Cidade de Deus', 'clássico brasileiro obrigatório 🇧🇷'], ['Vingadores: Ultimato', 'o maior evento do cinema de heróis 🦸'], ['O Rei Leão', 'animação pra chorar e sorrir 🦁'], ['Parasita', 'suspense coreano premiado 🏆'], ['De Volta para o Futuro', 'viagem no tempo perfeita ⏰'], ['Homem-Aranha: No Aranhaverso', 'animação mais bonita já feita 🕷️'], ['Tropa de Elite', 'ação brasileira pesada 🔥'], ['Divertida Mente', 'animação sobre emoções que todo mundo ama 🧠'], ['John Wick', 'ação sem parar do começo ao fim 🔫']];
async function filmehoje(sock, msg) {
  const [titulo, desc] = filmes[diaDoAno() % filmes.length];
  await responder(sock, jid(msg), msg, `🎬 *FILME PRA HOJE*\n${SEP}\n*${titulo}*\n${desc}\n\nPrepara a pipoca! 🍿`);
}
const series = ['Breaking Bad', 'Stranger Things', 'Round 6', 'The Last of Us', 'La Casa de Papel', 'Dark', 'The Boys', 'Wandinha', 'Peaky Blinders', 'The Witcher'];
async function seriehoje(sock, msg) {
  const titulo = series[diaDoAno() % series.length];
  await responder(sock, jid(msg), msg, vida.espera('a série de hoje'));
  try {
    const r = await axios.get('https://api.tvmaze.com/search/shows', { params: { q: titulo }, timeout: 15000 });
    const s = (r.data || [])[0]?.show;
    if (!s) throw new Error('vazio');
    const desc = (s.summary || '').replace(/<[^>]+>/g, '').slice(0, 350);
    await responder(sock, jid(msg), msg, `📺 *SÉRIE PRA HOJE*\n${SEP}\n*${s.name}*\n⭐ Nota: ${s.rating?.average || '—'} | 🎭 ${(s.genres || []).join(', ') || '—'}\n\n${desc}`);
  } catch (e) {
    await responder(sock, jid(msg), msg, `📺 *SÉRIE PRA HOJE*\n${SEP}\n*${titulo}*\nPrepara a pipoca e maratona! 🍿`);
  }
}
function comandoReceita(cfg) {
  return async function (sock, msg) {
    await responder(sock, jid(msg), msg, vida.espera(cfg.espera));
    try {
      const r = await axios.get(apis.get('receita') + '/api/json/v1/1/search.php', { params: { s: cfg.busca }, timeout: 15000 });
      const refeicoes = (r.data && r.data.meals) || [];
      if (!refeicoes.length) throw new Error('vazio');
      const m = sorteia(refeicoes);
      const ings = [];
      for (let i = 1; i <= 20; i++) if (m['strIngredient' + i]) ings.push(m['strIngredient' + i] + ' ' + (m['strMeasure' + i] || ''));
      await sock.sendMessage(jid(msg), {
        image: { url: m.strMealThumb },
        caption: `${cfg.emoji} *${m.strMeal}*\n${SEP}\n🧂 Ingredientes:\n${ings.slice(0, 10).join('\n')}\n\n📖 Preparo: ${(m.strInstructions || '').slice(0, 500)}`,
      }, { quoted: msg });
    } catch (e) {
      await responder(sock, jid(msg), msg, `${cfg.emoji} *${cfg.tituloLocal}*\n${SEP}\n${cfg.receitaLocal}`);
    }
  };
}
const receitabolo = comandoReceita({ busca: 'cake', emoji: '🎂', espera: 'uma receita de bolo', tituloLocal: 'BOLO DE CENOURA',
  receitaLocal: '🧂 3 cenouras, 4 ovos, 1 xícara de óleo, 2 xícaras de açúcar, 2 e 1/2 de farinha, 1 colher de fermento.\n📖 Bate cenoura, ovos, óleo e açúcar no liquidificador. Mistura com a farinha e o fermento. Forno a 180°C por 40 min. Cobertura: chocolate + leite + açúcar + manteiga no fogo.' });
const receitapizza = comandoReceita({ busca: 'pizza', emoji: '🍕', espera: 'uma receita de pizza', tituloLocal: 'PIZZA CASEIRA',
  receitaLocal: '🧂 Massa: 3 xícaras de farinha, 1 colher de fermento biológico, 1 xícara de água morna, sal e um fio de óleo.\n📖 Mistura, sova 10 min, deixa crescer 1h. Abre a massa, molho de tomate, mussarela e o recheio que quiser. Forno bem quente por 15 min.' });
async function signoamor(sock, msg, args) {
  const signos = ['aries', 'touro', 'gemeos', 'cancer', 'leao', 'virgem', 'libra', 'escorpiao', 'sagitario', 'capricornio', 'aquario', 'peixes'];
  const arg = normalizar(args[0] || '');
  if (!signos.includes(arg)) { await responder(sock, jid(msg), msg, 'Use: $signoamor <signo>\nEx: $signoamor leao'); return; }
  const previsoes = [
    'O amor tá no ar! Alguém tá de olho em você 👀❤️', 'Hoje é dia de mandar aquela mensagem pro crush 💌',
    'Cuidado com ciúmes bobos, confia mais 💚', 'Um encontro inesperado pode mudar tudo ✨',
    'Seu charme tá no máximo hoje, aproveita 😎💘', 'Dia de cuidar de quem você ama, um carinho faz diferença 🥰',
    'Evita discussões hoje, o amor pede paciência 🕊️', 'Alguém do passado pode reaparecer... pensa bem 🤔',
  ];
  const idx = hashTexto(arg + diaDoAno()) % previsoes.length;
  await responder(sock, jid(msg), msg, `💘 *AMOR PARA ${arg.toUpperCase()} HOJE*\n${SEP}\n${previsoes[idx]}`);
}

module.exports = {
  iahistoria, iacantada, iapiada, iacurriculo, iabio, ianomebebe, ianomepet, ianomeloja,
  iatatuagem, iatreino, iadieta, iaredacao, iacodigo, iagiria,
  velhabet, quebracabeca, jogocores, numerosecreto, capital, bandeira, filmeemoji,
  musicaemoji, jogoanimal, jogoprofissao, verdadeconsequencia, quememais, prefere,
  cacatesouro, roletapremio, bingo, bingonumero,
  fatossobre, suamae, trollar, susto, grito, mimica, imitacao, vozgrossa, vozfina,
  textoemoji, textogrande, textoarcoiris, textoinvisivel,
  tabuada, formulamat, formulafisica, formulaquimica, verbo, sinonimo, antonimo,
  significado, inglesdodia, espanholdodia, curiosidadehistoria, curiosidadeciencia,
  curiosidadeespaco, curiosidadecorpo,
  radio, podcast, noticiahoje, noticiafutebol, compatibilidade, nomesignificado,
  numerologia, pedranascimento, filmehoje, seriehoje, receitabolo, receitapizza, signoamor,
};
