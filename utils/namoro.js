// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Sistema de namoro/casamento do M4 BOT:
// - $namorar @pessoa manda o painel de pedido e a pessoa responde
//   só "sim" ou "não", SEM prefixo. Só quem recebeu o pedido pode
//   responder — outra pessoa falando sim/não não buga nada.
// - Um pedido pendente por grupo/conversa, expira em 5 minutos
//   com aviso.
// - $casar @pessoa só depois de 1 DIA de namoro com aquela pessoa,
//   com pedido sim/não no mesmo esquema.
// - $relacionamento mostra parceiro(a), status, dias juntos e
//   desde quando. $divorciar/$terminar limpam tudo.
// O relacionamento mora na conta do RPG (namoro/namoroDesde e
// conjuge/casadoDesde), com identidade LID/telefone resolvida
// igual ao resto do RPG. Os pedidos pendentes ficam em
// database/namoro-pedidos.json (runtime, fora do zip).
const db = require('./db');
const r = require('./rpg');
const { normalizarJid, digitosDe, idDoRemetente, mesmoNumeroDigitos } = require('./identidade');

const EXPIRA_MS = 5 * 60 * 1000; // 5 minutos
const UM_DIA_MS = 24 * 60 * 60 * 1000;
const timers = new Map(); // jid do chat -> timeout da expiração

function semAcento(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function carregar() {
  const d = db.read('namoro-pedidos.json', {});
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
function salvar(d) { db.write('namoro-pedidos.json', d); }

function dataBonita(ts) {
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
}
function diasJuntos(desde, agora) {
  if (!desde) return null;
  return Math.max(0, Math.floor(((agora || Date.now()) - desde) / UM_DIA_MS));
}
function textoDias(desde, agora) {
  const dias = diasJuntos(desde, agora);
  if (dias === null) return null;
  if (dias === 0) return 'começou hoje! 🎉';
  return dias + (dias === 1 ? ' dia' : ' dias');
}
// Horas que faltam pra completar 1 dia de namoro (0 = já pode casar).
// Conta antiga sem data registrada (namoro de antes desse sistema)
// não fica travada: pode casar direto.
function horasParaCasar(u, agora) {
  if (!u || !u.namoroDesde) return 0;
  const falta = UM_DIA_MS - ((agora || Date.now()) - u.namoroDesde);
  return falta <= 0 ? 0 : Math.ceil(falta / (60 * 60 * 1000));
}

// Painel do pedido, no formato do dono.
function painelPedido(tipo, deMencao, paraMencao) {
  const de = '@' + digitosDe(deMencao);
  const para = '@' + digitosDe(paraMencao);
  if (tipo === 'casamento') {
    return '💍 *PEDIDO DE CASAMENTO*\n\n'
      + de + ' convidou ' + para + ' para casar!\n\n'
      + '✅ Aceitar: "sim"\n'
      + '❌ Recusar: "não"\n\n'
      + '⏳ Expira em 5m.';
  }
  return '💞 *PEDIDO DE NAMORO*\n\n'
    + de + ' convidou ' + para + ' para um namoro!\n\n'
    + '✅ Aceitar: "sim"\n'
    + '❌ Recusar: "não"\n\n'
    + '⏳ Expira em 5m.';
}

function pedidoDoChat(jid) {
  const todos = carregar();
  return todos[jid] || null;
}
function apagarPedido(jid) {
  const todos = carregar();
  if (todos[jid]) { delete todos[jid]; salvar(todos); }
  const t = timers.get(jid);
  if (t) { clearTimeout(t); timers.delete(jid); }
}

async function avisarExpirado(sock, jid, pedido) {
  const oQue = pedido.tipo === 'casamento' ? 'pedido de casamento' : 'pedido de namoro';
  const texto = '⏳ O ' + oQue + ' de @' + digitosDe(pedido.deMencao)
    + ' para @' + digitosDe(pedido.paraMencao) + ' expirou sem resposta. 💔\n'
    + 'Se ainda quiser, é só pedir de novo!';
  try {
    await sock.sendMessage(jid, { text: texto, mentions: [pedido.deMencao, pedido.paraMencao] });
  } catch (e) { /* chat sumiu: só limpa o pedido mesmo */ }
}

// Agenda o aviso de expiração. Se o bot reiniciar no meio, o
// iniciar() reagenda a partir do que ficou salvo.
function agendarExpiracao(sock, jid, pedido) {
  const antigo = timers.get(jid);
  if (antigo) clearTimeout(antigo);
  const falta = Math.max(0, pedido.expiraEm - Date.now());
  const t = setTimeout(async () => {
    timers.delete(jid);
    const atual = pedidoDoChat(jid);
    // Só expira se for o MESMO pedido (não um novo criado depois).
    if (!atual || atual.criadoEm !== pedido.criadoEm) return;
    apagarPedido(jid);
    await avisarExpirado(sock, jid, atual);
  }, falta);
  if (t.unref) t.unref();
  timers.set(jid, t);
}

// Ao conectar: reagenda os pedidos pendentes salvos (e avisa os
// que expiraram com o bot desligado).
function iniciar(sock) {
  const todos = carregar();
  for (const jid of Object.keys(todos)) {
    const pedido = todos[jid];
    if (!pedido || !pedido.expiraEm) { apagarPedido(jid); continue; }
    agendarExpiracao(sock, jid, pedido);
  }
}

// Cria o pedido e manda o painel. Quem chama já validou contas e
// estado civil; aqui só barra o segundo pedido pendente no chat.
async function criarPedido(sock, msg, dados) {
  const jid = msg.key.remoteJid;
  const pendente = pedidoDoChat(jid);
  if (pendente && pendente.expiraEm > Date.now()) {
    return { ok: false, pendente };
  }
  if (pendente) apagarPedido(jid); // expirado que o timer não pegou
  const agora = Date.now();
  const pedido = {
    tipo: dados.tipo, // 'namoro' | 'casamento'
    deId: dados.deId, deNome: dados.deNome, deMencao: dados.deMencao,
    paraId: dados.paraId, paraNome: dados.paraNome, paraMencao: dados.paraMencao,
    paraIds: [...new Set((dados.paraIds || []).map(normalizarJid).filter(Boolean))],
    criadoEm: agora, expiraEm: agora + EXPIRA_MS,
  };
  const todos = carregar();
  todos[jid] = pedido;
  salvar(todos);
  agendarExpiracao(sock, jid, pedido);
  await sock.sendMessage(jid, {
    text: painelPedido(pedido.tipo, pedido.deMencao, pedido.paraMencao),
    mentions: [pedido.deMencao, pedido.paraMencao],
  }, { quoted: msg });
  return { ok: true, pedido };
}

// "sim"/"não" e variações naturais, sem importar maiúscula/acento.
function interpretarResposta(body) {
  const t = semAcento(body).replace(/[!.,;:]+$/g, '').trim();
  if (/^sim+$/.test(t)) return 'sim';
  if (['aceito', 'aceito sim', 'quero', 'claro', 'com certeza', 'bora', 'pode ser'].includes(t)) return 'sim';
  if (['nao', 'recuso', 'nunca', 'jamais', 'nem pensar', 'nao quero', 'nao aceito'].includes(t)) return 'nao';
  return null;
}

// A pessoa que mandou a mensagem é quem recebeu o pedido?
// Compara todos os formatos de ID (LID, telefone com/sem 55 e
// nono dígito) — outra pessoa falando sim/não não conta.
function ehQuemRecebeu(msg, sock, pedido) {
  const key = (msg && msg.key) || {};
  const candidatos = [idDoRemetente(msg, sock), key.participant, key.participantAlt, key.remoteJidAlt, key.remoteJid]
    .map(normalizarJid).filter(Boolean);
  const alvos = [...(pedido.paraIds || []), pedido.paraId, pedido.paraMencao]
    .map(normalizarJid).filter(Boolean);
  for (const c of candidatos) {
    for (const a of alvos) {
      if (c === a) return true;
      if (c.endsWith('@s.whatsapp.net') && a.endsWith('@s.whatsapp.net')
        && mesmoNumeroDigitos(digitosDe(c), digitosDe(a))) return true;
    }
  }
  return false;
}

function mensagemAceitou(pedido) {
  const de = '@' + digitosDe(pedido.deMencao);
  const para = '@' + digitosDe(pedido.paraMencao);
  const hoje = dataBonita(Date.now());
  if (pedido.tipo === 'casamento') {
    return '💍 *CASAMENTO!* 💍\n\n'
      + para + ' aceitou! ' + de + ' e ' + para + ' agora são casados! 🎉\n\n'
      + '📅 Casados desde: ' + hoje + '\n'
      + 'Que essa união dure pra sempre! 🥂💖\n\n'
      + 'Veja com $relacionamento';
  }
  return '💞 *NAMORO CONFIRMADO!* 💞\n\n'
    + para + ' aceitou! ' + de + ' e ' + para + ' agora estão namorando! ❤️\n\n'
    + '📅 Namorando desde: ' + hoje + '\n'
    + 'Depois de 1 dia de namoro já pode pedir em casamento com $casar 💍\n\n'
    + 'Veja com $relacionamento';
}
function mensagemRecusou(pedido) {
  const de = '@' + digitosDe(pedido.deMencao);
  const para = '@' + digitosDe(pedido.paraMencao);
  if (pedido.tipo === 'casamento') {
    return '💔 ' + para + ' recusou o pedido de casamento de ' + de + '.\n'
      + 'Calma, o namoro continua firme! 💞 Quem sabe daqui a um tempo... 😉';
  }
  return '💔 ' + para + ' recusou o pedido de namoro de ' + de + '.\n'
    + 'Sem mágoa! O coração não se manda... mas a amizade continua! 🤝😄';
}

// Hook do index: mensagem sem prefixo que é "sim"/"não" de quem
// recebeu o pedido pendente deste chat. Devolve true se consumiu.
async function processarResposta(sock, msg, body) {
  const jid = msg && msg.key && msg.key.remoteJid;
  if (!jid) return false;
  const pedido = pedidoDoChat(jid);
  if (!pedido) return false;
  const resposta = interpretarResposta(body);
  if (!resposta) return false;
  if (!ehQuemRecebeu(msg, sock, pedido)) return false; // só quem recebeu responde
  if (pedido.expiraEm <= Date.now()) {
    apagarPedido(jid);
    await avisarExpirado(sock, jid, pedido);
    return true;
  }
  apagarPedido(jid);
  const mentions = [pedido.deMencao, pedido.paraMencao];
  if (resposta === 'nao') {
    await sock.sendMessage(jid, { text: mensagemRecusou(pedido), mentions }, { quoted: msg });
    return true;
  }
  // Aceitou: confere o estado atual das contas antes de fechar
  // (pode ter mudado em outro grupo enquanto o pedido esperava).
  const de = r.get(pedido.deId);
  const para = r.get(pedido.paraId);
  if (!de || !para) {
    await sock.sendMessage(jid, { text: '😅 Opa, uma das contas sumiu e o pedido foi cancelado. Criem a conta com $criarconta e tentem de novo!', mentions }, { quoted: msg });
    return true;
  }
  const agora = Date.now();
  if (pedido.tipo === 'casamento') {
    if (de.conjuge || para.conjuge || de.namoro !== pedido.paraId || para.namoro !== pedido.deId) {
      await sock.sendMessage(jid, { text: '😅 O relacionamento mudou enquanto o pedido esperava, então ele foi cancelado. Confere com $relacionamento!', mentions }, { quoted: msg });
      return true;
    }
    de.conjuge = pedido.paraId; de.casadoDesde = agora; r.save(pedido.deId, de);
    para.conjuge = pedido.deId; para.casadoDesde = agora; r.save(pedido.paraId, para);
  } else {
    if (de.namoro || de.conjuge || para.namoro || para.conjuge) {
      await sock.sendMessage(jid, { text: '😅 Alguém já entrou num relacionamento enquanto o pedido esperava, então ele foi cancelado. Confere com $relacionamento!', mentions }, { quoted: msg });
      return true;
    }
    de.namoro = pedido.paraId; de.namoroDesde = agora; r.save(pedido.deId, de);
    para.namoro = pedido.deId; para.namoroDesde = agora; r.save(pedido.paraId, para);
  }
  await sock.sendMessage(jid, { text: mensagemAceitou(pedido), mentions }, { quoted: msg });
  return true;
}

// Status resumido de uma conta, pro $relacionamento e avisos.
function statusDe(u) {
  if (!u) return { estado: 'semconta' };
  if (u.conjuge) return { estado: 'casado', parceiroId: u.conjuge, desde: u.casadoDesde || null, juntosDesde: u.namoroDesde || u.casadoDesde || null };
  if (u.namoro) return { estado: 'namorando', parceiroId: u.namoro, desde: u.namoroDesde || null, juntosDesde: u.namoroDesde || null };
  return { estado: 'solteiro' };
}

// Termina namoro/casamento dos dois lados. Devolve o que era.
function terminar(id, u) {
  if (!u || (!u.conjuge && !u.namoro)) return null;
  const era = u.conjuge ? 'casamento' : 'namoro';
  const outroId = u.conjuge || u.namoro;
  const outro = r.get(outroId);
  u.conjuge = null; u.casadoDesde = null; u.namoro = null; u.namoroDesde = null;
  r.save(id, u);
  if (outro) {
    outro.conjuge = null; outro.casadoDesde = null; outro.namoro = null; outro.namoroDesde = null;
    r.save(outroId, outro);
  }
  return era;
}

module.exports = {
  EXPIRA_MS, UM_DIA_MS, painelPedido, criarPedido, pedidoDoChat,
  processarResposta, interpretarResposta, iniciar, statusDe, terminar,
  horasParaCasar, diasJuntos, textoDias, dataBonita,
};
