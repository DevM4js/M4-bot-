// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Eleição no grupo (só ADM inicia):
// - $iniciarvotacao @Alex @Eric: o ADM convida os candidatos
//   ("o ADM Fulano está te convidando pra participar das eleições
//   do grupo, escolha seu número").
// - Cada candidato escolhe o próprio número com
//   $escolhernumero <número>: qualquer número, mas só DOIS
//   dígitos (10 a 99, ex.: 22) — não pode 1000. Número repetido
//   não pode. A cada escolha o bot mostra quem já escolheu e
//   com qual número, e quem ainda falta.
// - Quando todos escolheram, a votação abre sozinha (o ADM também
//   pode abrir antes com $iniciarvotacao abrir, se pelo menos 2
//   já escolheram; quem não escolheu fica de fora).
// - Atalho: $iniciarvotacao Alex 22, Eric 13 já abre a votação
//   direto (número também só de dois dígitos).
// - Pra votar (modelo antigo, restaurado a pedido do dono):
//   manda só o número do candidato no grupo (ex.: 22) ou
//   $votar 22. Sem urna HTML/PV. $tse mostra a apuração ao vivo
//   lendo a mesma eleição, atualizando a cada voto.
// - SÓ vota quem tem título de eleitor ($titulodeeleitor); sem
//   título não vota e nada é criado na hora. UMA vez só.
// - $iniciarvotacao resultado mostra a parcial; $iniciarvotacao
//   encerrar (ADM ou quem criou) apura e anuncia o vencedor.
// - Quem GANHA vira ADM do grupo direto na apuração ($apuracao ou
//   encerrar), sem demora; se o bot não for ADM, avisa bonito.
// Estado em database/eleicoes.json (runtime, fora do zip).
const db = require('./db');
const { responder } = require('./header');
const { podeAdmin, botEhAdmin, ehAdmin } = require('./grupo');
const { idDoRemetente, normalizarJid, digitosDe, idsDoRemetente, mesmoUsuario, expandirIds } = require('./identidade');
const { idsDaPessoa } = require('./premium');
const { enviarHtml, escaparHtml, nomeBot } = require('./html');
// Identidade da eleição: convite pode vir como LID e a escolha/
// voto como telefone (ou o contrário). Cada candidato guarda
// TODOS os IDs conhecidos (ids) e a conferência aceita qualquer
// um deles como a mesma pessoa — nunca só os dígitos de um ID.
function idsDoCandidato(c) {
  return expandirIds([...(c.ids || []), c.jid].filter(Boolean));
}
function souCriador(e, msg, sock) {
  const meus = expandirIds(idsDoRemetente(msg, sock));
  if (e.criadoPorIds && mesmoUsuario(e.criadoPorIds, meus)) return true;
  return !!e.criadoPor && meus.some(id => digitosDe(id) === e.criadoPor);
}

function carregar() {
  const d = db.read('eleicoes.json', {});
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
function salvar(d) { db.write('eleicoes.json', d); }
function semAcento(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function eleicaoDoGrupo(jid) {
  const e = carregar()[jid];
  return e && e.aberta ? e : null;
}
function numeroValido(n) { return Number.isInteger(n) && n >= 10 && n <= 99; }
function contagem(e) {
  const c = {};
  for (const cand of e.candidatos) if (cand.numero != null) c[cand.numero] = 0;
  for (const numero of Object.values(e.votos || {}))
    if (c[numero] != null) c[numero]++;
  return c;
}
function totalVotos(e) { return Object.keys(e.votos || {}).length; }
function rotuloCandidato(cand) {
  return cand.jid ? '@' + digitosDe(cand.jid) + ' (' + cand.nome + ')' : '*' + cand.nome + '*';
}
function mentionsDe(e) {
  return e.candidatos.map(c => c.jid).filter(Boolean);
}
// Quem já escolheu número e quem ainda falta (fase de escolha).
function textoEscolhas(e) {
  const escolhidos = e.candidatos.filter(c => c.numero != null);
  const faltam = e.candidatos.filter(c => c.numero == null);
  let out = '✅ *Já escolheram:*\n' +
    (escolhidos.length
      ? escolhidos.map(c => '🗳️ *' + c.numero + '* — ' + rotuloCandidato(c)).join('\n')
      : '— ninguém ainda —');
  if (faltam.length)
    out += '\n⏳ *Ainda faltam escolher:*\n' +
      faltam.map(c => '• ' + rotuloCandidato(c)).join('\n') +
      '\n👉 Escolhe com *$escolhernumero <número de dois dígitos>* (ex.: $escolhernumero 22). Número repetido não pode!';
  return out;
}
function painelVotacao(e, parcial) {
  const c = contagem(e);
  const comNumero = e.candidatos.filter(cand => cand.numero != null);
  const linhas = [...comNumero]
    .sort((a, b) => (parcial ? c[b.numero] - c[a.numero] : a.numero - b.numero))
    .map(cand => '🗳️ *' + cand.numero + '* — ' + rotuloCandidato(cand) +
      (parcial ? ' • ' + c[cand.numero] + (c[cand.numero] === 1 ? ' voto' : ' votos') : ''));
  return '🗳️ *ELEIÇÃO: ' + e.titulo.toUpperCase() + '* 🗳️\n━━━━━━━━━━━━━━━\n' +
    linhas.join('\n') +
    '\n━━━━━━━━━━━━━━━\n' +
    (parcial
      ? '📊 Total: ' + totalVotos(e) + (totalVotos(e) === 1 ? ' voto' : ' votos') + ' • votação aberta!\n'
      : '📣 *Votação aberta!*\n') +
    '🗳️ *Pra votar, manda só o número do candidato aqui no grupo* (ex.: *' + comNumero[0].numero + '*) ou *$votar ' + comNumero[0].numero + '*\n' +
    '🪪 *Só vota quem tem título de eleitor!* Sem título, cria antes com *$titulodeeleitor* — sem título o voto não conta.\n' +
    '⚠️ *Um voto por pessoa!* Quem já votou não vota de novo. 📺 Acompanha no *$tse*';
}

// Apuração igual eleição de verdade: gráfico de barrinhas com
// nome, quantidade de votos e porcentagem de cada candidato,
// vencedor destacado no topo.
function painelApuracao(e) {
  const c = contagem(e);
  const total = totalVotos(e);
  const ordenados = e.candidatos.filter(cand => cand.numero != null)
    .sort((a, b) => c[b.numero] - c[a.numero]);
  const medalhas = ['🥇', '🥈', '🥉'];
  const blocos = ordenados.map((cand, i) => {
    const votos = c[cand.numero];
    const pct = total ? (votos / total) * 100 : 0;
    const pctTxt = (Math.round(pct * 10) / 10).toString().replace('.', ',');
    const cheios = Math.round(pct / 5); // barrinha de até 20 blocos = 100%
    const barra = '█'.repeat(cheios) + '░'.repeat(20 - cheios);
    return (medalhas[i] || '▫️') + ' *' + cand.numero + '* — ' + rotuloCandidato(cand) + '\n' +
      barra + ' ' + pctTxt + '%\n' +
      '🗳️ ' + votos + (votos === 1 ? ' voto' : ' votos');
  });
  let desfecho;
  if (!total) desfecho = '😅 Ninguém votou! Eleição encerrada sem vencedor.';
  else if (ordenados.length > 1 && c[ordenados[0].numero] === c[ordenados[1].numero]) {
    const empatados = ordenados.filter(cand => c[cand.numero] === c[ordenados[0].numero]);
    const pctEmpate = (Math.round((c[ordenados[0].numero] / total) * 1000) / 10).toString().replace('.', ',');
    desfecho = '🤝 *EMPATE* entre ' + empatados.map(rotuloCandidato).join(' e ') +
      ' com ' + c[ordenados[0].numero] + ' votos (' + pctEmpate + '%)! ADM decide ou abre outra votação 🗳️';
  } else {
    const pctVencedor = (Math.round((c[ordenados[0].numero] / total) * 1000) / 10).toString().replace('.', ',');
    desfecho = '👑🏆 *' + ordenados[0].nome.toUpperCase() + ' GANHOU!* 🏆👑\n' +
      rotuloCandidato(ordenados[0]) + ' — número ' + ordenados[0].numero + ' com ' +
      c[ordenados[0].numero] + (c[ordenados[0].numero] === 1 ? ' voto' : ' votos') +
      ' (' + pctVencedor + '%)! Parabéns! 🎉';
  }
  return '🏁 *APURAÇÃO: ' + e.titulo.toUpperCase() + '* 🏁\n━━━━━━━━━━━━━━━\n' +
    blocos.join('\n\n') + '\n━━━━━━━━━━━━━━━\n' + desfecho +
    '\n📊 Total de votos: ' + total;
}

// Vencedor único da eleição (null se ninguém votou ou empatou).
function vencedorDe(e) {
  const c = contagem(e);
  if (!totalVotos(e)) return null;
  const ordenados = e.candidatos.filter(cand => cand.numero != null)
    .sort((a, b) => c[b.numero] - c[a.numero]);
  if (!ordenados.length) return null;
  if (ordenados.length > 1 && c[ordenados[0].numero] === c[ordenados[1].numero]) return null;
  return ordenados[0];
}

// Quem ganha a eleição vira ADM do grupo direto na apuração, sem
// demora. Se o bot não for ADM (ou o vencedor entrou só pelo nome,
// sem marcação), avisa bonito em vez de falhar calado. Devolve a
// linha do anúncio pra colar no painel da apuração.
async function promoverVencedor(sock, jid, e) {
  const vencedor = vencedorDe(e);
  if (!vencedor) return '';
  if (!vencedor.jid)
    return '\n🛡️ ' + rotuloCandidato(vencedor) + ' ganhou, mas entrou só pelo nome (sem marcação), ' +
      'então não consegui promover sozinho. Um ADM promove com *$promover @' + vencedor.nome + '*!';
  try {
    if (await ehAdmin(sock, jid, vencedor.jid))
      return '\n🛡️ ' + rotuloCandidato(vencedor) + ' já é ADM do grupo! 👑';
    if (!(await botEhAdmin(sock, jid)))
      return '\n⚠️ Não consegui colocar ' + rotuloCandidato(vencedor) + ' de ADM: eu não sou ADM do grupo! ' +
        'Me promove a ADM e um ADM coloca o vencedor com *$promover* marcando ele. 🛡️';
    await sock.groupParticipantsUpdate(jid, [vencedor.jid], 'promote');
    return '\n🛡️👑 *' + vencedor.nome.toUpperCase() + ' VIROU ADM DO GRUPO!* ' +
      rotuloCandidato(vencedor) + ' foi promovido direto pela apuração. Parabéns! 🎉';
  } catch (err) {
    return '\n⚠️ Tentei colocar ' + rotuloCandidato(vencedor) + ' de ADM, mas não consegui. ' +
      'Confere se eu sou ADM do grupo e promove com *$promover* marcando ele. 🛡️';
  }
}

async function nomeDoGrupo(sock, jid, alvo, reserva) {
  try {
    const meta = await sock.groupMetadata(jid);
    const p = (meta.participants || []).find(x => digitosDe(x.id) === digitosDe(alvo) ||
      digitosDe(x.phoneNumber) === digitosDe(alvo) || digitosDe(x.lid) === digitosDe(alvo));
    if (p && (p.name || p.notify)) return p.name || p.notify;
  } catch (e) { /* sem metadata, fica a reserva */ }
  return reserva;
}

// Atalho direto: partes "Nome 22" / "@pessoa 22" separadas por
// vírgula. Número só de dois dígitos, sem repetir.
async function extrairCandidatos(sock, msg, texto) {
  const mencoes = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])
    .map(normalizarJid).filter(Boolean);
  const partes = texto.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
  const candidatos = [];
  let idxMencao = 0;
  for (const parte of partes) {
    const m = parte.match(/^(.*?)\s*[-–—:]?\s*(\d+)\s*$/);
    if (!m) return { erro: 'Não entendi "' + parte + '". Cada candidato precisa de nome e número, ex.: *Alex 22*.' };
    let nome = m[1].replace(/@\d+/g, '').trim();
    const numero = parseInt(m[2], 10);
    if (!numeroValido(numero))
      return { erro: 'O número *' + m[2] + '* não vale: só pode número de *dois dígitos* (10 a 99, ex.: 22).' };
    let jid = null;
    if (/@\d+/.test(parte) && mencoes[idxMencao]) jid = mencoes[idxMencao++];
    if (jid && !nome) nome = await nomeDoGrupo(sock, msg.key.remoteJid, jid, 'Candidato ' + numero);
    if (!nome) return { erro: 'Candidato de número ' + numero + ' ficou sem nome. Ex.: *Alex ' + numero + '*.' };
    if (candidatos.some(c => c.numero === numero))
      return { erro: 'O número *' + numero + '* tá repetido! Cada candidato tem um número só dele.' };
    const ids = jid ? await idsDaPessoa(sock, msg.key.remoteJid, jid) : [];
    if (jid && candidatos.some(c => mesmoUsuario(c.ids || [c.jid], ids)))
      return { erro: 'A mesma pessoa não pode entrar duas vezes na eleição!' };
    candidatos.push({ nome: nome.slice(0, 30), numero, jid, ids });
  }
  if (candidatos.length < 2)
    return { erro: 'Precisa de pelo menos *2 candidatos*. Ex.: *$iniciarvotacao Alex 22, Eric 13*' };
  if (candidatos.length > 20)
    return { erro: 'Máximo de 20 candidatos por eleição!' };
  return { candidatos };
}

const USO = '🗳️ *ELEIÇÃO NO GRUPO* (só ADM inicia)\n' +
  'Convida os candidatos marcando eles:\n' +
  '*$iniciarvotacao @Alex @Eric*\n' +
  'Ex com título: $iniciarvotacao Presidente do grupo | @Alex @Eric\n' +
  'Cada um escolhe o próprio número (dois dígitos) com *$escolhernumero 22*.\n\n' +
  'Atalho direto: *$iniciarvotacao Alex 22, Eric 13*\n\n' +
  '👉 Pra votar: manda só o *número do candidato* no grupo (ex.: 22) ou *$votar 22*. Só com título de eleitor ($titulodeeleitor), um voto por pessoa! Acompanha no *$tse*.\n' +
  '📊 Parcial: *$iniciarvotacao resultado*\n' +
  '🏁 Apurar: *$apuracao* — quem ganhar vira *ADM do grupo* direto! 🛡️';

async function abrirVotacao(sock, msg, todas, e, aviso) {
  e.fase = 'votacao';
  todas[msg.key.remoteJid] = e; salvar(todas);
  await sock.sendMessage(msg.key.remoteJid, {
    text: (aviso ? aviso + '\n\n' : '') + painelVotacao(e, false),
    mentions: mentionsDe(e),
  }, { quoted: msg });
}

async function cmdIniciarVotacao(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '🗳️ A eleição é só no *grupo*! Chama a galera lá 👥');
  const sub = semAcento(args[0] || '');
  const todas = carregar();
  const atual = todas[jid] && todas[jid].aberta ? todas[jid] : null;

  if (['resultado', 'parcial', 'apuracao'].includes(sub)) {
    if (!atual) return responder(sock, jid, msg, '🗳️ Não tem eleição aberta neste grupo. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
    if (atual.fase === 'escolha') {
      await sock.sendMessage(jid, {
        text: '🗳️ *ELEIÇÃO: ' + atual.titulo.toUpperCase() + '* — escolhendo os números\n━━━━━━━━━━━━━━━\n' + textoEscolhas(atual),
        mentions: mentionsDe(atual),
      }, { quoted: msg });
      return;
    }
    await sock.sendMessage(jid, { text: painelVotacao(atual, true), mentions: mentionsDe(atual) }, { quoted: msg });
    return;
  }
  if (['abrir', 'comecar', 'iniciar'].includes(sub)) {
    if (!atual) return responder(sock, jid, msg, '🗳️ Não tem eleição neste grupo. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
    if (atual.fase === 'votacao') return responder(sock, jid, msg, '🗳️ A votação já está aberta! Manda só o *número do candidato* pra votar.');
    if (!souCriador(atual, msg, sock) && !(await podeAdmin(sock, msg)))
      return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a eleição) pode abrir a votação!');
    const comNumero = atual.candidatos.filter(c => c.numero != null);
    if (comNumero.length < 2)
      return responder(sock, jid, msg, '⚠️ Ainda não dá: só ' + comNumero.length + ' candidato escolheu número. Precisa de pelo menos 2.\n\n' + textoEscolhas(atual));
    const fora = atual.candidatos.filter(c => c.numero == null);
    atual.candidatos = comNumero;
    await abrirVotacao(sock, msg, todas, atual,
      fora.length ? '⚠️ ' + fora.map(c => c.nome).join(', ') + ' não escolheu número e ficou de fora da eleição.' : null);
    return;
  }
  if (['encerrar', 'fechar', 'cancelar'].includes(sub)) {
    if (!atual) return responder(sock, jid, msg, '🗳️ Não tem eleição aberta neste grupo pra encerrar.');
    if (!souCriador(atual, msg, sock) && !(await podeAdmin(sock, msg)))
      return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a eleição) pode encerrar!');
    delete todas[jid]; salvar(todas);
    if (sub === 'cancelar' || atual.fase === 'escolha')
      return responder(sock, jid, msg, '🗑️ Eleição *' + atual.titulo + '* cancelada.');
    await sock.sendMessage(jid, {
      text: painelApuracao(atual) + await promoverVencedor(sock, jid, atual),
      mentions: mentionsDe(atual),
    }, { quoted: msg });
    return;
  }

  // Iniciar uma nova eleição: só ADM (ou dono).
  if (!(await podeAdmin(sock, msg)))
    return responder(sock, jid, msg, '⛔ Só *ADM do grupo* pode iniciar a eleição!\n\n' + USO);
  if (atual)
    return responder(sock, jid, msg, '⚠️ Já tem uma eleição aberta neste grupo (*' + atual.titulo + '*)!\n' +
      '📊 Parcial: *$iniciarvotacao resultado* • 🏁 Encerrar: *$iniciarvotacao encerrar*');
  let texto = args.join(' ').trim();
  if (!texto) return responder(sock, jid, msg, USO);
  let titulo = 'Eleição do grupo';
  if (texto.includes('|')) {
    const [t, resto] = texto.split('|').map(x => x.trim());
    if (t && resto) { titulo = t.slice(0, 50); texto = resto; }
  }
  const mencoes = [...new Set((msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])
    .map(normalizarJid).filter(Boolean))];
  // Modo direto (nome + número) ou convite (só marcações)?
  const restoSemMencoes = texto.replace(/@\d+/g, '').replace(/[,;\s]+/g, '');
  const modoDireto = /\d/.test(restoSemMencoes) || !mencoes.length;
  const eleicao = {
    titulo, candidatos: [], votos: {}, aberta: true, fase: 'escolha',
    criadoPor: digitosDe(idDoRemetente(msg, sock)),
    criadoPorIds: expandirIds(idsDoRemetente(msg, sock)),
    criadoPorNome: msg.pushName || 'ADM', criadoEm: Date.now(),
  };
  if (modoDireto) {
    const { candidatos, erro } = await extrairCandidatos(sock, msg, texto);
    if (erro) return responder(sock, jid, msg, '⚠️ ' + erro + '\n\n' + USO);
    eleicao.candidatos = candidatos;
    eleicao.fase = 'votacao';
    todas[jid] = eleicao; salvar(todas);
    await sock.sendMessage(jid, { text: painelVotacao(eleicao, false), mentions: mentionsDe(eleicao) }, { quoted: msg });
    return;
  }
  // Modo convite: ADM marca os candidatos, cada um escolhe o número.
  if (mencoes.length < 2)
    return responder(sock, jid, msg, '⚠️ Convida pelo menos *2 candidatos* marcando eles. Ex.: *$iniciarvotacao @Alex @Eric*');
  if (mencoes.length > 20)
    return responder(sock, jid, msg, '⚠️ Máximo de 20 candidatos por eleição!');
  for (const alvo of mencoes) {
    const ids = await idsDaPessoa(sock, jid, alvo);
    if (eleicao.candidatos.some(c => mesmoUsuario(c.ids, ids))) continue;
    eleicao.candidatos.push({
      nome: (await nomeDoGrupo(sock, jid, alvo, 'Candidato')).slice(0, 30),
      numero: null, jid: alvo, ids,
    });
  }
  if (eleicao.candidatos.length < 2)
    return responder(sock, jid, msg, '⚠️ Convida pelo menos *2 candidatos* marcando eles. Ex.: *$iniciarvotacao @Alex @Eric*');
  todas[jid] = eleicao; salvar(todas);
  const convites = eleicao.candidatos.map(c =>
    '📩 @' + digitosDe(c.jid) + ' (' + c.nome + '), o ADM *' + eleicao.criadoPorNome +
    '* está te convidando pra participar das eleições do grupo (*' + titulo + '*)! Escolha seu número 👇').join('\n');
  await sock.sendMessage(jid, {
    text: '🗳️ *ELEIÇÃO: ' + titulo.toUpperCase() + '* 🗳️\n━━━━━━━━━━━━━━━\n' + convites +
      '\n━━━━━━━━━━━━━━━\n👉 Cada candidato escolhe o próprio número com *$escolhernumero <número>*\n' +
      '⚠️ Só número de *dois dígitos* (10 a 99, ex.: 22) e *número repetido não pode*!\n' +
      'Quando todos escolherem, a votação abre sozinha. 📣',
    mentions: mentionsDe(eleicao),
  }, { quoted: msg });
}

// $escolhernumero <número>: candidato convidado escolhe o número
// dele (dois dígitos, sem repetir). Mostra quem já escolheu.
async function cmdEscolherNumero(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '🗳️ Escolher número é só no *grupo* da eleição! 👥');
  const todas = carregar();
  const e = todas[jid] && todas[jid].aberta ? todas[jid] : null;
  if (!e) return responder(sock, jid, msg, '🗳️ Não tem eleição aberta neste grupo. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
  if (e.fase !== 'escolha')
    return responder(sock, jid, msg, '🗳️ A votação já abriu, não dá mais pra escolher número. Manda só o *número do candidato* pra votar!');
  const meusIds = expandirIds(idsDoRemetente(msg, sock));
  let cand = e.candidatos.find(c => c.jid && mesmoUsuario(idsDoCandidato(c), meusIds));
  if (!cand) {
    // Eleição aberta antes da correção (candidato só com o ID da
    // menção): resolve o par LID/telefone nos participantes.
    for (const c of e.candidatos) {
      if (!c.jid) continue;
      c.ids = expandirIds([...(c.ids || []), ...(await idsDaPessoa(sock, jid, c.jid))]);
      if (mesmoUsuario(c.ids, meusIds)) { cand = c; break; }
    }
  }
  if (!cand)
    return responder(sock, jid, msg, '⛔ Você não foi convidado pra essa eleição! Só os candidatos marcados pelo ADM escolhem número.');
  const bruto = String(args[0] || '').trim();
  if (!/^\d+$/.test(bruto))
    return responder(sock, jid, msg, '🗳️ Use: *$escolhernumero <número de dois dígitos>*\nEx.: $escolhernumero 22');
  const numero = parseInt(bruto, 10);
  if (!numeroValido(numero))
    return responder(sock, jid, msg, '⚠️ *' + bruto + '* não vale: só pode número de *dois dígitos* (10 a 99, ex.: 22). Não pode 1000!');
  const donoDoNumero = e.candidatos.find(c => c.numero === numero && c !== cand);
  if (donoDoNumero)
    return responder(sock, jid, msg, '⚠️ O número *' + numero + '* já foi escolhido por ' + rotuloCandidato(donoDoNumero) +
      '! Número repetido não pode, escolhe outro. 🗳️\n\n' + textoEscolhas(e));
  const trocou = cand.numero != null && cand.numero !== numero;
  cand.ids = expandirIds([...(cand.ids || []), ...meusIds]); // aprende o par
  cand.nome = msg.pushName || cand.nome;
  cand.numero = numero;
  todas[jid] = e; salvar(todas);
  const faltam = e.candidatos.filter(c => c.numero == null);
  if (!faltam.length) {
    await abrirVotacao(sock, msg, todas, e,
      '✅ *' + cand.nome + '* escolheu o número *' + numero + '*! Todos os candidatos já têm número! 🎉');
    return;
  }
  await sock.sendMessage(jid, {
    text: '✅ *' + cand.nome + '* ' + (trocou ? 'trocou pro' : 'escolheu o') + ' número *' + numero + '*! 🗳️\n\n' +
      textoEscolhas(e),
    mentions: mentionsDe(e),
  }, { quoted: msg });
}

// $apuracao: fecha a votação e mostra o resultado com gráfico
// de barrinhas, igual eleição de verdade. Só ADM (ou quem criou).
async function cmdApuracao(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '🗳️ A apuração é só no *grupo* da eleição! 👥');
  const todas = carregar();
  const e = todas[jid] && todas[jid].aberta ? todas[jid] : null;
  if (!e)
    return responder(sock, jid, msg, '🗳️ Não tem eleição aberta neste grupo pra apurar. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
  if (e.fase === 'escolha')
    return responder(sock, jid, msg, '🗳️ A votação ainda não abriu: os candidatos estão escolhendo os números.\n\n' + textoEscolhas(e));
  if (!souCriador(e, msg, sock) && !(await podeAdmin(sock, msg)))
    return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a eleição) pode fazer a apuração!');
  delete todas[jid]; salvar(todas);
  await sock.sendMessage(jid, {
    text: painelApuracao(e) + await promoverVencedor(sock, jid, e),
    mentions: mentionsDe(e),
  }, { quoted: msg });
}

// Todos os IDs da pessoa (telefone, LID, par aprendido e o par que
// os participantes do grupo conhecem) — é isso que fecha a brecha
// de votar duas vezes trocando o formato da identidade.
async function idsCompletos(sock, jid, msg) {
  let ids = expandirIds(idsDoRemetente(msg, sock))
    .filter(i => !i.endsWith('@g.us'));
  for (const id of [...ids]) {
    try { ids = expandirIds([...ids, ...(await idsDaPessoa(sock, jid, id))]); } catch (e) {}
  }
  return ids.filter(i => !i.endsWith('@g.us'));
}
// Título de eleitor da pessoa, em qualquer formato de identidade.
function tituloDoEleitor(ids) {
  return titulosDaPessoa(ids)[0] || null;
}
// TODOS os títulos da pessoa (se um dia ela criou um pelo LID e
// outro pelo telefone, os dois são dela): o voto confere todos,
// pra nenhum título "reserva" virar segundo voto.
function titulosDaPessoa(ids) {
  const titulos = carregarTitulos();
  const achados = [];
  for (const chave of Object.keys(titulos)) {
    const t = titulos[chave];
    const bate = (ids || []).some(id => {
      const d = digitosDe(id);
      return d === chave ||
        (id.endsWith('@s.whatsapp.net') && chave.length >= 10 && d.slice(-10) === chave.slice(-10));
    }) || mesmoUsuario(t.ids || [], ids || []);
    if (bate && !achados.some(x => x.numero === t.numero)) achados.push(t);
  }
  return achados;
}

// Trava por grupo: votos acontecem um de cada vez. Sem isso,
// dois votos quase juntos liam o mesmo estado velho e o segundo
// salvamento apagava o registro do primeiro (votantes/títulos),
// abrindo brecha pra votar de novo. Com a trava e a releitura do
// disco dentro dela, voto duplo não passa.
const travasEleicao = new Map();
function comTrava(jid, fn) {
  const anterior = travasEleicao.get(jid) || Promise.resolve();
  let liberar;
  const atual = new Promise(r => { liberar = r; });
  travasEleicao.set(jid, anterior.then(() => atual));
  return anterior.then(async () => {
    try { return await fn(); } finally { liberar(); }
  });
}
// Registra o voto (modelo antigo): número solto no grupo (22)
// ou $votar 22. Regras: SÓ vota quem JÁ TEM título de eleitor
// ($titulodeeleitor; sem título não vota e nada é criado na
// hora) e UM voto por pessoa de verdade — votou por LID e tenta
// de novo por telefone, barra igual. O voto salva na eleição do
// grupo e o $tse relê a mesma fonte, atualizando a cada voto.
async function registrarVoto(sock, msg, numero) {
  const jid = msg.key.remoteJid;
  const eleitorIds = await idsCompletos(sock, jid, msg);
  // Dentro da trava e relendo o disco DEPOIS de resolver a
  // identidade: estado velho nunca sobrescreve voto já contado.
  return comTrava(jid, async () => {
  const todas = carregar();
  const e = todas[jid];
  if (!e || !e.aberta || e.fase !== 'votacao')
    return responder(sock, jid, msg, '🗳️ Não tem votação aberta neste grupo. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
  const cand = e.candidatos.find(c => c.numero === numero);
  if (!cand)
    return responder(sock, jid, msg, '🗳️ O número *' + numero + '* não é de nenhum candidato! Confere os números:\n' +
      e.candidatos.filter(c => c.numero != null).map(c => '🗳️ *' + c.numero + '* — ' + c.nome).join('\n'));
  if (!eleitorIds.length)
    return responder(sock, jid, msg, '🗳️ Não consegui identificar você. Tenta de novo mandando o número do candidato!');
  const eleitor = digitosDe(eleitorIds.find(i => i.endsWith('@s.whatsapp.net')) || eleitorIds[0]);
  const nomeEleitor = msg.pushName || 'Eleitor';
  // Título de eleitor obrigatório de verdade: sem título NÃO vota
  // (nada de criar na hora) — cria antes com $titulodeeleitor.
  const titulosPessoa = titulosDaPessoa(eleitorIds);
  const titulo = titulosPessoa[0] || null;
  if (!titulo)
    return responder(sock, jid, msg,
      '🪪 ' + nomeEleitor + ', você *não tem título de eleitor* e sem título não pode votar!\n' +
      'Cria o seu com *$titulodeeleitor* e depois manda o número do candidato. 🗳️');
  // Um voto por pessoa: confere a chave antiga E todos os IDs que
  // cada votante tinha quando votou (LID/telefone são a mesma pessoa).
  if (!e.votantesIds || typeof e.votantesIds !== 'object') e.votantesIds = {};
  const chaveJaVotou = Object.keys(e.votos || {}).find(k =>
    mesmoUsuario(e.votantesIds[k] || [], eleitorIds) ||
    eleitorIds.some(id => digitosDe(id) === k ||
      (id.endsWith('@s.whatsapp.net') && k.length >= 10 && digitosDe(id).slice(-10) === k.slice(-10))));
  // Um voto por TÍTULO também: o número do título que já votou
  // nesta eleição (deste grupo) não vota de novo de jeito nenhum.
  if (!e.titulosQueVotaram || typeof e.titulosQueVotaram !== 'object') e.titulosQueVotaram = {};
  const tituloJaVotou = titulosPessoa.find(t => e.titulosQueVotaram[t.numero] != null);
  if (chaveJaVotou != null || tituloJaVotou) {
    const numeroJa = chaveJaVotou != null ? e.votos[chaveJaVotou] : e.titulosQueVotaram[tituloJaVotou.numero];
    const jaVotou = e.candidatos.find(c => c.numero === numeroJa);
    await sock.sendMessage(jid, {
      text: '⛔ ' + nomeEleitor + ', *você já votou — esse celular já votou* nesta eleição (número ' + numeroJa +
        (jaVotou ? ' — ' + jaVotou.nome : '') + ')! É *um voto por pessoa, por título e por celular*, não pode votar de novo. 🗳️',
    }, { quoted: msg });
    return true;
  }
  e.votos[eleitor] = numero;
  e.votantesIds[eleitor] = eleitorIds; // guarda todos os formatos
  // Marca TODOS os títulos da pessoa como já votados nesta eleição.
  for (const t of titulosPessoa) e.titulosQueVotaram[t.numero] = numero;
  if (e.urnasAbertas) delete e.urnasAbertas; // resíduo do modelo antigo da urna
  todas[jid] = e; salvar(todas);
  await sock.sendMessage(jid, {
    text: '✅ *Voto registrado e contado!* ' + nomeEleitor + ' votou no número *' + numero + '* (' + cand.nome + '). 🗳️\n' +
      '📊 Total até agora: ' + totalVotos(e) + (totalVotos(e) === 1 ? ' voto' : ' votos') +
      ' • Apuração ao vivo: *$tse*',
    mentions: cand.jid ? [cand.jid] : [],
  }, { quoted: msg });
  return true;
  });
}


// ── $tse: apuração ao vivo estilo TV ─────────────────────────────
// Painel de brincadeira igual apuração de eleição na TV: andamento,
// votos, porcentagem com barrinha, quem tá na frente e hora da
// atualização. Vai em tela HTML clicável; se recusar, texto igual.
function dadosTse(e) {
  const c = contagem(e);
  const total = totalVotos(e);
  const ordenados = e.candidatos.filter(cand => cand.numero != null)
    .sort((a, b) => c[b.numero] - c[a.numero] || a.numero - b.numero)
    .map(cand => ({
      nome: cand.nome, numero: cand.numero, votos: c[cand.numero],
      pct: total ? (c[cand.numero] / total) * 100 : 0,
    }));
  return { ordenados, total };
}
function horaAgora() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
function painelTse(e) {
  if (e.fase === 'escolha')
    return '📺 *TSE ' + 'M4 BOT' + ' — ELEIÇÕES DO GRUPO* 📺\n━━━━━━━━━━━━━━━\n' +
      '🗳️ *' + e.titulo.toUpperCase() + '*\n' +
      '⏳ Os candidatos ainda estão escolhendo os números...\n\n' + textoEscolhas(e) +
      '\n\n🕐 Atualizado às ' + horaAgora();
  const { ordenados, total } = dadosTse(e);
  const blocos = ordenados.map((cand, i) => {
    const pctTxt = cand.pct.toFixed(1).replace('.', ',');
    const cheios = Math.round(cand.pct / 5);
    return (i === 0 && total ? '👑 ' : '▫️ ') + '*' + cand.numero + '* — *' + cand.nome + '*\n' +
      '█'.repeat(cheios) + '░'.repeat(20 - cheios) + ' ' + pctTxt + '%\n' +
      '🗳️ ' + cand.votos + (cand.votos === 1 ? ' voto' : ' votos');
  });
  const frente = total && ordenados.length
    ? (ordenados.length > 1 && ordenados[0].votos === ordenados[1].votos
      ? '🤝 *Empate técnico* na frente!'
      : '👑 *' + ordenados[0].nome + '* tá na frente!')
    : '😅 Nenhum voto ainda — manda o número do candidato pra votar!';
  return '📺 *TSE M4 BOT — APURAÇÃO AO VIVO* 📺\n━━━━━━━━━━━━━━━\n' +
    '🗳️ *' + e.titulo.toUpperCase() + '*\n\n' + blocos.join('\n\n') +
    '\n━━━━━━━━━━━━━━━\n' + frente +
    '\n📊 Total de votos apurados: *' + total + '*' +
    '\n🪪 Só vota quem tem título ($titulodeeleitor) • Um voto por pessoa' +
    '\n🕐 Atualizado às ' + horaAgora() + ' • Atualiza com *$tse*';
}
function htmlTse(e) {
  const { ordenados, total } = dadosTse(e);
  const linhas = e.fase === 'escolha'
    ? '<p class="espera">⏳ Os candidatos ainda estão escolhendo os números...</p>'
    : ordenados.map((cand, i) => {
        const pctTxt = cand.pct.toFixed(1).replace('.', ',');
        return '<div class="cand' + (i === 0 && total ? ' frente' : '') + '">' +
          '<div class="linha1"><span>' + (i === 0 && total ? '👑 ' : '') +
          '<b>' + cand.numero + '</b> — ' + escaparHtml(cand.nome) + '</span>' +
          '<span class="pct">' + pctTxt + '%</span></div>' +
          '<div class="barra"><div class="enche" style="width:' + cand.pct.toFixed(1) + '%"></div></div>' +
          '<div class="votos">🗳️ ' + cand.votos + (cand.votos === 1 ? ' voto' : ' votos') + '</div></div>';
      }).join('');
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}' +
    'body{margin:0;background:linear-gradient(180deg,#003b8f,#001c47);color:#fff;padding:14px}' +
    '.cab{text-align:center;font-weight:900;letter-spacing:1px;font-size:19px}' +
    '.cab span{color:#ffd54a}.titulo{text-align:center;opacity:.85;font-size:13px;margin:3px 0 14px}' +
    '.aoVivo{display:inline-block;background:#d50000;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:900;letter-spacing:1px;animation:pisca 1.2s infinite}' +
    '@keyframes pisca{50%{opacity:.45}}' +
    '.cand{background:rgba(255,255,255,.1);border-radius:12px;padding:11px 12px;margin-bottom:10px}' +
    '.cand.frente{border:2px solid #ffd54a;background:rgba(255,213,74,.16)}' +
    '.linha1{display:flex;justify-content:space-between;font-size:16px}' +
    '.pct{font-weight:900;color:#ffd54a;font-size:19px}' +
    '.barra{background:rgba(255,255,255,.22);border-radius:8px;height:16px;margin:7px 0 5px;overflow:hidden}' +
    '.enche{background:linear-gradient(90deg,#00c853,#69f0ae);height:100%;border-radius:8px;transition:width 1s}' +
    '.votos{font-size:13px;opacity:.9}.espera{text-align:center;font-size:15px;padding:16px 0}' +
    '.rodape{text-align:center;font-size:12px;opacity:.85;margin-top:12px;line-height:1.5}' +
    '</style></head><body>' +
    '<div class="cab">📺 TSE <span>' + nomeBot() + '</span> <span class="aoVivo">AO VIVO</span></div>' +
    '<div class="titulo">🗳️ ' + escaparHtml(e.titulo) + ' — apuração das eleições do grupo</div>' +
    linhas +
    '<div class="rodape">📊 Total de votos apurados: <b>' + total + '</b><br>' +
    '🪪 Só vota quem tem título de eleitor • Um voto por pessoa<br>' +
    '🕐 Atualizado às ' + horaAgora() + ' — manda $tse pra atualizar</div>' +
    // Marca única a cada chamada: tela nova nunca é igual à
    // anterior, pra o WhatsApp não reaproveitar a antiga do cache.
    '<!-- tse ' + Date.now() + ' total ' + total + ' -->' +
    '</body></html>';
}
// Resumo curto e SEMPRE fresco do TSE (mesma eleição do grupo,
// mesma fonte da votação/apuração: database/eleicoes.json relido a
// cada chamada). Vai junto da tela HTML porque no celular a tela
// antiga pode ficar em cache e parecer que "não atualiza" — o
// resumo em texto mostra os votos/%/total de agora, com a hora.
function resumoTse(e) {
  if (e.fase === 'escolha')
    return '📺 *TSE atualizado às ' + horaAgora() + '* — os candidatos ainda estão escolhendo os números. 🗳️';
  const { ordenados, total } = dadosTse(e);
  const partes = ordenados.map(cand =>
    (total && cand.votos === ordenados[0].votos && cand.votos ? '👑 ' : '') +
    '*' + cand.numero + ' ' + cand.nome + '*: ' + cand.votos +
    (cand.votos === 1 ? ' voto' : ' votos') + ' (' + cand.pct.toFixed(1).replace('.', ',') + '%)');
  return '📺 *TSE atualizado às ' + horaAgora() + '* 📺\n' +
    partes.join(' • ') +
    '\n📊 Total de votos apurados: *' + total + '* • Atualiza de novo com *$tse*';
}
async function cmdTse(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '📺 O TSE é só no *grupo* da eleição! 👥');
  // Relê a eleição do grupo do disco a cada chamada — é a MESMA
  // eleição da votação e da apuração, nunca uma cópia separada.
  const e = eleicaoDoGrupo(jid);
  if (!e)
    return responder(sock, jid, msg,
      '📺 *TSE M4 BOT* 📺\nNão tem eleição rolando neste grupo agora. ADM inicia com *$iniciarvotacao @Alex @Eric* 🗳️');
  try {
    await enviarHtml(sock, jid, htmlTse(e));
    // A tela HTML pode ficar em cache no celular e mostrar os
    // números velhos sem dar erro nenhum; o resumo em texto logo
    // abaixo garante os votos atualizados na conversa.
    await sock.sendMessage(jid, { text: resumoTse(e), mentions: mentionsDe(e) }, { quoted: msg });
  } catch (err) {
    await sock.sendMessage(jid, { text: painelTse(e), mentions: mentionsDe(e) }, { quoted: msg });
  }
}

// ── Título de eleitor do grupo ───────────────────────────────────
// $titulodeeleitor cria (na primeira vez) e mostra o cartão:
// foto da pessoa, nome, número do título gerado e zona/seção do
// grupo. Fica salvo em database/titulos-eleitor.json e a pessoa
// mostra quando quiser — o número é sempre o mesmo.
// $titulodeeleitor @pessoa mostra o título dela (se ela já criou).
function carregarTitulos() {
  const d = db.read('titulos-eleitor.json', {});
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
function hashTexto(s) {
  let h = 0;
  for (const ch of String(s || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
function gerarNumeroTitulo(titulos) {
  const usados = new Set(Object.values(titulos).map(t => t.numero));
  let numero;
  do {
    numero = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join('');
  } while (usados.has(numero));
  return numero;
}
function numeroFormatado(numero) {
  return numero.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
}
// Cartão desenhado estilo título de eleitor (verde/amarelo), com a
// foto da pessoa embutida quando dá pra baixar/converter.
function fotoTitulo(titulo, fotoRaw) {
  const { tela } = require('./futebol');
  const t = tela(900, 560);
  const VERDE = [0, 120, 60], VERDE_ESCURO = [0, 84, 42], AMARELO = [255, 205, 0];
  const BRANCO = [250, 250, 246], PRETO = [25, 30, 28], CINZA = [110, 118, 112];
  t.ret(0, 0, 900, 560, BRANCO);
  t.ret(0, 0, 900, 118, VERDE);
  t.ret(0, 118, 900, 10, AMARELO);
  t.textoCentro('TITULO DE ELEITOR', 26, 6, BRANCO);
  t.textoCentro('ELEICOES DO GRUPO - M4 BOT', 82, 3, AMARELO);
  // moldura da foto 3x4
  t.ret(48, 168, 252, 332, VERDE_ESCURO);
  t.ret(54, 174, 240, 320, [223, 229, 233]);
  if (fotoRaw && fotoRaw.length >= 240 * 320 * 3) {
    for (let y = 0; y < 320; y++)
      for (let x = 0; x < 240; x++) {
        const de = (y * 240 + x) * 3, para = ((174 + y) * 900 + 54 + x) * 3;
        t.px[para] = fotoRaw[de]; t.px[para + 1] = fotoRaw[de + 1]; t.px[para + 2] = fotoRaw[de + 2];
      }
  } else {
    // silhueta padrão de quem não tem foto
    t.circ(174, 300, 58, [168, 178, 186]);
    t.circ(174, 520, 105, [168, 178, 186]);
    t.ret(54, 174, 240, 6, [223, 229, 233]);
    t.ret(40, 500, 268, 32, BRANCO); // ombros não vazam da moldura
    t.ret(48, 494, 252, 6, VERDE_ESCURO);
  }
  const campo = (rotulo, valor, y, escala) => {
    t.texto(rotulo, 340, y, 2, CINZA);
    t.texto(String(valor).slice(0, 24), 340, y + 22, escala || 4, PRETO);
  };
  campo('NOME', titulo.nome, 176, 4);
  campo('NUMERO DO TITULO', numeroFormatado(titulo.numero), 268, 5);
  campo('ZONA', titulo.zona, 372, 5);
  t.texto('SECAO', 560, 372, 2, CINZA);
  t.texto(titulo.secao, 560, 394, 5, PRETO);
  campo('GRUPO', titulo.grupoNome || 'ELEICOES DO GRUPO', 466, 3);
  t.ret(0, 532, 900, 28, VERDE);
  t.textoCentro('VOTE COM CONSCIENCIA', 540, 2, BRANCO);
  return t.png();
}
// Baixa a foto de perfil e converte pra pixels crus com ffmpeg
// (já usado pelo bot). Sem foto/ffmpeg, devolve null e o cartão
// sai com a silhueta padrão.
async function fotoPixels(sock, alvoJid) {
  try {
    const { obterFoto } = require('./fotoPerfil');
    const foto = await obterFoto(sock, [alvoJid]);
    if (foto.padrao || !foto.image || !foto.image.url) return null;
    const axios = require('axios');
    const resp = await axios.get(foto.image.url, { responseType: 'arraybuffer', timeout: 8000 });
    const fs = require('fs'), os = require('os'), path = require('path');
    const { execFile } = require('child_process');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4-titulo-'));
    try {
      const entrada = path.join(dir, 'foto.jpg'), saida = path.join(dir, 'foto.raw');
      fs.writeFileSync(entrada, Buffer.from(resp.data));
      await new Promise((resolve, reject) => {
        execFile('ffmpeg', ['-y', '-i', entrada,
          '-vf', 'scale=240:320:force_original_aspect_ratio=increase,crop=240:320',
          '-f', 'rawvideo', '-pix_fmt', 'rgb24', saida],
          { timeout: 15000 }, err => (err ? reject(err) : resolve()));
      });
      const raw = fs.readFileSync(saida);
      return raw.length >= 240 * 320 * 3 ? raw : null;
    } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
  } catch (e) { return null; }
}
async function cmdTituloEleitor(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const mencao = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])
    .map(normalizarJid).filter(Boolean)[0];
  const eu = idDoRemetente(msg, sock);
  const alvo = mencao || eu;
  let chave = digitosDe(alvo);
  if (!chave) return responder(sock, jid, msg, '🪪 Não consegui identificar a pessoa. Tenta de novo!');
  const titulos = carregarTitulos();
  // Todos os formatos da pessoa (LID + telefone) antes de decidir:
  // título criado pelo LID é o MESMO título quando ela volta pelo
  // telefone — uma pessoa, um título só, sem título reserva pra
  // votar duas vezes.
  let alvoIds = expandirIds([...idsDoRemetente(msg, sock), alvo]);
  if (jid.endsWith('@g.us')) {
    for (const id of [...alvoIds]) {
      try { alvoIds = expandirIds([...alvoIds, ...(await idsDaPessoa(sock, jid, id))]); } catch (e) {}
    }
  }
  let titulo = titulos[chave] || titulosDaPessoa(alvoIds)[0] || null;
  if (titulo) {
    const outra = Object.keys(titulos).find(k => titulos[k].numero === titulo.numero);
    if (outra) chave = outra;
  }
  const ehMeu = mesmoUsuario(expandirIds(idsDoRemetente(msg, sock)), alvoIds);
  if (!titulo && !ehMeu)
    return responder(sock, jid, msg, '🪪 @' + chave + ' ainda não criou o título de eleitor! Ele cria com *$titulodeeleitor* 🗳️');
  let criadoAgora = false;
  if (!titulo) {
    const h = hashTexto(jid);
    titulo = {
      nome: (msg.pushName || 'Eleitor').slice(0, 30),
      numero: gerarNumeroTitulo(titulos),
      zona: String(1 + (h % 400)).padStart(3, '0'),
      secao: String(1 + (h % 900)).padStart(4, '0'),
      grupoNome: null, criadoEm: Date.now(), ids: alvoIds,
    };
    if (jid.endsWith('@g.us')) {
      try {
        const meta = await sock.groupMetadata(jid);
        if (meta && meta.subject) titulo.grupoNome = String(meta.subject).slice(0, 30);
      } catch (e) { /* sem nome do grupo, fica genérico */ }
    }
    titulos[chave] = titulo;
    db.write('titulos-eleitor.json', titulos);
    criadoAgora = true;
  } else if (ehMeu) {
    // Aprende os formatos novos da pessoa no título que já existe.
    titulo.ids = expandirIds([...(titulo.ids || []), ...alvoIds]);
    if (msg.pushName) titulo.nome = msg.pushName.slice(0, 30);
    titulos[chave] = titulo;
    db.write('titulos-eleitor.json', titulos);
  }
  const fotoRaw = await fotoPixels(sock, alvo);
  await sock.sendMessage(jid, {
    image: fotoTitulo(titulo, fotoRaw),
    caption: (criadoAgora ? '🎉 *TÍTULO DE ELEITOR CRIADO!* 🪪\n' : '🪪 *TÍTULO DE ELEITOR* 🗳️\n') +
      '👤 Nome: *' + titulo.nome + '*\n' +
      '🔢 Número: *' + numeroFormatado(titulo.numero) + '*\n' +
      '📍 Zona *' + titulo.zona + '* • Seção *' + titulo.secao + '*\n' +
      (titulo.grupoNome ? '👥 Grupo: ' + titulo.grupoNome + '\n' : '') +
      '✅ Fica salvo! Mostra quando quiser com *$titulodeeleitor*',
    mentions: [alvo],
  }, { quoted: msg });
}

// $votar <número>: voto pelo comando (mesmo efeito de mandar só
// o número no grupo).
async function cmdVotar(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '⛔ Voto pelo privado *não conta*! Manda o número do candidato lá no *grupo* da eleição. 🗳️');
  const e = eleicaoDoGrupo(jid);
  if (!e || e.fase !== 'votacao')
    return responder(sock, jid, msg, '🗳️ Não tem votação aberta neste grupo. ADM inicia com *$iniciarvotacao @Alex @Eric*.');
  const numero = String(args[0] || '').trim();
  if (!/^\d{2}$/.test(numero))
    return responder(sock, jid, msg, '🗳️ Manda só o *número do candidato* no grupo (ex.: ' +
      (e.candidatos.find(c => c.numero != null) || {}).numero + ') ou *$votar <número>*!');
  await registrarVoto(sock, msg, parseInt(numero, 10));
}

// Modelo antigo: mensagem só com o número do candidato no grupo
// (ex.: "22") conta como voto, se tem eleição aberta neste grupo
// e o número é de um candidato. Qualquer outra coisa devolve
// false e a conversa segue normal (sem spam). Chamado no index
// ANTES do aluguel, pra voto nunca ser barrado em silêncio.
async function processarVotoNumero(sock, msg, body) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) return false;
  const texto = String(body || '').trim();
  if (!/^\d{2}$/.test(texto)) return false;
  const e = eleicaoDoGrupo(jid);
  if (!e || e.fase !== 'votacao') return false;
  const numero = parseInt(texto, 10);
  if (!e.candidatos.some(c => c.numero === numero)) return false;
  await registrarVoto(sock, msg, numero);
  return true;
}

module.exports = { cmdVotar, processarVotoNumero, cmdIniciarVotacao, cmdEscolherNumero, cmdApuracao, painelApuracao, vencedorDe, promoverVencedor, cmdTituloEleitor, fotoTitulo, registrarVoto, eleicaoDoGrupo, painelVotacao, contagem, cmdTse, painelTse, htmlTse, resumoTse, tituloDoEleitor };
