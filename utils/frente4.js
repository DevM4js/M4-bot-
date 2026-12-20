// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 4 da meta 2K: RPG, economia, social e relacionamento.
// Integração: moeda/inventário/pet/clã/namoro são os sistemas que
// já existem (utils/rpg.js, database/rpg.json, cla.json) — nada de
// moeda paralela. O banco próprio (database/frente4.json) guarda só
// o que é novo: dados sociais pessoais/do grupo, banco do clã,
// ofertas em custódia e vaquinhas. Chave de pessoa = id canônico
// do resolverConta/contaDeIds (nunca JID de grupo).
const db = require('./db');
const r = require('./rpg');
const prem = require('./premium');
const namoro = require('./namoro');
const { responder } = require('./header');
const { jidMarcado, resolverJidPessoa, contextInfoDe } = require('./mencao');
const { normalizarJid, digitosDe, idDoRemetente, mesmoUsuario, idsDoRemetente } = require('./identidade');

const SEP = '━━━━━━━━━━━━━━━';
const handlers = {};
function reg(nome, fn) { handlers[nome] = fn; }
function fmt(n) { return Number(n || 0).toLocaleString('pt-BR'); }
function sorteia(l) { return l[Math.floor(Math.random() * l.length)]; }
function inteiro(v, min, max) {
  const n = Math.floor(Number(String(v == null ? '' : v).replace(',', '.')));
  if (!Number.isFinite(n)) return null;
  if (min != null && n < min) return null;
  if (max != null && n > max) return null;
  return n;
}
function tempoTxt(ms) {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
  if (d > 0) return d + 'd ' + h + 'h';
  if (h > 0) return h + 'h ' + m + 'min';
  if (m > 0) return m + 'min ' + ss + 's';
  return ss + 's';
}
function hojeSP(ts) {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date(ts || Date.now())); }
  catch (e) { return new Date(ts || Date.now()).toISOString().slice(0, 10); }
}
function horaSP() {
  try { return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', hour12: false }).format(new Date())); }
  catch (e) { return new Date().getHours(); }
}
function dataBonita(ts) { return new Date(ts).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }); }
function semAcento(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
function barra(pct, tam) {
  const t = tam || 10;
  const cheio = Math.max(0, Math.min(t, Math.round((pct || 0) / 100 * t)));
  return '█'.repeat(cheio) + '░'.repeat(t - cheio);
}
// Semente determinística (preço do dia, carta do nome etc.)
function semente(txt) {
  let h = 2166136261;
  const s = String(txt);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}

async function dizer(sock, msg, texto, mentions) {
  const jid = msg.key.remoteJid;
  if (mentions && mentions.length) return sock.sendMessage(jid, { text: texto, mentions }, { quoted: msg });
  return responder(sock, jid, msg, texto);
}
function nomeDe(msg) { return (msg && msg.pushName) || 'Alguém'; }

// ---------- banco próprio da frente ----------
function lerF() {
  const d = db.read('frente4.json', {});
  const base = (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
  if (!base.pessoas || typeof base.pessoas !== 'object') base.pessoas = {};
  if (!base.grupos || typeof base.grupos !== 'object') base.grupos = {};
  if (!base.clas || typeof base.clas !== 'object') base.clas = {};
  if (!Array.isArray(base.ofertas)) base.ofertas = [];
  if (!base.vaquinhas || typeof base.vaquinhas !== 'object') base.vaquinhas = {};
  return base;
}
function salvarF(f) { db.write('frente4.json', f); }
// Id canônico de quem mandou (mesmo sem conta RPG). Nunca grupo.
function meuId(msg, sock) { return r.resolverConta(msg, sock).id; }
function pessoaF(f, id) {
  if (!f.pessoas[id] || typeof f.pessoas[id] !== 'object') f.pessoas[id] = {};
  return f.pessoas[id];
}
function grupoF(f, chat) {
  if (!f.grupos[chat] || typeof f.grupos[chat] !== 'object') f.grupos[chat] = {};
  return f.grupos[chat];
}
async function semIdentidade(sock, msg) {
  await dizer(sock, msg, '😅 Não consegui identificar quem mandou a mensagem. Tenta de novo!');
}
// Alvo marcado: { id canônico, u conta ou null, mencao, textoMencao }
async function alvoMarcado(sock, msg) {
  const marcado = jidMarcado(msg);
  if (!marcado) return null;
  const ids = await prem.idsDaPessoa(sock, msg.key.remoteJid, marcado);
  const conta = r.contaDeIds(ids);
  const mencao = await resolverJidPessoa(sock, msg, marcado);
  return { id: conta.id, u: conta.u, ids, mencao, texto: '@' + digitosDe(mencao) };
}
function souEu(msg, sock, alvo) {
  if (!alvo) return false;
  return mesmoUsuario(idsDoRemetente(msg, sock), alvo.ids || [alvo.id]);
}
function argsSemMencao(args) { return (args || []).filter(a => !/^@\d+$/.test(a)); }

// ---------- conta RPG ----------
async function contaOuAvisa(sock, msg) {
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) {
    await dizer(sock, msg, '⚔️ *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! 😄');
    return null;
  }
  regenEnergia(u);
  return { id, u };
}
// Energia regenera 1 a cada 3 min (aplicado nos comandos desta
// frente, pra trabalho não travar pra sempre quem gastou tudo).
function regenEnergia(u) {
  const agora = Date.now();
  if (typeof u.energia !== 'number') u.energia = 100;
  if (!u.energiaRegen4) { u.energiaRegen4 = agora; return; }
  const ganho = Math.floor((agora - u.energiaRegen4) / 180000);
  if (ganho > 0) {
    u.energia = Math.min(100, u.energia + ganho);
    u.energiaRegen4 = u.energia >= 100 ? agora : u.energiaRegen4 + ganho * 180000;
  }
}
function cdFalta(u, chave, ms) {
  if (!u.cooldowns || typeof u.cooldowns !== 'object') u.cooldowns = {};
  const falta = ms - (Date.now() - (u.cooldowns[chave] || 0));
  return falta > 0 ? falta : 0;
}
function cdMarca(u, chave) {
  if (!u.cooldowns || typeof u.cooldowns !== 'object') u.cooldowns = {};
  u.cooldowns[chave] = Date.now();
}
function contar(u, chave, qtd) {
  if (!u.contadores4 || typeof u.contadores4 !== 'object') u.contadores4 = {};
  u.contadores4[chave] = (u.contadores4[chave] || 0) + (qtd || 1);
  return u.contadores4[chave];
}
function extrato(u, txt) {
  if (!Array.isArray(u.extrato)) u.extrato = [];
  u.extrato.unshift({ data: new Date().toLocaleDateString('pt-BR'), txt });
  u.extrato = u.extrato.slice(0, 30);
}
function temItem(u, idItem, qtd) {
  return (u.inventario || []).filter(x => x === idItem).length >= (qtd || 1);
}
function tirarItem(u, idItem, qtd) {
  let falta = qtd || 1;
  u.inventario = (u.inventario || []).filter(x => {
    if (x === idItem && falta > 0) { falta--; return false; }
    return true;
  });
  return falta === 0;
}
function nomeItem(idItem) {
  const item = r.itemPorId(idItem);
  if (item) return item.emoji + ' ' + item.nome;
  const min = r.minerioPorId(idItem);
  if (min) return min.emoji + ' ' + min.nome;
  return idItem;
}
function acharQualquerItem(txt) {
  const item = r.acharItem(txt);
  if (item) return item.id;
  const min = r.acharMinerio(txt);
  if (min) return min.id;
  return null;
}
// Transferência sem duplicar: debita só o que coube no teto do outro.
function transferir(de, para, valor) {
  const v = Math.floor(valor);
  if (!(v > 0) || de.moedas < v) return 0;
  const res = r.creditar(para, v);
  de.moedas -= res.creditado;
  return res.creditado;
}

// ============================================================
// SOCIAL ÚTIL (menuGeral) — dados em frente4.json, sem moeda
// ============================================================
// Diário de texto pessoal: gratidão, diário de bordo, sonhos,
// aprendizado e banco de ideias (cada um com seu campo/uso).
function diarioTexto(cfg) {
  return async (sock, msg, args) => {
    const id = meuId(msg, sock);
    if (!id) return semIdentidade(sock, msg);
    const sub = semAcento(args[0]);
    const f = lerF();
    const p = pessoaF(f, id);
    if (!Array.isArray(p[cfg.campo])) p[cfg.campo] = [];
    const lista = p[cfg.campo];
    if (sub === 'lista' || sub === 'ver' || !args.length) {
      if (!lista.length) { await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\nNada registrado ainda.\n' + cfg.ajuda); return; }
      const linhas = lista.slice(-10).reverse().map((e, i) => (i + 1) + '. *' + e.data + '* — ' + e.txt);
      await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '* (' + lista.length + ' registro(s))\n' + SEP + '\n' + linhas.join('\n') + '\n\n' + cfg.ajuda);
      return;
    }
    if (cfg.sortear && (sub === 'sortear' || sub === 'aleatorio')) {
      if (!lista.length) { await dizer(sock, msg, cfg.emoji + ' Nada pra sortear ainda 😅\n' + cfg.ajuda); return; }
      const e = sorteia(lista);
      await dizer(sock, msg, cfg.emoji + ' *SORTEADO DO SEU REGISTRO*\n' + SEP + '\n*' + e.data + '* — ' + e.txt);
      return;
    }
    const txt = args.join(' ').trim().slice(0, 300);
    if (txt.length < 2) { await dizer(sock, msg, cfg.ajuda); return; }
    lista.push({ data: dataBonita(Date.now()), dia: hojeSP(), txt });
    if (lista.length > 200) p[cfg.campo] = lista.slice(-200);
    salvarF(f);
    const hojeQtd = lista.filter(e => e.dia === hojeSP()).length;
    await dizer(sock, msg, cfg.emoji + ' *REGISTRADO!*\n' + SEP + '\n“' + txt + '”\n📅 Hoje: ' + hojeQtd + ' • Total: ' + lista.length + '\nVê tudo com $' + cfg.cmd + ' lista');
  };
}
reg('gratidao', diarioTexto({ cmd: 'gratidao', campo: 'gratidao', emoji: '🙏', titulo: 'DIÁRIO DE GRATIDÃO', ajuda: 'Registra: $gratidao <pelo que você é grato hoje>\nEx: $gratidao minha família ter saúde' }));
reg('diariobordo', diarioTexto({ cmd: 'diariobordo', campo: 'diario', emoji: '📓', titulo: 'DIÁRIO DE BORDO', ajuda: 'Registra o dia: $diariobordo <como foi seu dia>\nEx: $diariobordo terminei o projeto e treinei' }));
reg('registrosonho', diarioTexto({ cmd: 'registrosonho', campo: 'sonhos', emoji: '🌙', titulo: 'DIÁRIO DE SONHOS', ajuda: 'Anota ao acordar: $registrosonho <o que você sonhou>\nEx: $registrosonho voava sobre a praia' }));
reg('aprendizado', diarioTexto({ cmd: 'aprendizado', campo: 'aprendizados', emoji: '💡', titulo: 'O QUE EU APRENDI', sortear: true, ajuda: 'Registra: $aprendizado <o que aprendeu hoje>\nRelembra um: $aprendizado sortear' }));
reg('bancodeideias', diarioTexto({ cmd: 'bancodeideias', campo: 'ideias', emoji: '🧠', titulo: 'BANCO DE IDEIAS', sortear: true, ajuda: 'Guarda: $bancodeideias <sua ideia>\nPega uma pra executar: $bancodeideias sortear' }));

// Agenda pessoal com data/hora
reg('agenda', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '📅 *AGENDA PESSOAL*\n' + SEP + '\n• $agenda add <dd/mm> <hh:mm> <compromisso>\n• $agenda lista\n• $agenda remover <número>\nEx: $agenda add 25/12 19:00 ceia na casa da vó';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.agenda)) p.agenda = [];
  if (sub === 'add' || sub === 'adicionar') {
    const mData = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/.exec(args[1] || '');
    const mHora = /^(\d{1,2}):(\d{2})$/.exec(args[2] || '');
    const txt = args.slice(3).join(' ').trim().slice(0, 120);
    if (!mData || !mHora || !txt) { await dizer(sock, msg, ajuda); return; }
    const ano = mData[3] ? Number(mData[3]) : new Date().getFullYear();
    const quando = new Date(ano, Number(mData[2]) - 1, Number(mData[1]), Number(mHora[1]), Number(mHora[2]));
    if (isNaN(quando) || quando.getDate() !== Number(mData[1])) { await dizer(sock, msg, '😅 Data inválida. Confere o dia/mês e tenta de novo.\n' + ajuda); return; }
    p.agenda.push({ quando: quando.getTime(), txt });
    p.agenda.sort((a, b) => a.quando - b.quando);
    salvarF(f);
    await dizer(sock, msg, '📅 *COMPROMISSO SALVO!*\n' + SEP + '\n🗓️ ' + dataBonita(quando.getTime()) + ' às ' + args[2] + '\n📌 ' + txt);
    return;
  }
  if (sub === 'remover' || sub === 'apagar') {
    const n = inteiro(args[1], 1, p.agenda.length);
    if (!n) { await dizer(sock, msg, 'Usa $agenda lista pra ver os números e $agenda remover <número>.'); return; }
    const [removido] = p.agenda.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '🗑️ Removido: *' + removido.txt + '* (' + dataBonita(removido.quando) + ')');
    return;
  }
  if (!args.length || sub === 'lista' || sub === 'ver') {
    const agora = Date.now();
    const futuros = p.agenda.filter(e => e.quando >= agora - 3600000);
    if (!futuros.length) { await dizer(sock, msg, '📅 Nenhum compromisso próximo.\n' + ajuda); return; }
    const linhas = futuros.slice(0, 15).map((e) => {
      const idx = p.agenda.indexOf(e) + 1;
      const falta = e.quando - agora;
      const quandoTxt = falta < 0 ? 'agora há pouco' : 'em ' + tempoTxt(falta);
      return idx + '. *' + dataBonita(e.quando) + '* ' + new Date(e.quando).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }) + ' — ' + e.txt + ' (' + quandoTxt + ')';
    });
    await dizer(sock, msg, '📅 *SUA AGENDA*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  await dizer(sock, msg, ajuda);
});

// Tarefas (to-do pessoal)
reg('tarefas', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '✅ *TAREFAS*\n' + SEP + '\n• $tarefas add <tarefa>\n• $tarefas concluir <número>\n• $tarefas lista\n• $tarefas limpar (tira as concluídas)';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.tarefas)) p.tarefas = [];
  if (sub === 'add' || sub === 'adicionar') {
    const txt = args.slice(1).join(' ').trim().slice(0, 140);
    if (!txt) { await dizer(sock, msg, ajuda); return; }
    p.tarefas.push({ txt, feita: false, criada: hojeSP() });
    salvarF(f);
    await dizer(sock, msg, '✅ Tarefa adicionada: *' + txt + '*\nPendentes: ' + p.tarefas.filter(t => !t.feita).length);
    return;
  }
  if (sub === 'concluir' || sub === 'feita' || sub === 'ok') {
    const n = inteiro(args[1], 1, p.tarefas.length);
    if (!n) { await dizer(sock, msg, 'Vê os números com $tarefas lista e conclui com $tarefas concluir <número>.'); return; }
    p.tarefas[n - 1].feita = true;
    salvarF(f);
    const pend = p.tarefas.filter(t => !t.feita).length;
    await dizer(sock, msg, '🎉 Concluída: *' + p.tarefas[n - 1].txt + '*\n' + (pend ? 'Faltam ' + pend + ' tarefa(s). Bora!' : 'Tudo feito! 🏆'));
    return;
  }
  if (sub === 'limpar') {
    const antes = p.tarefas.length;
    p.tarefas = p.tarefas.filter(t => !t.feita);
    salvarF(f);
    await dizer(sock, msg, '🧹 Limpei ' + (antes - p.tarefas.length) + ' tarefa(s) concluída(s).');
    return;
  }
  if (!p.tarefas.length) { await dizer(sock, msg, ajuda); return; }
  const linhas = p.tarefas.map((t, i) => (i + 1) + '. ' + (t.feita ? '✅ ~' + t.txt + '~' : '⬜ ' + t.txt));
  await dizer(sock, msg, '✅ *SUAS TAREFAS*\n' + SEP + '\n' + linhas.join('\n') + '\n\nConclui com $tarefas concluir <número>');
});

// Metas pessoais com progresso
reg('meta', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🎯 *METAS PESSOAIS*\n' + SEP + '\n• $meta criar <nome> <alvo> [unidade]\n• $meta progresso <número> <quanto avançou>\n• $meta lista\nEx: $meta criar ler livros 12 livros';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.metas)) p.metas = [];
  if (sub === 'criar' || sub === 'nova') {
    const resto = args.slice(1);
    const idxAlvo = resto.findIndex(a => /^\d+([.,]\d+)?$/.test(a));
    if (idxAlvo < 1) { await dizer(sock, msg, ajuda); return; }
    const nome = resto.slice(0, idxAlvo).join(' ').slice(0, 60);
    const alvo = Number(resto[idxAlvo].replace(',', '.'));
    const unidade = resto.slice(idxAlvo + 1).join(' ').slice(0, 20) || '';
    if (!(alvo > 0)) { await dizer(sock, msg, ajuda); return; }
    p.metas.push({ nome, alvo, unidade, atual: 0, criada: hojeSP() });
    salvarF(f);
    await dizer(sock, msg, '🎯 *META CRIADA!*\n' + SEP + '\n📌 ' + nome + ': 0/' + alvo + ' ' + unidade + '\nAvança com $meta progresso ' + p.metas.length + ' <quanto>');
    return;
  }
  if (sub === 'progresso' || sub === 'avancar') {
    const n = inteiro(args[1], 1, p.metas.length);
    const qtd = Number(String(args[2] || '').replace(',', '.'));
    if (!n || !(qtd > 0)) { await dizer(sock, msg, ajuda); return; }
    const m = p.metas[n - 1];
    m.atual = Math.min(m.alvo, (m.atual || 0) + qtd);
    salvarF(f);
    const pct = Math.round(m.atual / m.alvo * 100);
    await dizer(sock, msg, (pct >= 100 ? '🏆 *META BATIDA!* 🎉' : '🎯 *PROGRESSO REGISTRADO*') + '\n' + SEP + '\n📌 ' + m.nome + '\n' + barra(pct) + ' ' + pct + '% (' + m.atual + '/' + m.alvo + ' ' + m.unidade + ')');
    return;
  }
  if (!p.metas.length) { await dizer(sock, msg, ajuda); return; }
  const linhas = p.metas.map((m, i) => {
    const pct = Math.round((m.atual || 0) / m.alvo * 100);
    return (i + 1) + '. 📌 *' + m.nome + '*\n   ' + barra(pct) + ' ' + pct + '% (' + (m.atual || 0) + '/' + m.alvo + ' ' + m.unidade + ')';
  });
  await dizer(sock, msg, '🎯 *SUAS METAS*\n' + SEP + '\n' + linhas.join('\n'));
});

// Hábitos com streak
reg('habito', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🔥 *HÁBITOS*\n' + SEP + '\n• $habito criar <nome>\n• $habito marcar <nome> (fez hoje!)\n• $habito lista\nEx: $habito criar treinar';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!p.habitos || typeof p.habitos !== 'object') p.habitos = {};
  const nome = args.slice(1).join(' ').trim().slice(0, 40);
  if (sub === 'criar' || sub === 'novo') {
    if (!nome) { await dizer(sock, msg, ajuda); return; }
    const chave = semAcento(nome);
    if (p.habitos[chave]) { await dizer(sock, msg, '😅 Você já tem o hábito *' + p.habitos[chave].nome + '*. Marca com $habito marcar ' + nome); return; }
    p.habitos[chave] = { nome, streak: 0, recorde: 0, total: 0, ultimo: '' };
    salvarF(f);
    await dizer(sock, msg, '🔥 Hábito criado: *' + nome + '*\nMarca todo dia com $habito marcar ' + nome + ' pra manter a sequência!');
    return;
  }
  if (sub === 'marcar' || sub === 'feito' || sub === 'ok') {
    const chave = semAcento(nome);
    const h = p.habitos[chave];
    if (!h) { await dizer(sock, msg, '😅 Hábito não encontrado. Cria com $habito criar ' + (nome || '<nome>')); return; }
    const hoje = hojeSP();
    if (h.ultimo === hoje) { await dizer(sock, msg, '✅ *' + h.nome + '* já foi marcado hoje! Sequência: 🔥 ' + h.streak + ' dia(s).'); return; }
    const ontem = hojeSP(Date.now() - 86400000);
    h.streak = h.ultimo === ontem ? h.streak + 1 : 1;
    h.recorde = Math.max(h.recorde || 0, h.streak);
    h.total = (h.total || 0) + 1;
    h.ultimo = hoje;
    salvarF(f);
    await dizer(sock, msg, '🔥 *' + h.nome + '* marcado!\nSequência: *' + h.streak + ' dia(s)* • Recorde: ' + h.recorde + ' • Total: ' + h.total + (h.streak >= 7 ? '\n🏆 Uma semana seguida, monstro!' : ''));
    return;
  }
  const lista = Object.values(p.habitos);
  if (!lista.length) { await dizer(sock, msg, ajuda); return; }
  const hoje = hojeSP();
  const linhas = lista.map(h => '• *' + h.nome + '* — 🔥 ' + h.streak + ' dia(s)' + (h.ultimo === hoje ? ' ✅ hoje' : ' ⬜ falta hoje') + ' (recorde ' + (h.recorde || 0) + ')');
  await dizer(sock, msg, '🔥 *SEUS HÁBITOS*\n' + SEP + '\n' + linhas.join('\n'));
});

// Humor 1-5 com gráfico de texto; humorgrupo agrega o grupo hoje
const HUMORES = ['', '😖 péssimo', '😕 mal', '😐 ok', '🙂 bem', '😄 ótimo'];
reg('humor', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.humor)) p.humor = [];
  const nota = inteiro(args[0], 1, 5);
  if (!nota) {
    if (!p.humor.length) { await dizer(sock, msg, '🌡️ *HUMOR*\n' + SEP + '\nRegistra como você tá: $humor <1 a 5>\n1 😖 • 2 😕 • 3 😐 • 4 🙂 • 5 😄'); return; }
    const ultimos = p.humor.slice(-7);
    const linhas = ultimos.map(e => e.data + ' ' + '▮'.repeat(e.nota) + '▯'.repeat(5 - e.nota) + ' ' + HUMORES[e.nota]);
    const media = ultimos.reduce((t, e) => t + e.nota, 0) / ultimos.length;
    await dizer(sock, msg, '🌡️ *SEU HUMOR (últimos registros)*\n' + SEP + '\n' + linhas.join('\n') + '\nMédia: *' + media.toFixed(1) + '/5*\nRegistra o de hoje: $humor <1 a 5>');
    return;
  }
  const hoje = hojeSP();
  const existente = p.humor.find(e => e.dia === hoje);
  if (existente) { existente.nota = nota; existente.data = dataBonita(Date.now()); }
  else p.humor.push({ dia: hoje, data: dataBonita(Date.now()), nota });
  if (p.humor.length > 90) p.humor = p.humor.slice(-90);
  // Agregado anônimo do grupo (só a nota, sem nome na média)
  const chat = msg.key.remoteJid;
  if (chat.endsWith('@g.us')) {
    const g = grupoF(f, chat);
    if (!g.humorDia || g.humorDia.dia !== hoje) g.humorDia = { dia: hoje, notas: {} };
    g.humorDia.notas[id] = nota;
  }
  salvarF(f);
  await dizer(sock, msg, '🌡️ Humor registrado: *' + HUMORES[nota] + '* (' + nota + '/5)\nVê seu gráfico com $humor' + (chat.endsWith('@g.us') ? ' • média do grupo com $humorgrupo' : ''));
});
reg('humorgrupo', async (sock, msg) => {
  const chat = msg.key.remoteJid;
  if (!chat.endsWith('@g.us')) { await dizer(sock, msg, '🌡️ Esse comando é pra grupo! Registra o seu com $humor <1 a 5>.'); return; }
  const f = lerF(); const g = grupoF(f, chat);
  const hoje = hojeSP();
  const notas = g.humorDia && g.humorDia.dia === hoje ? Object.values(g.humorDia.notas || {}) : [];
  if (!notas.length) { await dizer(sock, msg, '🌡️ Ninguém registrou o humor hoje ainda.\nComeça com $humor <1 a 5> (a média é anônima).'); return; }
  const media = notas.reduce((t, n) => t + n, 0) / notas.length;
  const dist = [1, 2, 3, 4, 5].map(n => HUMORES[n].split(' ')[0] + ' ' + notas.filter(x => x === n).length).join(' • ');
  await dizer(sock, msg, '🌡️ *HUMOR DO GRUPO HOJE*\n' + SEP + '\nMédia: *' + media.toFixed(1) + '/5* (' + notas.length + ' pessoa(s), anônimo)\n' + dist + '\n\nRegistra o seu: $humor <1 a 5>');
});

// Sono: registro pessoal (sem conselho médico)
reg('registrosono', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.sono)) p.sono = [];
  const horas = Number(String(args[0] || '').replace(',', '.'));
  if (!(horas > 0 && horas <= 24)) {
    if (!p.sono.length) { await dizer(sock, msg, '😴 *REGISTRO DE SONO*\n' + SEP + '\nAnota quanto dormiu: $registrosono <horas> [qualidade 1-5]\nEx: $registrosono 7.5 4'); return; }
    const ult = p.sono.slice(-7);
    const media = ult.reduce((t, e) => t + e.horas, 0) / ult.length;
    const linhas = ult.map(e => e.data + ' — ' + e.horas + 'h' + (e.qualidade ? ' • qualidade ' + e.qualidade + '/5' : ''));
    await dizer(sock, msg, '😴 *SEU SONO*\n' + SEP + '\n' + linhas.join('\n') + '\nMédia dos últimos ' + ult.length + ': *' + media.toFixed(1) + 'h*');
    return;
  }
  const qualidade = inteiro(args[1], 1, 5);
  p.sono.push({ dia: hojeSP(), data: dataBonita(Date.now()), horas, qualidade: qualidade || null });
  if (p.sono.length > 60) p.sono = p.sono.slice(-60);
  salvarF(f);
  const ult = p.sono.slice(-7);
  const media = ult.reduce((t, e) => t + e.horas, 0) / ult.length;
  await dizer(sock, msg, '😴 Sono registrado: *' + horas + 'h*' + (qualidade ? ' (qualidade ' + qualidade + '/5)' : '') + '\nMédia da semana: *' + media.toFixed(1) + 'h*');
});

// Leitura: livro atual e progresso
reg('leitura', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '📚 *LEITURA*\n' + SEP + '\n• $leitura livro <nome> <total de páginas>\n• $leitura ler <páginas lidas agora>\n• $leitura (vê o progresso)';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (sub === 'livro' || sub === 'novo') {
    const resto = args.slice(1);
    const total = inteiro(resto[resto.length - 1], 1, 100000);
    const nome = resto.slice(0, -1).join(' ').trim().slice(0, 80);
    if (!nome || !total) { await dizer(sock, msg, ajuda); return; }
    if (!Array.isArray(p.livrosLidos)) p.livrosLidos = [];
    if (p.leitura && p.leitura.pagina >= p.leitura.total) p.livrosLidos.push(p.leitura.nome);
    p.leitura = { nome, total, pagina: 0, inicio: hojeSP() };
    salvarF(f);
    await dizer(sock, msg, '📚 *NOVO LIVRO!*\n' + SEP + '\n📖 ' + nome + ' (' + total + ' páginas)\nRegistra com $leitura ler <páginas>');
    return;
  }
  if (!p.leitura) { await dizer(sock, msg, ajuda); return; }
  const l = p.leitura;
  if (sub === 'ler' || sub === 'li') {
    const qtd = inteiro(args[1], 1, 10000);
    if (!qtd) { await dizer(sock, msg, ajuda); return; }
    l.pagina = Math.min(l.total, (l.pagina || 0) + qtd);
    salvarF(f);
    const pct = Math.round(l.pagina / l.total * 100);
    await dizer(sock, msg, (pct >= 100 ? '🏆 *LIVRO TERMINADO!* 🎉' : '📚 *PROGRESSO*') + '\n' + SEP + '\n📖 ' + l.nome + '\n' + barra(pct) + ' ' + pct + '% (' + l.pagina + '/' + l.total + ' páginas)');
    return;
  }
  const pct = Math.round((l.pagina || 0) / l.total * 100);
  await dizer(sock, msg, '📚 *LEITURA ATUAL*\n' + SEP + '\n📖 ' + l.nome + '\n' + barra(pct) + ' ' + pct + '% (' + (l.pagina || 0) + '/' + l.total + ' páginas)\nLivros terminados: ' + ((p.livrosLidos || []).length) + '\nLê mais: $leitura ler <páginas>');
});

// Sessões de estudo e exercício (minutos por dia)
function registroMinutos(cfg) {
  return async (sock, msg, args) => {
    const id = meuId(msg, sock);
    if (!id) return semIdentidade(sock, msg);
    const f = lerF(); const p = pessoaF(f, id);
    if (!Array.isArray(p[cfg.campo])) p[cfg.campo] = [];
    const lista = p[cfg.campo];
    // último token numérico = minutos; resto = matéria/tipo
    const resto = args.slice();
    const min = inteiro(resto[resto.length - 1], 1, 1440);
    const tipo = resto.slice(0, -1).join(' ').trim().slice(0, 40);
    if (!min || !tipo) {
      const semana = lista.filter(e => Date.now() - e.ts < 7 * 86400000);
      const totalSemana = semana.reduce((t, e) => t + e.min, 0);
      const porTipo = {};
      semana.forEach(e => { porTipo[e.tipo] = (porTipo[e.tipo] || 0) + e.min; });
      const linhas = Object.entries(porTipo).sort((a, b) => b[1] - a[1]).map(([t, m]) => '• ' + t + ': ' + m + ' min');
      await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\n' + cfg.ajuda + (linhas.length ? '\n\n📊 Últimos 7 dias: *' + totalSemana + ' min*\n' + linhas.join('\n') : ''));
      return;
    }
    lista.push({ ts: Date.now(), dia: hojeSP(), tipo, min });
    if (lista.length > 200) p[cfg.campo] = lista.slice(-200);
    salvarF(f);
    const hojeMin = lista.filter(e => e.dia === hojeSP()).reduce((t, e) => t + e.min, 0);
    const semanaMin = lista.filter(e => Date.now() - e.ts < 7 * 86400000).reduce((t, e) => t + e.min, 0);
    await dizer(sock, msg, cfg.emoji + ' *REGISTRADO!*\n' + SEP + '\n' + tipo + ': +' + min + ' min\nHoje: *' + hojeMin + ' min* • Semana: *' + semanaMin + ' min*');
  };
}
reg('sessoesestudo', registroMinutos({ campo: 'estudo', emoji: '📖', titulo: 'SESSÕES DE ESTUDO', ajuda: 'Registra: $sessoesestudo <matéria> <minutos>\nEx: $sessoesestudo matemática 45' }));
reg('exercicio', registroMinutos({ campo: 'exercicio', emoji: '🏃', titulo: 'EXERCÍCIO', ajuda: 'Registra: $exercicio <tipo> <minutos>\nEx: $exercicio corrida 30' }));

// Água do dia
reg('beberagua', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const f = lerF(); const p = pessoaF(f, id);
  const hoje = hojeSP();
  if (!p.agua || p.agua.dia !== hoje) p.agua = { dia: hoje, copos: 0, meta: (p.agua && p.agua.meta) || 8 };
  const sub = semAcento(args[0]);
  if (sub === 'meta') {
    const m = inteiro(args[1], 1, 30);
    if (!m) { await dizer(sock, msg, '💧 Define sua meta: $beberagua meta <copos por dia>'); return; }
    p.agua.meta = m; salvarF(f);
    await dizer(sock, msg, '💧 Meta de água: *' + m + ' copos/dia*. Registra cada um com $beberagua');
    return;
  }
  if (args.length && sub !== 'ver') {
    const qtd = inteiro(args[0], 1, 10) || 1;
    p.agua.copos += qtd;
  } else if (!args.length) p.agua.copos += 1;
  salvarF(f);
  const pct = Math.round(p.agua.copos / p.agua.meta * 100);
  await dizer(sock, msg, '💧 *ÁGUA DE HOJE*\n' + SEP + '\n' + barra(pct) + ' ' + p.agua.copos + '/' + p.agua.meta + ' copos' + (pct >= 100 ? '\n🏆 Meta batida, hidratado(a)!' : '\nRegistra outro copo com $beberagua'));
});

// Check-in diário com streak
reg('checkin', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const f = lerF(); const p = pessoaF(f, id);
  if (!p.checkin || typeof p.checkin !== 'object') p.checkin = { streak: 0, recorde: 0, ultimo: '', total: 0 };
  const c = p.checkin;
  const hoje = hojeSP();
  if (c.ultimo === hoje) {
    await dizer(sock, msg, '✅ Check-in de hoje já feito! Sequência: 🔥 *' + c.streak + ' dia(s)* (recorde ' + c.recorde + ')');
    return;
  }
  const estado = args.join(' ').trim().slice(0, 60);
  const ontem = hojeSP(Date.now() - 86400000);
  c.streak = c.ultimo === ontem ? c.streak + 1 : 1;
  c.recorde = Math.max(c.recorde || 0, c.streak);
  c.total = (c.total || 0) + 1;
  c.ultimo = hoje;
  salvarF(f);
  await dizer(sock, msg, '✅ *CHECK-IN FEITO!*' + (estado ? '\nEstado de hoje: ' + estado : '') + '\n🔥 Sequência: *' + c.streak + ' dia(s)* • Recorde: ' + c.recorde + ' • Total: ' + c.total);
});

// Foco (sessão cronometrada)
reg('foco', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🎯 *FOCO*\n' + SEP + '\n• $foco iniciar <minutos> [no quê]\n• $foco concluir\n• $foco cancelar\n• $foco (vê seu total)';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!p.foco || typeof p.foco !== 'object') p.foco = { atual: null, historico: [] };
  if (sub === 'iniciar' || sub === 'comecar') {
    if (p.foco.atual) { await dizer(sock, msg, '🎯 Você já tá em foco em *' + p.foco.atual.txt + '* há ' + tempoTxt(Date.now() - p.foco.atual.inicio) + '. Conclui com $foco concluir.'); return; }
    const min = inteiro(args[1], 1, 480) || 25;
    const txt = args.slice(2).join(' ').trim().slice(0, 60) || 'foco total';
    p.foco.atual = { inicio: Date.now(), metaMin: min, txt };
    salvarF(f);
    await dizer(sock, msg, '🎯 *FOCO INICIADO!*\n' + SEP + '\n📌 ' + txt + ' • meta: ' + min + ' min\nCelular longe e bora! Conclui com $foco concluir.');
    return;
  }
  if (sub === 'concluir' || sub === 'terminei') {
    if (!p.foco.atual) { await dizer(sock, msg, '😅 Nenhuma sessão de foco aberta.\n' + ajuda); return; }
    const decorridos = Math.max(1, Math.round((Date.now() - p.foco.atual.inicio) / 60000));
    const txt = p.foco.atual.txt;
    const meta = p.foco.atual.metaMin;
    p.foco.historico.push({ ts: Date.now(), dia: hojeSP(), min: decorridos, txt });
    p.foco.atual = null;
    salvarF(f);
    await dizer(sock, msg, '🏆 *FOCO CONCLUÍDO!*\n' + SEP + '\n📌 ' + txt + '\n⏱️ ' + decorridos + ' min focado(s)' + (decorridos >= meta ? ' — meta batida! 🎉' : ' (meta era ' + meta + ' min)'));
    return;
  }
  if (sub === 'cancelar') {
    p.foco.atual = null; salvarF(f);
    await dizer(sock, msg, '🎯 Sessão de foco cancelada. Sem culpa, tenta de novo quando der.');
    return;
  }
  const semana = (p.foco.historico || []).filter(e => Date.now() - e.ts < 7 * 86400000);
  const total = semana.reduce((t, e) => t + e.min, 0);
  await dizer(sock, msg, ajuda + '\n\n📊 Últimos 7 dias: *' + total + ' min* em ' + semana.length + ' sessão(ões)' + (p.foco.atual ? '\n▶️ Em foco agora: ' + p.foco.atual.txt : ''));
});

// Apresentação pessoal + interesses (achar quem combina no grupo)
reg('apresentacao', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🪪 *APRESENTAÇÃO*\n' + SEP + '\n• $apresentacao salvar <sua bio curta>\n• $apresentacao interesses <interesse1, interesse2>\n• $apresentacao @pessoa (vê a dela)\n• $apresentacao (vê a sua)';
  const sub = semAcento(args[0]);
  const f = lerF();
  if (sub === 'salvar' || sub === 'bio') {
    const bio = args.slice(1).join(' ').trim().slice(0, 200);
    if (!bio) { await dizer(sock, msg, ajuda); return; }
    const p = pessoaF(f, id);
    if (!p.apresentacao) p.apresentacao = { bio: '', interesses: [] };
    p.apresentacao.bio = bio;
    p.apresentacao.nome = nomeDe(msg);
    if (msg.key.remoteJid.endsWith('@g.us')) p.ultimoGrupo = msg.key.remoteJid;
    salvarF(f);
    await dizer(sock, msg, '🪪 Apresentação salva!\n“' + bio + '”\nAdiciona interesses: $apresentacao interesses futebol, música, games');
    return;
  }
  if (sub === 'interesses') {
    const lista = args.slice(1).join(' ').split(',').map(s => s.trim().slice(0, 30)).filter(Boolean).slice(0, 10);
    if (!lista.length) { await dizer(sock, msg, ajuda); return; }
    const p = pessoaF(f, id);
    if (!p.apresentacao) p.apresentacao = { bio: '', interesses: [] };
    p.apresentacao.interesses = lista;
    p.apresentacao.nome = nomeDe(msg);
    if (msg.key.remoteJid.endsWith('@g.us')) p.ultimoGrupo = msg.key.remoteJid;
    salvarF(f);
    await dizer(sock, msg, '🪪 Interesses salvos: *' + lista.join(', ') + '*\nVê quem combina com você: $interesses');
    return;
  }
  const alvo = await alvoMarcado(sock, msg);
  const alvoId = alvo ? alvo.id : id;
  const p = f.pessoas[alvoId];
  if (!p || !p.apresentacao || (!p.apresentacao.bio && !(p.apresentacao.interesses || []).length)) {
    await dizer(sock, msg, alvo ? '🪪 Essa pessoa ainda não salvou apresentação.' : ajuda, alvo ? [alvo.mencao] : null);
    return;
  }
  const a = p.apresentacao;
  const quem = alvo ? alvo.texto : (a.nome || nomeDe(msg));
  await dizer(sock, msg, '🪪 *APRESENTAÇÃO*\n' + SEP + '\n👤 ' + quem + (a.bio ? '\n“' + a.bio + '”' : '') + ((a.interesses || []).length ? '\n🎯 Interesses: ' + a.interesses.join(', ') : ''), alvo ? [alvo.mencao] : null);
});
reg('interesses', async (sock, msg) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const chat = msg.key.remoteJid;
  const f = lerF();
  const eu = f.pessoas[id];
  const meus = eu && eu.apresentacao ? (eu.apresentacao.interesses || []) : [];
  if (!meus.length) { await dizer(sock, msg, '🎯 Salva seus interesses primeiro:\n$apresentacao interesses futebol, música, games'); return; }
  if (!chat.endsWith('@g.us')) { await dizer(sock, msg, '🎯 Seus interesses: *' + meus.join(', ') + '*\nUsa no grupo pra ver quem combina com você!'); return; }
  const meusNorm = meus.map(semAcento);
  const matches = [];
  for (const [outroId, p] of Object.entries(f.pessoas)) {
    if (outroId === id || !p.apresentacao || p.ultimoGrupo !== chat) continue;
    const comuns = (p.apresentacao.interesses || []).filter(i => meusNorm.includes(semAcento(i)));
    if (comuns.length) matches.push({ nome: p.apresentacao.nome || 'Alguém', comuns });
  }
  matches.sort((a, b) => b.comuns.length - a.comuns.length);
  if (!matches.length) { await dizer(sock, msg, '🎯 Seus interesses: *' + meus.join(', ') + '*\nNinguém do grupo salvou interesses em comum ainda. Chama a galera: $apresentacao interesses ...'); return; }
  const linhas = matches.slice(0, 10).map(m => '• *' + m.nome + '* — combina em: ' + m.comuns.join(', '));
  await dizer(sock, msg, '🎯 *QUEM COMBINA COM VOCÊ*\n' + SEP + '\nSeus interesses: ' + meus.join(', ') + '\n\n' + linhas.join('\n'));
});

// Emprestei (controle de item emprestado) e fiado (quem me deve)
reg('emprestei', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🤝 *EMPRESTEI*\n' + SEP + '\n• $emprestei <item> para <nome>\n• $emprestei lista\n• $emprestei devolveu <número>';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.emprestei)) p.emprestei = [];
  if (sub === 'devolveu' || sub === 'devolvido') {
    const n = inteiro(args[1], 1, p.emprestei.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    const [e] = p.emprestei.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '✅ *' + e.item + '* devolvido por ' + e.para + '. Tudo certo!');
    return;
  }
  if (sub === 'lista' || !args.length) {
    if (!p.emprestei.length) { await dizer(sock, msg, '🤝 Nada emprestado no momento.\n' + ajuda); return; }
    const linhas = p.emprestei.map((e, i) => (i + 1) + '. *' + e.item + '* → ' + e.para + ' (há ' + Math.floor((Date.now() - e.ts) / 86400000) + ' dia(s))');
    await dizer(sock, msg, '🤝 *EMPRESTADO*\n' + SEP + '\n' + linhas.join('\n') + '\n\nDevolveu? $emprestei devolveu <número>');
    return;
  }
  const texto = args.join(' ');
  const partes = texto.split(/\s+para\s+/i);
  if (partes.length < 2 || !partes[0].trim() || !partes[1].trim()) { await dizer(sock, msg, ajuda); return; }
  p.emprestei.push({ item: partes[0].trim().slice(0, 60), para: partes[1].trim().slice(0, 40), ts: Date.now() });
  salvarF(f);
  await dizer(sock, msg, '🤝 Anotado: *' + partes[0].trim() + '* emprestado para *' + partes[1].trim() + '*.\nQuando voltar: $emprestei devolveu ' + p.emprestei.length);
});
reg('fiado', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🧾 *FIADO* (controle pessoal, sem dinheiro de verdade no bot)\n' + SEP + '\n• $fiado <nome> <valor> [motivo]\n• $fiado lista\n• $fiado pagou <número>\nEx: $fiado Ana 50 lanche';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.fiado)) p.fiado = [];
  if (sub === 'pagou' || sub === 'pago') {
    const n = inteiro(args[1], 1, p.fiado.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    const [e] = p.fiado.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '✅ *' + e.nome + '* pagou R$ ' + e.valor.toFixed(2).replace('.', ',') + '. Conta quitada!');
    return;
  }
  if (sub === 'lista' || !args.length) {
    if (!p.fiado.length) { await dizer(sock, msg, '🧾 Ninguém te devendo. 🎉\n' + ajuda); return; }
    const total = p.fiado.reduce((t, e) => t + e.valor, 0);
    const linhas = p.fiado.map((e, i) => (i + 1) + '. *' + e.nome + '* — R$ ' + e.valor.toFixed(2).replace('.', ',') + (e.motivo ? ' (' + e.motivo + ')' : ''));
    await dizer(sock, msg, '🧾 *QUEM TE DEVE*\n' + SEP + '\n' + linhas.join('\n') + '\n\nTotal: *R$ ' + total.toFixed(2).replace('.', ',') + '*');
    return;
  }
  const nome = args[0].slice(0, 40);
  const valor = Number(String(args[1] || '').replace(',', '.'));
  if (!nome || !(valor > 0)) { await dizer(sock, msg, ajuda); return; }
  p.fiado.push({ nome, valor, motivo: args.slice(2).join(' ').slice(0, 60), ts: Date.now() });
  salvarF(f);
  await dizer(sock, msg, '🧾 Anotado: *' + nome + '* te deve *R$ ' + valor.toFixed(2).replace('.', ',') + '*.\nPagou? $fiado pagou ' + p.fiado.length);
});

// Promessa pública com prazo
reg('promessa', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🤞 *PROMESSA*\n' + SEP + '\n• $promessa <o que você promete> em <dias> dias\n• $promessa cumprir <número>\n• $promessa lista\nEx: $promessa treinar todo dia em 7 dias';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.promessas)) p.promessas = [];
  if (sub === 'cumprir' || sub === 'cumpri') {
    const n = inteiro(args[1], 1, p.promessas.length);
    if (!n || p.promessas[n - 1].cumprida) { await dizer(sock, msg, ajuda); return; }
    p.promessas[n - 1].cumprida = true;
    salvarF(f);
    await dizer(sock, msg, '🏆 *PROMESSA CUMPRIDA!*\n“' + p.promessas[n - 1].txt + '”\nPalavra dada é palavra honrada. 👏');
    return;
  }
  if (sub === 'lista' || !args.length) {
    if (!p.promessas.length) { await dizer(sock, msg, ajuda); return; }
    const linhas = p.promessas.map((e, i) => {
      const falta = Math.ceil((e.prazo - Date.now()) / 86400000);
      const status = e.cumprida ? '✅ cumprida' : falta < 0 ? '⏰ venceu há ' + (-falta) + ' dia(s)' : '⏳ faltam ' + falta + ' dia(s)';
      return (i + 1) + '. ' + e.txt + ' — ' + status;
    });
    await dizer(sock, msg, '🤞 *SUAS PROMESSAS*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  const texto = args.join(' ');
  const m = /^(.*?)\s+em\s+(\d+)\s+dias?$/i.exec(texto);
  if (!m || !m[1].trim()) { await dizer(sock, msg, ajuda); return; }
  const dias = inteiro(m[2], 1, 365);
  p.promessas.push({ txt: m[1].trim().slice(0, 120), prazo: Date.now() + dias * 86400000, cumprida: false });
  salvarF(f);
  await dizer(sock, msg, '🤞 *PROMESSA REGISTRADA!*\n' + SEP + '\n“' + m[1].trim() + '”\n⏳ Prazo: ' + dias + ' dia(s). A galera tá de olho! 👀');
});

// Lista de desejos com preço estimado
reg('listadesejos', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🛍️ *LISTA DE DESEJOS*\n' + SEP + '\n• $listadesejos add <preço> <item>\n• $listadesejos lista\n• $listadesejos comprei <número>';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.desejos)) p.desejos = [];
  if (sub === 'add' || sub === 'adicionar') {
    const preco = Number(String(args[1] || '').replace(',', '.'));
    const item = args.slice(2).join(' ').trim().slice(0, 80);
    if (!(preco >= 0) || !item) { await dizer(sock, msg, ajuda); return; }
    p.desejos.push({ item, preco });
    salvarF(f);
    await dizer(sock, msg, '🛍️ Adicionado: *' + item + '* (R$ ' + preco.toFixed(2).replace('.', ',') + ')');
    return;
  }
  if (sub === 'comprei') {
    const n = inteiro(args[1], 1, p.desejos.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    const [e] = p.desejos.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '🎉 Comprou *' + e.item + '*! Aproveita!');
    return;
  }
  if (!p.desejos.length) { await dizer(sock, msg, ajuda); return; }
  const total = p.desejos.reduce((t, e) => t + e.preco, 0);
  const linhas = p.desejos.map((e, i) => (i + 1) + '. ' + e.item + ' — R$ ' + e.preco.toFixed(2).replace('.', ','));
  await dizer(sock, msg, '🛍️ *SEUS DESEJOS*\n' + SEP + '\n' + linhas.join('\n') + '\n\nTotal pra juntar: *R$ ' + total.toFixed(2).replace('.', ',') + '*');
});

// Orçamento pessoal por categoria (mês atual)
reg('orcamentopessoal', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '💰 *ORÇAMENTO PESSOAL*\n' + SEP + '\n• $orcamentopessoal limite <categoria> <valor>\n• $orcamentopessoal gastar <categoria> <valor>\n• $orcamentopessoal resumo\nEx: $orcamentopessoal limite mercado 800';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  const mes = hojeSP().slice(0, 7);
  if (!p.orcamento || p.orcamento.mes !== mes) {
    const limites = p.orcamento ? p.orcamento.limites : {};
    p.orcamento = { mes, limites: limites || {}, gastos: {} };
  }
  const o = p.orcamento;
  if (sub === 'limite' || sub === 'gastar' || sub === 'gasto') {
    const categoria = semAcento(args[1]).slice(0, 30);
    const valor = Number(String(args[2] || '').replace(',', '.'));
    if (!categoria || !(valor > 0)) { await dizer(sock, msg, ajuda); return; }
    if (sub === 'limite') {
      o.limites[categoria] = valor;
      salvarF(f);
      await dizer(sock, msg, '💰 Limite de *' + categoria + '*: R$ ' + valor.toFixed(2).replace('.', ',') + '/mês');
    } else {
      o.gastos[categoria] = (o.gastos[categoria] || 0) + valor;
      salvarF(f);
      const limite = o.limites[categoria];
      const pct = limite ? Math.round(o.gastos[categoria] / limite * 100) : null;
      await dizer(sock, msg, '💸 Gasto registrado em *' + categoria + '*: R$ ' + valor.toFixed(2).replace('.', ',') + '\nTotal do mês: R$ ' + o.gastos[categoria].toFixed(2).replace('.', ',') + (limite ? '\n' + barra(pct) + ' ' + pct + '% do limite' + (pct >= 100 ? ' ⚠️ estourou!' : '') : ''));
    }
    return;
  }
  const cats = [...new Set([...Object.keys(o.limites), ...Object.keys(o.gastos)])];
  if (!cats.length) { await dizer(sock, msg, ajuda); return; }
  const linhas = cats.map(c => {
    const gasto = o.gastos[c] || 0;
    const limite = o.limites[c];
    const pct = limite ? Math.round(gasto / limite * 100) : null;
    return '• *' + c + '*: R$ ' + gasto.toFixed(2).replace('.', ',') + (limite ? ' / R$ ' + limite.toFixed(2).replace('.', ',') + ' (' + pct + '%)' : ' (sem limite)');
  });
  const total = Object.values(o.gastos).reduce((t, v) => t + v, 0);
  await dizer(sock, msg, '💰 *ORÇAMENTO DO MÊS*\n' + SEP + '\n' + linhas.join('\n') + '\n\nTotal gasto: *R$ ' + total.toFixed(2).replace('.', ',') + '*');
});

// Rotina da manhã (checklist que reseta todo dia)
reg('rotinamanha', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🌅 *ROTINA DA MANHÃ*\n' + SEP + '\n• $rotinamanha definir <item1, item2, item3>\n• $rotinamanha marcar <número>\n• $rotinamanha (vê o checklist de hoje)';
  const sub = semAcento(args[0]);
  const f = lerF(); const p = pessoaF(f, id);
  if (!p.rotina || typeof p.rotina !== 'object') p.rotina = { itens: [], feitosDia: '', feitos: [] };
  const hoje = hojeSP();
  if (p.rotina.feitosDia !== hoje) { p.rotina.feitosDia = hoje; p.rotina.feitos = []; }
  if (sub === 'definir' || sub === 'criar') {
    const itens = args.slice(1).join(' ').split(',').map(s => s.trim().slice(0, 50)).filter(Boolean).slice(0, 12);
    if (!itens.length) { await dizer(sock, msg, ajuda); return; }
    p.rotina.itens = itens;
    p.rotina.feitos = [];
    salvarF(f);
    await dizer(sock, msg, '🌅 Rotina definida com ' + itens.length + ' item(ns)!\nMarca cada um com $rotinamanha marcar <número>');
    return;
  }
  if (!p.rotina.itens.length) { await dizer(sock, msg, ajuda); return; }
  if (sub === 'marcar' || sub === 'ok') {
    const n = inteiro(args[1], 1, p.rotina.itens.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    if (!p.rotina.feitos.includes(n)) p.rotina.feitos.push(n);
    salvarF(f);
    const pct = Math.round(p.rotina.feitos.length / p.rotina.itens.length * 100);
    await dizer(sock, msg, '🌅 *' + p.rotina.itens[n - 1] + '* feito!\n' + barra(pct) + ' ' + p.rotina.feitos.length + '/' + p.rotina.itens.length + (pct >= 100 ? '\n🏆 Manhã completa, bora pro dia!' : ''));
    return;
  }
  const linhas = p.rotina.itens.map((item, i) => (i + 1) + '. ' + (p.rotina.feitos.includes(i + 1) ? '✅' : '⬜') + ' ' + item);
  await dizer(sock, msg, '🌅 *ROTINA DE HOJE*\n' + SEP + '\n' + linhas.join('\n'));
});

// Revisão da semana
reg('revisaosemana', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.revisoes)) p.revisoes = [];
  const nota = inteiro(args[0], 1, 10);
  if (!nota) {
    if (!p.revisoes.length) { await dizer(sock, msg, '🗓️ *REVISÃO DA SEMANA*\n' + SEP + '\nComo foi sua semana? $revisaosemana <nota 1-10> <o que rolou>\nEx: $revisaosemana 8 avancei no projeto e treinei 3x'); return; }
    const linhas = p.revisoes.slice(-5).reverse().map(e => '• ' + e.data + ' — nota *' + e.nota + '/10*' + (e.txt ? ': ' + e.txt : ''));
    const media = p.revisoes.reduce((t, e) => t + e.nota, 0) / p.revisoes.length;
    await dizer(sock, msg, '🗓️ *SUAS REVISÕES*\n' + SEP + '\n' + linhas.join('\n') + '\nMédia: *' + media.toFixed(1) + '/10*');
    return;
  }
  const txt = args.slice(1).join(' ').trim().slice(0, 200);
  p.revisoes.push({ data: dataBonita(Date.now()), nota, txt });
  salvarF(f);
  await dizer(sock, msg, '🗓️ Semana registrada com nota *' + nota + '/10*.' + (txt ? '\n“' + txt + '”' : '') + '\nSemana que vem tem mais! 💪');
});

// Cartas e textos personalizados (templates, sem IA)
reg('cartadeamor', async (sock, msg, args) => {
  const nome = argsSemMencao(args).join(' ').trim().slice(0, 40);
  const alvo = await alvoMarcado(sock, msg);
  if (!nome && !alvo) { await dizer(sock, msg, '💌 *CARTA DE AMOR*\n' + SEP + '\nGera uma carta personalizada:\n$cartadeamor <nome> ou $cartadeamor @pessoa'); return; }
  const quem = alvo ? alvo.texto : nome;
  const aberturas = ['Desde que você chegou, meus dias ganharam uma cor que eu nem sabia que faltava.', 'Tem gente que passa pela vida da gente e muda tudo sem fazer barulho. Você é essa pessoa.', 'Eu tentei achar palavras bonitas, mas a verdade é simples: você faz tudo valer a pena.'];
  const meios = ['Seu sorriso desarma qualquer dia ruim, e sua companhia transforma o comum em especial.', 'Com você, até o silêncio é confortável e qualquer plano vira o melhor plano.', 'Admiro seu jeito, sua força e essa luz que você espalha sem perceber.'];
  const fechos = ['Que a gente continue escrevendo essa história, um dia de cada vez. ❤️', 'Obrigado(a) por existir do jeitinho que você é. Te amo! 💖', 'Você é meu lugar favorito no mundo. 💘'];
  const i = Math.floor(semente(quem + hojeSP()) * 3);
  const carta = '💌 *CARTA PARA ' + quem.toUpperCase() + '*\n' + SEP + '\n' + aberturas[i] + '\n\n' + meios[(i + 1) % 3] + '\n\n' + fechos[(i + 2) % 3] + '\n\n— ' + nomeDe(msg);
  await dizer(sock, msg, carta, alvo ? [alvo.mencao] : null);
});
reg('pedidodesculpas', async (sock, msg, args) => {
  const texto = argsSemMencao(args).join(' ').trim();
  const alvo = await alvoMarcado(sock, msg);
  if (!texto && !alvo) { await dizer(sock, msg, '🙏 *PEDIDO DE DESCULPAS*\n' + SEP + '\n$pedidodesculpas <nome> <pelo quê>\nEx: $pedidodesculpas Ana ter esquecido seu aniversário'); return; }
  const partes = texto.split(/\s+/);
  const quem = alvo ? alvo.texto : partes[0];
  const motivo = alvo ? texto : partes.slice(1).join(' ');
  const carta = '🙏 *DESCULPA, ' + quem.toUpperCase() + '*\n' + SEP + '\n'
    + (motivo ? 'Quero te pedir desculpas por ' + motivo + '. ' : 'Quero te pedir desculpas de coração. ')
    + 'Sei que isso te magoou e não vou inventar justificativa: errei, reconheço e vou fazer diferente.\n\n'
    + 'Você é importante pra mim e não quero que isso fique entre a gente. Quando estiver pronto(a), quero conversar e consertar.\n\n— ' + nomeDe(msg);
  await dizer(sock, msg, carta, alvo ? [alvo.mencao] : null);
});
reg('cartaoaniversario', async (sock, msg, args) => {
  const texto = argsSemMencao(args).join(' ').trim();
  const alvo = await alvoMarcado(sock, msg);
  if (!texto && !alvo) { await dizer(sock, msg, '🎂 *CARTÃO DE ANIVERSÁRIO*\n' + SEP + '\n$cartaoaniversario <nome> [idade] ou $cartaoaniversario @pessoa'); return; }
  const partes = texto.split(/\s+/);
  const idade = inteiro(partes[partes.length - 1], 1, 130);
  const quem = alvo ? alvo.texto : (idade && partes.length > 1 ? partes.slice(0, -1).join(' ') : texto);
  const desejos = ['saúde, paz e um monte de motivo pra sorrir', 'conquistas, risadas e gente boa por perto', 'um ano leve, próspero e cheio de boas surpresas'];
  const i = Math.floor(semente(quem + hojeSP()) * desejos.length);
  const cartao = '🎂🎉 *FELIZ ANIVERSÁRIO, ' + quem.toUpperCase() + '!* 🎉🎂\n' + SEP + '\n'
    + (idade ? 'Hoje você completa *' + idade + ' anos* de pura história! 🥳\n' : '')
    + 'Que seu novo ano venha com ' + desejos[i] + '. Você merece tudo de bom hoje e sempre! 🎁✨\n\n— ' + nomeDe(msg);
  await dizer(sock, msg, cartao, alvo ? [alvo.mencao] : null);
});
reg('presenteaniversario', async (sock, msg, args) => {
  const alvo = await alvoMarcado(sock, msg);
  const nome = argsSemMencao(args).join(' ').trim().slice(0, 40);
  if (!alvo && !nome) { await dizer(sock, msg, '🎁 *IDEIA DE PRESENTE*\n' + SEP + '\n$presenteaniversario @pessoa (usa os interesses salvos dela)\nou $presenteaniversario <nome>'); return; }
  const f = lerF();
  const p = alvo ? f.pessoas[alvo.id] : null;
  const interesses = p && p.apresentacao ? (p.apresentacao.interesses || []) : [];
  const quem = alvo ? alvo.texto : nome;
  const ideiasPorTema = [
    [/futebol|esporte|treino|academia/i, 'camisa do time, garrafa térmica boa ou ingresso pra um jogo'],
    [/musica|música|show/i, 'fone de ouvido, ingresso de show ou vinil/playlist personalizada'],
    [/game|jogo|videogame/i, 'jogo que ela quer, gift card da plataforma ou controle novo'],
    [/livro|leitura/i, 'livro do gênero favorito com dedicatória escrita à mão'],
    [/filme|serie|série|cinema/i, 'ingresso de cinema + pipoca, ou maratona temática em casa'],
    [/comida|culinaria|culinária|cozinha/i, 'jantar no lugar favorito ou kit de temperos/utensílios'],
    [/viagem|praia|natureza/i, 'passeio surpresa, mochila boa ou álbum de fotos de viagens'],
  ];
  const linhas = [];
  for (const interesse of interesses) {
    const achou = ideiasPorTema.find(([re]) => re.test(interesse));
    linhas.push('• Gosta de *' + interesse + '* → ' + (achou ? achou[1] : 'algo ligado a ' + interesse + ' com um cartão escrito à mão'));
  }
  if (!linhas.length) linhas.push('• Sem interesses salvos: aposta no clássico bem feito — algo útil, um cartão sincero ($cartaoaniversario) e um rolê junto vale mais que presente caro.', '• Pergunta disfarçadamente o que ela tá precisando — presente certeiro é presente ouvido.');
  await dizer(sock, msg, '🎁 *IDEIAS DE PRESENTE PRA ' + quem.toUpperCase() + '*\n' + SEP + '\n' + linhas.join('\n'), alvo ? [alvo.mencao] : null);
});

// ---------- social de grupo ----------
async function soGrupo(sock, msg, cmd) {
  if (!msg.key.remoteJid.endsWith('@g.us')) {
    await dizer(sock, msg, '👥 O $' + cmd + ' é pra usar em grupo!');
    return false;
  }
  return true;
}
// Lista simples do grupo (playlist, sugestões...)
function listaGrupo(cfg) {
  return async (sock, msg, args) => {
    if (!(await soGrupo(sock, msg, cfg.cmd))) return;
    const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
    if (!Array.isArray(g[cfg.campo])) g[cfg.campo] = [];
    const lista = g[cfg.campo];
    const sub = semAcento(args[0]);
    if (cfg.remover && (sub === cfg.remover || sub === 'remover')) {
      const n = inteiro(args[1], 1, lista.length);
      if (!n) { await dizer(sock, msg, cfg.ajuda); return; }
      const [e] = lista.splice(n - 1, 1);
      salvarF(f);
      await dizer(sock, msg, cfg.emoji + ' Saiu da lista: *' + e.txt + '*');
      return;
    }
    if (sub === 'lista' || sub === 'ver' || !args.length) {
      if (!lista.length) { await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\nLista vazia por enquanto.\n' + cfg.ajuda); return; }
      const linhas = lista.slice(0, 20).map((e, i) => (i + 1) + '. ' + e.txt + (cfg.mostrarAutor && e.autor ? ' — por ' + e.autor : ''));
      await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '* (' + lista.length + ')\n' + SEP + '\n' + linhas.join('\n') + '\n\n' + cfg.ajuda);
      return;
    }
    const txt = (sub === 'add' || sub === 'adicionar' ? args.slice(1) : args).join(' ').trim().slice(0, 140);
    if (!txt) { await dizer(sock, msg, cfg.ajuda); return; }
    lista.push({ txt, autor: nomeDe(msg), ts: Date.now() });
    if (lista.length > 100) g[cfg.campo] = lista.slice(-100);
    salvarF(f);
    await dizer(sock, msg, cfg.emoji + ' Adicionado: *' + txt + '* (posição ' + lista.length + ')');
  };
}
reg('playlistgrupo', listaGrupo({ cmd: 'playlistgrupo', campo: 'playlist', emoji: '🎵', titulo: 'PLAYLIST DO GRUPO', mostrarAutor: true, remover: 'tocar', ajuda: 'Adiciona: $playlistgrupo <música - artista>\nTira da fila: $playlistgrupo tocar <número>' }));
reg('caixadesugestoes', listaGrupo({ cmd: 'caixadesugestoes', campo: 'sugestoes', emoji: '📬', titulo: 'CAIXA DE SUGESTÕES', mostrarAutor: false, ajuda: 'Manda a sua (sem nome na lista): $caixadesugestoes <sugestão pro grupo>' }));
reg('resumoreuniao', listaGrupo({ cmd: 'resumoreuniao', campo: 'atas', emoji: '📝', titulo: 'ATAS E DECISÕES', mostrarAutor: true, ajuda: 'Registra: $resumoreuniao <decisão ou resumo da reunião>' }));

// Reconhecer conquista de alguém (mural do grupo)
reg('reconhecer', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'reconhecer'))) return;
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!Array.isArray(g.mural)) g.mural = [];
  if (semAcento(args[0]) === 'lista' || semAcento(args[0]) === 'mural') {
    if (!g.mural.length) { await dizer(sock, msg, '🏅 Mural vazio ainda. Reconhece alguém: $reconhecer @pessoa <conquista>'); return; }
    const linhas = g.mural.slice(-10).reverse().map(e => '🏅 *' + e.quem + '* — ' + e.motivo + ' (por ' + e.por + ')');
    await dizer(sock, msg, '🏅 *MURAL DE CONQUISTAS*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  const alvo = await alvoMarcado(sock, msg);
  const motivo = argsSemMencao(args).join(' ').trim().slice(0, 140);
  if (!alvo || !motivo) { await dizer(sock, msg, '🏅 *RECONHECER*\n' + SEP + '\n$reconhecer @pessoa <conquista dela>\nEx: $reconhecer @Ana passou no exame!\nVê o mural: $reconhecer lista'); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Reconhecer a si mesmo não vale — pede pra alguém te reconhecer!'); return; }
  const conta = r.resolverConta(msg, sock);
  if (conta.u) {
    const falta = cdFalta(conta.u, 'reconhecer', 30 * 60000);
    if (falta > 0) { await dizer(sock, msg, '🏅 Calma! Próximo reconhecimento em *' + tempoTxt(falta) + '* (anti-spam).'); return; }
    cdMarca(conta.u, 'reconhecer');
    r.save(conta.id, conta.u);
  }
  g.mural.push({ quem: (alvo.u && alvo.u.nome) || 'Alguém', motivo, por: nomeDe(msg), ts: Date.now() });
  if (g.mural.length > 100) g.mural = g.mural.slice(-100);
  salvarF(f);
  await dizer(sock, msg, '🏅 *RECONHECIMENTO!*\n' + SEP + '\n' + alvo.texto + ' — ' + motivo + '\nParabéns! 🎉 (foi pro mural: $reconhecer lista)', [alvo.mencao]);
});

// Filme pra ver (com voto) e backlog de jogos pessoal
reg('filmeparaver', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'filmeparaver'))) return;
  const ajuda = '🍿 *FILME PRA VER*\n' + SEP + '\n• $filmeparaver <nome do filme>\n• $filmeparaver votar <número>\n• $filmeparaver assistido <número>\n• $filmeparaver lista';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!Array.isArray(g.filmes)) g.filmes = [];
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'votar') {
    const n = inteiro(args[1], 1, g.filmes.length);
    if (!n || !id) { await dizer(sock, msg, ajuda); return; }
    const filme = g.filmes[n - 1];
    if (!Array.isArray(filme.votos)) filme.votos = [];
    if (filme.votos.includes(id)) { await dizer(sock, msg, '🍿 Você já votou em *' + filme.txt + '* (' + filme.votos.length + ' voto(s)).'); return; }
    filme.votos.push(id);
    salvarF(f);
    await dizer(sock, msg, '🍿 Voto registrado em *' + filme.txt + '* — agora com ' + filme.votos.length + ' voto(s)!');
    return;
  }
  if (sub === 'assistido' || sub === 'visto') {
    const n = inteiro(args[1], 1, g.filmes.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    const [e] = g.filmes.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '🎬 *' + e.txt + '* assistido e fora da lista. Bom filme foi esse!');
    return;
  }
  if (sub === 'lista' || !args.length) {
    if (!g.filmes.length) { await dizer(sock, msg, ajuda); return; }
    const ordenados = g.filmes.map((e, i) => ({ e, i })).sort((a, b) => (b.e.votos || []).length - (a.e.votos || []).length);
    const linhas = ordenados.map(({ e, i }) => (i + 1) + '. 🍿 ' + e.txt + ' — ' + (e.votos || []).length + ' voto(s)');
    await dizer(sock, msg, '🍿 *FILMES PRA VER* (mais votados primeiro)\n' + SEP + '\n' + linhas.join('\n') + '\n\nVota: $filmeparaver votar <número>');
    return;
  }
  const txt = args.join(' ').trim().slice(0, 100);
  g.filmes.push({ txt, votos: id ? [id] : [], por: nomeDe(msg) });
  salvarF(f);
  await dizer(sock, msg, '🍿 *' + txt + '* entrou na lista já com seu voto! (número ' + g.filmes.length + ')');
});
reg('backlogjogos', async (sock, msg, args) => {
  const id = meuId(msg, sock);
  if (!id) return semIdentidade(sock, msg);
  const ajuda = '🎮 *BACKLOG DE JOGOS*\n' + SEP + '\n• $backlogjogos add <jogo>\n• $backlogjogos jogando <número>\n• $backlogjogos zerei <número>\n• $backlogjogos lista';
  const f = lerF(); const p = pessoaF(f, id);
  if (!Array.isArray(p.backlog)) p.backlog = [];
  const sub = semAcento(args[0]);
  if (sub === 'add' || sub === 'adicionar') {
    const txt = args.slice(1).join(' ').trim().slice(0, 80);
    if (!txt) { await dizer(sock, msg, ajuda); return; }
    p.backlog.push({ txt, status: 'na fila' });
    salvarF(f);
    await dizer(sock, msg, '🎮 *' + txt + '* entrou no backlog (' + p.backlog.filter(j => j.status !== 'zerado').length + ' pendente(s)).');
    return;
  }
  if (sub === 'jogando' || sub === 'zerei') {
    const n = inteiro(args[1], 1, p.backlog.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    p.backlog[n - 1].status = sub === 'zerei' ? 'zerado' : 'jogando';
    salvarF(f);
    await dizer(sock, msg, sub === 'zerei' ? '🏆 Zerou *' + p.backlog[n - 1].txt + '*! GG!' : '▶️ Jogando agora: *' + p.backlog[n - 1].txt + '*');
    return;
  }
  if (!p.backlog.length) { await dizer(sock, msg, ajuda); return; }
  const icones = { 'na fila': '⬜', jogando: '▶️', zerado: '🏆' };
  const linhas = p.backlog.map((j, i) => (i + 1) + '. ' + icones[j.status] + ' ' + j.txt + ' (' + j.status + ')');
  await dizer(sock, msg, '🎮 *SEU BACKLOG*\n' + SEP + '\n' + linhas.join('\n'));
});

// Evento do grupo com confirmação de presença
reg('eventogrupo', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'eventogrupo'))) return;
  const ajuda = '🎉 *EVENTO DO GRUPO*\n' + SEP + '\n• $eventogrupo criar <dd/mm> <nome do evento>\n• $eventogrupo confirmar <número>\n• $eventogrupo lista';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!Array.isArray(g.eventos)) g.eventos = [];
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'criar' || sub === 'novo') {
    const m = /^(\d{1,2})\/(\d{1,2})$/.exec(args[1] || '');
    const nome = args.slice(2).join(' ').trim().slice(0, 80);
    if (!m || !nome) { await dizer(sock, msg, ajuda); return; }
    g.eventos.push({ data: m[1].padStart(2, '0') + '/' + m[2].padStart(2, '0'), nome, criador: nomeDe(msg), confirmados: id ? [{ id, nome: nomeDe(msg) }] : [] });
    salvarF(f);
    await dizer(sock, msg, '🎉 *EVENTO CRIADO!*\n' + SEP + '\n📅 ' + g.eventos[g.eventos.length - 1].data + ' — ' + nome + '\nConfirma presença: $eventogrupo confirmar ' + g.eventos.length);
    return;
  }
  if (sub === 'confirmar' || sub === 'vou') {
    const n = inteiro(args[1], 1, g.eventos.length);
    if (!n || !id) { await dizer(sock, msg, ajuda); return; }
    const ev = g.eventos[n - 1];
    if (ev.confirmados.some(c => c.id === id)) { await dizer(sock, msg, '🎉 Você já confirmou no *' + ev.nome + '* (' + ev.confirmados.length + ' confirmado(s)).'); return; }
    ev.confirmados.push({ id, nome: nomeDe(msg) });
    salvarF(f);
    await dizer(sock, msg, '✅ Presença confirmada no *' + ev.nome + '* (' + ev.data + ')!\nConfirmados: ' + ev.confirmados.map(c => c.nome).join(', '));
    return;
  }
  if (!g.eventos.length) { await dizer(sock, msg, ajuda); return; }
  const linhas = g.eventos.map((e, i) => (i + 1) + '. 📅 ' + e.data + ' — *' + e.nome + '* (' + e.confirmados.length + ' confirmado(s))');
  await dizer(sock, msg, '🎉 *EVENTOS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n') + '\n\nConfirma: $eventogrupo confirmar <número>');
});

// Murais do grupo com dois tipos de anúncio
function muralDoisTipos(cfg) {
  return async (sock, msg, args) => {
    if (!(await soGrupo(sock, msg, cfg.cmd))) return;
    const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
    if (!Array.isArray(g[cfg.campo])) g[cfg.campo] = [];
    const lista = g[cfg.campo];
    const sub = semAcento(args[0]);
    if (sub === 'resolvido' || sub === 'remover') {
      const n = inteiro(args[1], 1, lista.length);
      if (!n) { await dizer(sock, msg, cfg.ajuda); return; }
      const [e] = lista.splice(n - 1, 1);
      salvarF(f);
      await dizer(sock, msg, cfg.emoji + ' Resolvido e fora do mural: *' + e.txt + '*');
      return;
    }
    if (sub === 'lista' || !args.length) {
      if (!lista.length) { await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\nMural vazio.\n' + cfg.ajuda); return; }
      const linhas = lista.slice(-15).map((e, i) => (lista.length - Math.min(15, lista.length) + i + 1) + '. ' + e.icone + ' ' + e.txt + ' — ' + e.autor);
      await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\n' + linhas.join('\n') + '\n\n' + cfg.ajuda);
      return;
    }
    const tipo = cfg.tipos[sub];
    if (!tipo) { await dizer(sock, msg, cfg.ajuda); return; }
    const txt = args.slice(1).join(' ').trim().slice(0, 140);
    if (!txt) { await dizer(sock, msg, cfg.ajuda); return; }
    lista.push({ txt, icone: tipo, autor: nomeDe(msg), ts: Date.now() });
    if (lista.length > 60) g[cfg.campo] = lista.slice(-60);
    salvarF(f);
    await dizer(sock, msg, cfg.emoji + ' No mural: ' + tipo + ' *' + txt + '*\nVê tudo: $' + cfg.cmd + ' lista');
  };
}
reg('carona', muralDoisTipos({ cmd: 'carona', campo: 'caronas', emoji: '🚗', titulo: 'CARONAS DO GRUPO', tipos: { oferecer: '🟢 ofereço:', ofereco: '🟢 ofereço:', pedir: '🟡 preciso:', preciso: '🟡 preciso:' }, ajuda: '• $carona oferecer <destino e horário>\n• $carona pedir <destino e horário>\n• $carona resolvido <número>' }));
reg('achadoseperdidos', muralDoisTipos({ cmd: 'achadoseperdidos', campo: 'achados', emoji: '🔍', titulo: 'ACHADOS E PERDIDOS', tipos: { achei: '🟢 achei:', perdi: '🔴 perdi:' }, ajuda: '• $achadoseperdidos achei <o quê e onde>\n• $achadoseperdidos perdi <o quê e onde>\n• $achadoseperdidos resolvido <número>' }));
reg('trocafavores', muralDoisTipos({ cmd: 'trocafavores', campo: 'favores', emoji: '🤝', titulo: 'TROCA DE FAVORES', tipos: { ofereco: '🟢 ofereço:', oferecer: '🟢 ofereço:', preciso: '🟡 preciso:', pedir: '🟡 preciso:' }, ajuda: '• $trocafavores ofereco <o que você sabe fazer>\n• $trocafavores preciso <ajuda que procura>\n• $trocafavores resolvido <número>' }));
reg('mentoria', muralDoisTipos({ cmd: 'mentoria', campo: 'mentorias', emoji: '🧭', titulo: 'MENTORIA DO GRUPO', tipos: { oferecer: '🟢 mentoro em:', ofereco: '🟢 mentoro em:', buscar: '🟡 quero aprender:', procuro: '🟡 quero aprender:' }, ajuda: '• $mentoria oferecer <tema que você domina>\n• $mentoria buscar <tema que quer aprender>\n• $mentoria resolvido <número>' }));

// Clube do livro do grupo
reg('clubedolivro', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'clubedolivro'))) return;
  const ajuda = '📖 *CLUBE DO LIVRO*\n' + SEP + '\n• $clubedolivro definir <livro do mês>\n• $clubedolivro capitulo <número que você tá>\n• $clubedolivro (vê o progresso da galera)';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!g.clube || typeof g.clube !== 'object') g.clube = { livro: '', progressos: {} };
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'definir' || sub === 'livro') {
    const livro = args.slice(1).join(' ').trim().slice(0, 100);
    if (!livro) { await dizer(sock, msg, ajuda); return; }
    g.clube = { livro, progressos: {} };
    salvarF(f);
    await dizer(sock, msg, '📖 *LIVRO DO CLUBE DEFINIDO!*\n' + SEP + '\n📚 ' + livro + '\nMarca seu capítulo: $clubedolivro capitulo <número>');
    return;
  }
  if (!g.clube.livro) { await dizer(sock, msg, ajuda); return; }
  if (sub === 'capitulo' || sub === 'cap') {
    const cap = inteiro(args[1], 0, 10000);
    if (cap == null || !id) { await dizer(sock, msg, ajuda); return; }
    g.clube.progressos[id] = { nome: nomeDe(msg), cap };
    salvarF(f);
    await dizer(sock, msg, '📖 Você tá no capítulo *' + cap + '* de *' + g.clube.livro + '*. Boa leitura!');
    return;
  }
  const lista = Object.values(g.clube.progressos).sort((a, b) => b.cap - a.cap);
  const linhas = lista.length ? lista.map(p => '• *' + p.nome + '* — capítulo ' + p.cap).join('\n') : 'Ninguém marcou capítulo ainda.';
  await dizer(sock, msg, '📖 *CLUBE DO LIVRO*\n' + SEP + '\n📚 ' + g.clube.livro + '\n\n' + linhas);
});

// Bolão de palpites do grupo (sem dinheiro, só pontos)
reg('bolaoamigos', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'bolaoamigos'))) return;
  const ajuda = '🏆 *BOLÃO DOS AMIGOS* (só pontos, sem dinheiro)\n' + SEP + '\n• $bolaoamigos criar <pergunta> | <opção1> | <opção2>\n• $bolaoamigos votar <número da opção>\n• $bolaoamigos encerrar <número da opção certa> (quem criou)\n• $bolaoamigos ranking';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!g.pontosBolao || typeof g.pontosBolao !== 'object') g.pontosBolao = {};
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'criar' || sub === 'novo') {
    if (g.bolao && g.bolao.aberto) { await dizer(sock, msg, '🏆 Já tem bolão aberto: *' + g.bolao.pergunta + '*\nEncerra ele antes de criar outro.'); return; }
    const partes = args.slice(1).join(' ').split('|').map(s => s.trim()).filter(Boolean);
    if (partes.length < 3) { await dizer(sock, msg, ajuda); return; }
    g.bolao = { pergunta: partes[0].slice(0, 140), opcoes: partes.slice(1, 7).map(o => o.slice(0, 60)), palpites: {}, criadorId: id, aberto: true };
    salvarF(f);
    const linhas = g.bolao.opcoes.map((o, i) => (i + 1) + '. ' + o);
    await dizer(sock, msg, '🏆 *BOLÃO ABERTO!*\n' + SEP + '\n❓ ' + g.bolao.pergunta + '\n' + linhas.join('\n') + '\n\nPalpita: $bolaoamigos votar <número>');
    return;
  }
  if (sub === 'ranking') {
    const lista = Object.values(g.pontosBolao).sort((a, b) => b.pontos - a.pontos);
    if (!lista.length) { await dizer(sock, msg, '🏆 Ninguém pontuou no bolão ainda.\n' + ajuda); return; }
    const linhas = lista.slice(0, 10).map((p, i) => (i + 1) + '. *' + p.nome + '* — ' + p.pontos + ' ponto(s)');
    await dizer(sock, msg, '🏆 *RANKING DO BOLÃO*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  if (!g.bolao || !g.bolao.aberto) { await dizer(sock, msg, '🏆 Nenhum bolão aberto agora.\n' + ajuda); return; }
  if (sub === 'votar' || sub === 'palpite') {
    const n = inteiro(args[1], 1, g.bolao.opcoes.length);
    if (!n || !id) { await dizer(sock, msg, ajuda); return; }
    g.bolao.palpites[id] = { nome: nomeDe(msg), opcao: n };
    salvarF(f);
    await dizer(sock, msg, '🏆 Palpite registrado: *' + g.bolao.opcoes[n - 1] + '*\nTotal de palpites: ' + Object.keys(g.bolao.palpites).length);
    return;
  }
  if (sub === 'encerrar' || sub === 'resultado') {
    if (g.bolao.criadorId !== id) { await dizer(sock, msg, '😅 Só quem criou o bolão pode encerrar.'); return; }
    const certa = inteiro(args[1], 1, g.bolao.opcoes.length);
    if (!certa) { await dizer(sock, msg, ajuda); return; }
    const acertaram = Object.entries(g.bolao.palpites).filter(([, p]) => p.opcao === certa);
    for (const [pid, p] of acertaram) {
      if (!g.pontosBolao[pid]) g.pontosBolao[pid] = { nome: p.nome, pontos: 0 };
      g.pontosBolao[pid].nome = p.nome;
      g.pontosBolao[pid].pontos += 10;
    }
    const pergunta = g.bolao.pergunta;
    const resposta = g.bolao.opcoes[certa - 1];
    g.bolao = null;
    salvarF(f);
    await dizer(sock, msg, '🏆 *BOLÃO ENCERRADO!*\n' + SEP + '\n❓ ' + pergunta + '\n✅ Resposta: *' + resposta + '*\n' + (acertaram.length ? '🎉 Acertaram (+10 pontos): ' + acertaram.map(([, p]) => p.nome).join(', ') : '😅 Ninguém acertou dessa vez.') + '\nRanking: $bolaoamigos ranking');
    return;
  }
  const linhas = g.bolao.opcoes.map((o, i) => (i + 1) + '. ' + o + ' (' + Object.values(g.bolao.palpites).filter(p => p.opcao === i + 1).length + ' palpite(s))');
  await dizer(sock, msg, '🏆 *BOLÃO ABERTO*\n' + SEP + '\n❓ ' + g.bolao.pergunta + '\n' + linhas.join('\n') + '\n\nPalpita: $bolaoamigos votar <número>');
});

// Desafio da semana do grupo (check-in diário, ranking)
reg('desafio7dias', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'desafio7dias'))) return;
  const ajuda = '🔥 *DESAFIO DA SEMANA*\n' + SEP + '\n• $desafio7dias criar <nome do desafio>\n• $desafio7dias entrar\n• $desafio7dias marcar (fez hoje!)\n• $desafio7dias ranking';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'criar' || sub === 'novo') {
    const nome = args.slice(1).join(' ').trim().slice(0, 80);
    if (!nome) { await dizer(sock, msg, ajuda); return; }
    g.desafio = { nome, inicio: Date.now(), participantes: {} };
    if (id) g.desafio.participantes[id] = { nome: nomeDe(msg), dias: [] };
    salvarF(f);
    await dizer(sock, msg, '🔥 *DESAFIO DA SEMANA CRIADO!*\n' + SEP + '\n📌 ' + nome + '\nVale por 7 dias. Entra: $desafio7dias entrar • Marca o dia: $desafio7dias marcar');
    return;
  }
  if (!g.desafio) { await dizer(sock, msg, ajuda); return; }
  const d = g.desafio;
  const diasPassados = Math.floor((Date.now() - d.inicio) / 86400000);
  if (sub === 'entrar') {
    if (!id) return semIdentidade(sock, msg);
    if (d.participantes[id]) { await dizer(sock, msg, '🔥 Você já tá no desafio *' + d.nome + '*!'); return; }
    d.participantes[id] = { nome: nomeDe(msg), dias: [] };
    salvarF(f);
    await dizer(sock, msg, '🔥 Você entrou no desafio *' + d.nome + '*! Marca hoje: $desafio7dias marcar');
    return;
  }
  if (sub === 'marcar' || sub === 'feito') {
    if (!id || !d.participantes[id]) { await dizer(sock, msg, '😅 Entra no desafio primeiro: $desafio7dias entrar'); return; }
    if (diasPassados >= 7) { await dizer(sock, msg, '🏁 O desafio *' + d.nome + '* já acabou! Vê o ranking: $desafio7dias ranking'); return; }
    const hoje = hojeSP();
    if (d.participantes[id].dias.includes(hoje)) { await dizer(sock, msg, '✅ Já marcado hoje! Total: ' + d.participantes[id].dias.length + ' dia(s).'); return; }
    d.participantes[id].dias.push(hoje);
    salvarF(f);
    await dizer(sock, msg, '🔥 Dia marcado no *' + d.nome + '*! Total: *' + d.participantes[id].dias.length + '/7*');
    return;
  }
  const lista = Object.values(d.participantes).sort((a, b) => b.dias.length - a.dias.length);
  const linhas = lista.length ? lista.map((p, i) => (i + 1) + '. *' + p.nome + '* — ' + p.dias.length + '/7 dia(s)').join('\n') : 'Ninguém entrou ainda.';
  await dizer(sock, msg, '🔥 *DESAFIO: ' + d.nome.toUpperCase() + '*\n' + SEP + '\n' + (diasPassados >= 7 ? '🏁 Encerrado!\n' : '⏳ Dia ' + (diasPassados + 1) + ' de 7\n') + linhas);
});

// Escala de turnos/folga do grupo
reg('escalagrupo', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'escalagrupo'))) return;
  const ajuda = '🗓️ *ESCALA DO GRUPO*\n' + SEP + '\n• $escalagrupo add <nome> <dia> <turno>\n• $escalagrupo lista\n• $escalagrupo remover <número>\nEx: $escalagrupo add Ana segunda manhã';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  if (!Array.isArray(g.escala)) g.escala = [];
  const sub = semAcento(args[0]);
  if (sub === 'add' || sub === 'adicionar') {
    if (args.length < 4) { await dizer(sock, msg, ajuda); return; }
    const nome = args[1].slice(0, 40);
    const dia = semAcento(args[2]).slice(0, 20);
    const turno = args.slice(3).join(' ').slice(0, 30);
    g.escala.push({ nome, dia, turno });
    salvarF(f);
    await dizer(sock, msg, '🗓️ Escala: *' + nome + '* — ' + dia + ' (' + turno + ')');
    return;
  }
  if (sub === 'remover') {
    const n = inteiro(args[1], 1, g.escala.length);
    if (!n) { await dizer(sock, msg, ajuda); return; }
    const [e] = g.escala.splice(n - 1, 1);
    salvarF(f);
    await dizer(sock, msg, '🗑️ Saiu da escala: *' + e.nome + '* (' + e.dia + ')');
    return;
  }
  if (!g.escala.length) { await dizer(sock, msg, ajuda); return; }
  const ordem = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
  const ordenada = g.escala.map((e, i) => ({ e, i })).sort((a, b) => (ordem.indexOf(a.e.dia) === -1 ? 99 : ordem.indexOf(a.e.dia)) - (ordem.indexOf(b.e.dia) === -1 ? 99 : ordem.indexOf(b.e.dia)));
  const linhas = ordenada.map(({ e, i }) => (i + 1) + '. *' + e.dia + '* — ' + e.nome + ' (' + e.turno + ')');
  await dizer(sock, msg, '🗓️ *ESCALA DO GRUPO*\n' + SEP + '\n' + linhas.join('\n'));
});

// Montar times (sorteio equilibrado por nomes ou menções)
reg('montartimes', async (sock, msg, args) => {
  const qtdTimes = inteiro(args[0], 2, 8);
  let nomes = [];
  const ctx = contextInfoDe(msg);
  const mencionados = Array.isArray(ctx.mentionedJid) ? ctx.mentionedJid : [];
  if (mencionados.length >= 2) {
    for (const jid of mencionados) {
      const ids = await prem.idsDaPessoa(sock, msg.key.remoteJid, jid);
      const conta = r.contaDeIds(ids);
      const mencao = await resolverJidPessoa(sock, msg, jid);
      nomes.push({ txt: '@' + digitosDe(mencao), mencao });
      if (conta.u && conta.u.nome) nomes[nomes.length - 1].txt = conta.u.nome;
    }
  } else {
    nomes = args.slice(qtdTimes ? 1 : 0).join(' ').split(',').map(s => s.trim()).filter(Boolean).map(txt => ({ txt }));
  }
  if (nomes.length < 2) {
    await dizer(sock, msg, '⚽ *MONTAR TIMES*\n' + SEP + '\n$montartimes <nº de times> <nome1, nome2, nome3...>\nou marca a galera: $montartimes 2 @Ana @Beto @Caio @Duda');
    return;
  }
  const times = qtdTimes || 2;
  const embaralhados = nomes.slice().sort(() => Math.random() - 0.5);
  const grupos = Array.from({ length: times }, () => []);
  embaralhados.forEach((n, i) => grupos[i % times].push(n));
  const mentions = nomes.map(n => n.mencao).filter(Boolean);
  const linhas = grupos.map((grupo, i) => '🏳️ *Time ' + (i + 1) + '* (' + grupo.length + '): ' + grupo.map(n => n.txt).join(', '));
  await dizer(sock, msg, '⚽ *TIMES SORTEADOS!*\n' + SEP + '\n' + linhas.join('\n') + '\n\nBom jogo! 🏆', mentions);
});

// Chaveamento mata-mata do grupo
reg('chaveamento', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'chaveamento'))) return;
  const ajuda = '🏆 *CHAVEAMENTO*\n' + SEP + '\n• $chaveamento criar <nome1, nome2, nome3, nome4>\n• $chaveamento vencedor <nº da partida> <nome>\n• $chaveamento (vê as partidas)';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  const sub = semAcento(args[0]);
  if (sub === 'criar' || sub === 'novo') {
    const nomes = args.slice(1).join(' ').split(',').map(s => s.trim().slice(0, 30)).filter(Boolean);
    if (nomes.length < 2) { await dizer(sock, msg, ajuda); return; }
    const embaralhados = nomes.sort(() => Math.random() - 0.5);
    const partidas = [];
    for (let i = 0; i < embaralhados.length; i += 2) {
      if (embaralhados[i + 1]) partidas.push({ a: embaralhados[i], b: embaralhados[i + 1], vencedor: null });
      else partidas.push({ a: embaralhados[i], b: null, vencedor: embaralhados[i] });
    }
    g.chaveamento = { rodada: 1, partidas };
    salvarF(f);
    const linhas = partidas.map((p, i) => (i + 1) + '. ' + p.a + ' x ' + (p.b || '(folga, já avançou)'));
    await dizer(sock, msg, '🏆 *CHAVEAMENTO CRIADO!* (rodada 1)\n' + SEP + '\n' + linhas.join('\n') + '\n\nRegistra: $chaveamento vencedor <partida> <nome>');
    return;
  }
  if (!g.chaveamento) { await dizer(sock, msg, ajuda); return; }
  const ch = g.chaveamento;
  if (sub === 'vencedor' || sub === 'ganhou') {
    const n = inteiro(args[1], 1, ch.partidas.length);
    const nome = args.slice(2).join(' ').trim();
    if (!n || !nome) { await dizer(sock, msg, ajuda); return; }
    const partida = ch.partidas[n - 1];
    const vencedor = [partida.a, partida.b].find(x => x && semAcento(x) === semAcento(nome));
    if (!vencedor) { await dizer(sock, msg, '😅 *' + nome + '* não tá nessa partida (' + partida.a + ' x ' + (partida.b || '-') + ').'); return; }
    partida.vencedor = vencedor;
    if (ch.partidas.every(p => p.vencedor)) {
      const classificados = ch.partidas.map(p => p.vencedor);
      if (classificados.length === 1) {
        g.chaveamento = null;
        salvarF(f);
        await dizer(sock, msg, '🏆👑 *CAMPEÃO: ' + classificados[0] + '!* 🎉\nParabéns pela conquista!');
        return;
      }
      const novas = [];
      for (let i = 0; i < classificados.length; i += 2) {
        if (classificados[i + 1]) novas.push({ a: classificados[i], b: classificados[i + 1], vencedor: null });
        else novas.push({ a: classificados[i], b: null, vencedor: classificados[i] });
      }
      ch.rodada += 1;
      ch.partidas = novas;
      salvarF(f);
      const linhas = novas.map((p, i) => (i + 1) + '. ' + p.a + ' x ' + (p.b || '(folga, já avançou)'));
      await dizer(sock, msg, '🏆 *RODADA ' + ch.rodada + '*\n' + SEP + '\n' + linhas.join('\n'));
      return;
    }
    salvarF(f);
    await dizer(sock, msg, '✅ *' + vencedor + '* venceu e avançou!');
    return;
  }
  const linhas = ch.partidas.map((p, i) => (i + 1) + '. ' + p.a + ' x ' + (p.b || '(folga)') + (p.vencedor ? ' → 🏆 ' + p.vencedor : ''));
  await dizer(sock, msg, '🏆 *CHAVEAMENTO — RODADA ' + ch.rodada + '*\n' + SEP + '\n' + linhas.join('\n'));
});

// Amigo oculto (sorteio secreto por PV)
reg('amigooculto', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'amigooculto'))) return;
  const ajuda = '🎁 *AMIGO OCULTO*\n' + SEP + '\n• $amigooculto iniciar\n• $amigooculto entrar\n• $amigooculto lista\n• $amigooculto sortear (quem iniciou; resultado vai no PV de cada um)';
  const f = lerF(); const g = grupoF(f, msg.key.remoteJid);
  const sub = semAcento(args[0]);
  const id = meuId(msg, sock);
  if (sub === 'iniciar' || sub === 'criar') {
    if (g.amigoOculto && !g.amigoOculto.sorteado) { await dizer(sock, msg, '🎁 Já tem amigo oculto rolando! Entra com $amigooculto entrar'); return; }
    g.amigoOculto = { criadorId: id, participantes: id ? [{ id, nome: nomeDe(msg) }] : [], sorteado: false };
    salvarF(f);
    await dizer(sock, msg, '🎁 *AMIGO OCULTO INICIADO!*\n' + SEP + '\nEntra com $amigooculto entrar\nQuando todo mundo entrar, quem iniciou usa $amigooculto sortear (segredo vai no PV 🤫)');
    return;
  }
  if (!g.amigoOculto) { await dizer(sock, msg, ajuda); return; }
  const ao = g.amigoOculto;
  if (sub === 'entrar') {
    if (!id) return semIdentidade(sock, msg);
    if (ao.sorteado) { await dizer(sock, msg, '🎁 O sorteio já foi feito! Fica pro próximo.'); return; }
    if (ao.participantes.some(p => p.id === id)) { await dizer(sock, msg, '🎁 Você já tá dentro! (' + ao.participantes.length + ' participante(s))'); return; }
    ao.participantes.push({ id, nome: nomeDe(msg) });
    salvarF(f);
    await dizer(sock, msg, '🎁 Você entrou no amigo oculto! Participantes: *' + ao.participantes.length + '*');
    return;
  }
  if (sub === 'sortear') {
    if (ao.criadorId !== id) { await dizer(sock, msg, '😅 Só quem iniciou pode sortear.'); return; }
    if (ao.participantes.length < 3) { await dizer(sock, msg, '🎁 Precisa de pelo menos 3 participantes (tem ' + ao.participantes.length + ').'); return; }
    // Derangement: ninguém tira a si mesmo
    let sorteio = null;
    for (let tentativa = 0; tentativa < 100 && !sorteio; tentativa++) {
      const embaralhado = ao.participantes.slice().sort(() => Math.random() - 0.5);
      if (embaralhado.every((p, i) => p.id !== ao.participantes[i].id)) sorteio = embaralhado;
    }
    if (!sorteio) { await dizer(sock, msg, '😅 Não consegui sortear sem alguém tirar a si mesmo. Tenta de novo!'); return; }
    let enviados = 0;
    for (let i = 0; i < ao.participantes.length; i++) {
      try {
        await sock.sendMessage(ao.participantes[i].id, { text: '🎁 *AMIGO OCULTO*\n' + SEP + '\nVocê tirou: *' + sorteio[i].nome + '* 🤫\nCapricha no presente e guarda segredo!' });
        enviados++;
      } catch (e) { /* PV fechado: conta no aviso */ }
    }
    ao.sorteado = true;
    salvarF(f);
    await dizer(sock, msg, '🎁 *SORTEIO FEITO!*\n' + SEP + '\nMandei o nome no PV de ' + enviados + '/' + ao.participantes.length + ' participante(s). 🤫' + (enviados < ao.participantes.length ? '\n⚠️ Quem não recebeu precisa me chamar no PV e o organizador refaz o sorteio.' : ''));
    return;
  }
  const linhas = ao.participantes.map((p, i) => (i + 1) + '. ' + p.nome);
  await dizer(sock, msg, '🎁 *AMIGO OCULTO* (' + ao.participantes.length + ' participante(s)' + (ao.sorteado ? ', já sorteado' : '') + ')\n' + SEP + '\n' + linhas.join('\n'));
});

// ============================================================
// RPG / ECONOMIA (menuRpg) — moeda e inventário da conta existente
// ============================================================
// Profissões novas: cada uma com pagamento, energia, cooldown e
// risco/bônus próprios (material, gorjeta, vida, karma, requisito).
const PROFISSOES = {
  entregador: { emoji: '🛵', nome: 'Entregador', paga: [90, 170], energia: 10, cdMin: 25, gorjeta: 0.35, eventos: ['Entregou 6 pedidos sem atrasar nenhum!', 'Pegou trânsito, mas o cliente elogiou a rapidez.'] },
  mecanico: { emoji: '🔧', nome: 'Mecânico', paga: [130, 230], energia: 12, cdMin: 35, material: { item: 'ferro', bonus: 70 }, eventos: ['Trocou a embreagem e o carro saiu voando!', 'Diagnóstico certeiro: era só um fusível.'] },
  eletricista: { emoji: '⚡', nome: 'Eletricista', paga: [160, 300], energia: 12, cdMin: 40, riscoVida: { chance: 0.12, dano: 12 }, eventos: ['Refaz a fiação da casa inteira sem desligar o bairro!', 'Instalou o chuveiro novo em tempo recorde.'] },
  encanador: { emoji: '🚿', nome: 'Encanador', paga: [110, 210], energia: 12, cdMin: 35, material: { item: 'pedra', bonus: 40 }, eventos: ['Desenupiu o cano que ninguém resolvia!', 'Trocou o sifão e acabou o vazamento.'] },
  pedreiro: { emoji: '🧱', nome: 'Pedreiro', paga: [120, 220], energia: 16, cdMin: 40, material: { item: 'pedra', bonus: 60 }, eventos: ['Levantou a parede retinha no prumo!', 'Reboco liso que nem espelho.'] },
  jardineiro: { emoji: '🌻', nome: 'Jardineiro', paga: [80, 150], energia: 10, cdMin: 30, achaItem: { item: 'ervamedicinal', chance: 0.5 }, eventos: ['Podou as árvores e o jardim virou cartão-postal!', 'Plantou flores que atraíram borboletas.'] },
  garcom: { emoji: '🍽️', nome: 'Garçom', paga: [70, 140], energia: 10, cdMin: 25, gorjeta: 0.55, eventos: ['Atendeu 10 mesas sem derrubar nada!', 'O cliente pediu pra chamar o gerente... pra elogiar!'] },
  programadorfreela: { emoji: '💻', nome: 'Programador freela', paga: [220, 450], energia: 14, cdMin: 60, nivelMin: 5, riscoPerda: { chance: 0.15, fracao: 0.5 }, eventos: ['Entregou o site antes do prazo e o cliente amou!', 'Corrigiu o bug que travava o sistema inteiro.'] },
  professorparticular: { emoji: '📚', nome: 'Professor particular', paga: [100, 190], energia: 8, cdMin: 35, nivelMin: 3, xpBonus: 15, eventos: ['O aluno finalmente entendeu fração!', 'Aula tão boa que o aluno pediu mais duas por semana.'] },
  cuidadorpet: { emoji: '🐾', nome: 'Cuidador de pet', paga: [80, 160], energia: 8, cdMin: 30, gorjeta: 0.3, eventos: ['O cachorro voltou pra casa feliz e cansado!', 'O gato, que não gosta de ninguém, dormiu no seu colo.'] },
  fotografoevento: { emoji: '📸', nome: 'Fotógrafo de evento', paga: [150, 320], energia: 12, cdMin: 50, gorjeta: 0.25, eventos: ['Pegou o momento exato do beijo dos noivos!', 'As fotos viralizaram no grupo da família.'] },
  djfesta: { emoji: '🎧', nome: 'DJ de festa', paga: [200, 420], energia: 20, cdMin: 90, gorjeta: 0.4, eventos: ['A pista não esvaziou um minuto sequer!', 'Pediram bis três vezes no fim da festa.'] },
  segurancanoturno: { emoji: '🛡️', nome: 'Segurança noturno', paga: [140, 260], energia: 16, cdMin: 50, riscoVida: { chance: 0.18, dano: 15 }, eventos: ['Noite tranquila, nenhum incidente.', 'Espantou um invasor só com a lanterna e a postura.'] },
  bombeirovoluntario: { emoji: '🚒', nome: 'Bombeiro voluntário', paga: [120, 240], energia: 18, cdMin: 60, riscoVida: { chance: 0.2, dano: 18 }, karma: 5, eventos: ['Apagou o incêndio e salvou o gatinho da árvore!', 'Resgatou a família inteira em segurança.'] },
  socorrista: { emoji: '🚑', nome: 'Socorrista', paga: [130, 250], energia: 14, cdMin: 50, karma: 4, xpBonus: 10, eventos: ['Primeiros socorros perfeitos até a ambulância chegar.', 'Acalmou a vítima e fez tudo certinho.'] },
  catadorreciclavel: { emoji: '♻️', nome: 'Catador de recicláveis', paga: [50, 110], energia: 12, cdMin: 25, achaItem: { item: 'ferro', chance: 0.6 }, eventos: ['Encheu o carrinho de latinha e papelão!', 'Achou um monte de cobre no meio da coleta.'] },
  taxista: { emoji: '🚕', nome: 'Taxista', paga: [120, 240], energia: 12, cdMin: 35, gorjeta: 0.3, exigeVeiculo: true, eventos: ['Corrida pro aeroporto com gorjeta generosa!', 'Conhece todos os atalhos da cidade.'] },
};
function nivelProfissao(u, chave) {
  const n = (u.contadores4 && u.contadores4['trabalho_' + chave]) || 0;
  return Math.floor(Math.sqrt(n)) + 1;
}
function temVeiculo(u) {
  return (Array.isArray(u.carros) && u.carros.length > 0) || (u.veiculo4 && u.veiculo4.aluguelAte > Date.now());
}
for (const [chave, prof] of Object.entries(PROFISSOES)) {
  reg(chave, async (sock, msg) => {
    const conta = await contaOuAvisa(sock, msg);
    if (!conta) return;
    const { id, u } = conta;
    if (prof.nivelMin && (u.level || 1) < prof.nivelMin) {
      await dizer(sock, msg, prof.emoji + ' *' + prof.nome.toUpperCase() + '*\n' + SEP + '\nPrecisa de nível RPG *' + prof.nivelMin + '* (você tá no ' + (u.level || 1) + ').\nSobe de nível com $trabalhar, $minerar e $boss!');
      return;
    }
    if (prof.exigeVeiculo && !temVeiculo(u)) {
      await dizer(sock, msg, prof.emoji + ' *' + prof.nome.toUpperCase() + '*\n' + SEP + '\nPrecisa de carro próprio ($comprarcarro) ou alugado ($alugarcarro).');
      return;
    }
    const falta = cdFalta(u, 'prof_' + chave, prof.cdMin * 60000);
    if (falta > 0) {
      await dizer(sock, msg, prof.emoji + ' *' + prof.nome.toUpperCase() + '*\n' + SEP + '\n⏳ Descansa um pouco! Próximo turno em *' + tempoTxt(falta) + '*.');
      return;
    }
    if ((u.energia || 0) < prof.energia) {
      await dizer(sock, msg, '😴 Energia baixa (' + (u.energia || 0) + '/100) pra trabalhar de ' + prof.nome.toLowerCase() + ' (precisa ' + prof.energia + ').\nRecupera com $relaxarcasa, $acampamento ou $ferias.');
      return;
    }
    cdMarca(u, 'prof_' + chave);
    u.energia -= prof.energia;
    const nivel = nivelProfissao(u, chave);
    let paga = prof.paga[0] + Math.floor(Math.random() * (prof.paga[1] - prof.paga[0] + 1));
    paga = Math.round(paga * (1 + Math.min(0.5, (nivel - 1) * 0.05)));
    const extras = [];
    if (prof.material && temItem(u, prof.material.item, 1)) {
      tirarItem(u, prof.material.item, 1);
      paga += prof.material.bonus;
      extras.push('🧰 Usou 1x ' + nomeItem(prof.material.item) + ' do inventário: +' + prof.material.bonus + ' moedas');
    }
    if (prof.gorjeta && Math.random() < prof.gorjeta) {
      const gorjeta = 20 + Math.floor(Math.random() * 60);
      paga += gorjeta;
      extras.push('💸 Gorjeta do cliente: +' + gorjeta + ' moedas!');
    }
    if (prof.riscoPerda && Math.random() < prof.riscoPerda.chance) {
      const perda = Math.floor(paga * prof.riscoPerda.fracao);
      paga -= perda;
      extras.push('😬 O cliente pediu revisão e segurou ' + perda + ' moedas do pagamento.');
    }
    if (prof.riscoVida && Math.random() < prof.riscoVida.chance) {
      u.vida = Math.max(1, (u.vida || 100) - prof.riscoVida.dano);
      extras.push('🩹 Se machucou no serviço: -' + prof.riscoVida.dano + ' HP (agora ' + u.vida + '/' + r.vidaMax(u) + ')');
    }
    if (prof.achaItem && Math.random() < prof.achaItem.chance) {
      u.inventario.push(prof.achaItem.item);
      extras.push('🎒 Achou 1x ' + nomeItem(prof.achaItem.item) + ' e guardou no inventário!');
    }
    if (prof.karma) { u.karma = (u.karma || 0) + prof.karma; extras.push('😇 Karma +' + prof.karma); }
    const vezes = contar(u, 'trabalho_' + chave);
    const res = r.creditar(u, paga);
    extrato(u, prof.emoji + ' ' + prof.nome + ': +' + fmt(res.creditado));
    r.save(id, u);
    const xp = 10 + (prof.xpBonus || 0);
    const depois = r.addXP(id, xp);
    await dizer(sock, msg, prof.emoji + ' *' + prof.nome.toUpperCase() + '*\n' + SEP + '\n' + sorteia(prof.eventos) + '\n💰 +' + fmt(res.creditado) + ' moedas • ✨ +' + xp + ' XP • ⚡ -' + prof.energia + ' energia'
      + (extras.length ? '\n' + extras.join('\n') : '')
      + '\n📈 ' + prof.nome + ' nível ' + nivel + ' (' + vezes + ' turno(s))' + r.avisoTeto(res)
      + (depois && depois.subiu ? '\n🎉 SUBIU PRO NÍVEL RPG ' + depois.level + '!' : ''));
  });
}
reg('carreira', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { u } = conta;
  const linhas = Object.entries(PROFISSOES).map(([chave, prof]) => {
    const vezes = (u.contadores4 && u.contadores4['trabalho_' + chave]) || 0;
    return { prof, vezes, nivel: nivelProfissao(u, chave) };
  }).sort((a, b) => b.vezes - a.vezes);
  const totalTurnos = linhas.reduce((t, l) => t + l.vezes, 0);
  const texto = linhas.map(l => l.prof.emoji + ' *' + l.prof.nome + '* — nível ' + l.nivel + ' (' + l.vezes + ' turno(s), paga ' + l.prof.paga[0] + '-' + l.prof.paga[1] + ')').join('\n');
  await dizer(sock, msg, '💼 *SUA CARREIRA*\n' + SEP + '\nTurnos trabalhados: *' + totalTurnos + '*\nNível de profissão sobe trabalhando nela e aumenta o pagamento (+5% por nível, até +50%).\n\n' + texto);
});

// Culturas com ciclo/preço/risco distintos (além do milho do $plantar)
const CULTURAS = {
  cultivartomate: { emoji: '🍅', nome: 'Tomate', custo: 60, horas: 2, qtd: [8, 14], preco: 14, praga: 0.25 },
  cultivarmandioca: { emoji: '🍠', nome: 'Mandioca', custo: 90, horas: 6, qtd: [10, 18], preco: 16, praga: 0.1 },
  cultivarcana: { emoji: '🎋', nome: 'Cana-de-açúcar', custo: 140, horas: 12, qtd: [14, 24], preco: 18, praga: 0.08 },
  cultivarbanana: { emoji: '🍌', nome: 'Banana', custo: 200, horas: 18, qtd: [16, 28], preco: 22, praga: 0.12 },
  cultivarcafe: { emoji: '☕', nome: 'Café', custo: 320, horas: 24, qtd: [12, 20], preco: 45, praga: 0.15 },
};
for (const [chave, cult] of Object.entries(CULTURAS)) {
  reg(chave, async (sock, msg, args) => {
    const conta = await contaOuAvisa(sock, msg);
    if (!conta) return;
    const { id, u } = conta;
    if (!u.cultivos4 || typeof u.cultivos4 !== 'object') u.cultivos4 = {};
    const atual = u.cultivos4[chave];
    if (!atual) {
      if (semAcento(args[0]) !== 'plantar') {
        await dizer(sock, msg, cult.emoji + ' *' + cult.nome.toUpperCase() + '*\n' + SEP + '\nPlantar custa *' + cult.custo + ' moedas* • ⏳ colhe em ' + cult.horas + 'h\n🧺 Rende ' + cult.qtd[0] + '-' + cult.qtd[1] + ' un. a ' + cult.preco + ' moedas cada (risco de praga ' + Math.round(cult.praga * 100) + '%)\nPlanta com: $' + chave + ' plantar');
        return;
      }
      if (u.moedas < cult.custo) {
        await dizer(sock, msg, cult.emoji + ' *' + cult.nome.toUpperCase() + '*\n' + SEP + '\nPlantar custa *' + cult.custo + ' moedas* (você tem ' + fmt(u.moedas) + ').\n⏳ Colheita em ' + cult.horas + 'h • rende ' + cult.qtd[0] + '-' + cult.qtd[1] + ' un. a ' + cult.preco + ' moedas cada.');
        return;
      }
      u.moedas -= cult.custo;
      const qtd = cult.qtd[0] + Math.floor(Math.random() * (cult.qtd[1] - cult.qtd[0] + 1));
      u.cultivos4[chave] = { prontaEm: Date.now() + cult.horas * 3600000, qtd };
      extrato(u, cult.emoji + ' Plantou ' + cult.nome + ': -' + cult.custo);
      r.save(id, u);
      await dizer(sock, msg, cult.emoji + ' *' + cult.nome.toUpperCase() + ' PLANTADO!*\n' + SEP + '\n💰 -' + cult.custo + ' moedas • ⏳ Pronto em ' + cult.horas + 'h\nVolta com $' + chave + ' pra colher e vender.');
      return;
    }
    const falta = atual.prontaEm - Date.now();
    if (falta > 0) {
      await dizer(sock, msg, cult.emoji + ' *' + cult.nome.toUpperCase() + ' CRESCENDO*\n' + SEP + '\n⏳ Falta ' + tempoTxt(falta) + ' pra colher.\n🌱 Colheita estimada: ' + atual.qtd + ' un. (~' + fmt(atual.qtd * cult.preco) + ' moedas)');
      return;
    }
    let qtd = atual.qtd;
    let aviso = '';
    if (Math.random() < cult.praga) {
      const perda = Math.max(1, Math.floor(qtd * 0.4));
      qtd -= perda;
      aviso = '\n🐛 Praga atacou! Perdeu ' + perda + ' un. da colheita.';
    }
    delete u.cultivos4[chave];
    const valor = qtd * cult.preco;
    const res = r.creditar(u, valor);
    contar(u, 'colheitas');
    extrato(u, cult.emoji + ' Colheu ' + cult.nome + ': +' + fmt(res.creditado));
    r.save(id, u);
    r.addXP(id, 12);
    await dizer(sock, msg, cult.emoji + ' *COLHEITA DE ' + cult.nome.toUpperCase() + '!*\n' + SEP + '\n🧺 ' + qtd + ' un. vendidas a ' + cult.preco + ' moedas' + aviso + '\n💰 +' + fmt(res.creditado) + ' moedas • ✨ +12 XP' + r.avisoTeto(res));
  });
}
// Apicultura e piscicultura (negócios de ciclo longo)
reg('apicultura', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const sub = semAcento(args[0]);
  if (!u.colmeia4) {
    if (sub !== 'comprar' || u.moedas < 800) { await dizer(sock, msg, '🐝 *APICULTURA*\n' + SEP + '\nComprar uma colmeia custa *800 moedas* (você tem ' + fmt(u.moedas) + ').\n🍯 Coleta mel a cada 12h e vende por 150-260 moedas (mais com nível).\nCompra com: $apicultura comprar'); return; }
    u.moedas -= 800;
    u.colmeia4 = { nivel: 1, ultimaColeta: Date.now() };
    extrato(u, '🐝 Comprou colmeia: -800');
    r.save(id, u);
    await dizer(sock, msg, '🐝 *COLMEIA COMPRADA!*\n' + SEP + '\nAs abelhas já tão trabalhando. Volta em 12h com $apicultura pra coletar o mel.\nMelhora com $apicultura melhorar (600 moedas, rende mais).');
    return;
  }
  const c = u.colmeia4;
  if (sub === 'melhorar' || sub === 'upgrade') {
    if (c.nivel >= 5) { await dizer(sock, msg, '🐝 Sua colmeia já tá no nível máximo (5)!'); return; }
    if (u.moedas < 600) { await dizer(sock, msg, '🐝 Melhorar custa *600 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
    u.moedas -= 600;
    c.nivel += 1;
    r.save(id, u);
    await dizer(sock, msg, '🐝 Colmeia melhorada pro nível *' + c.nivel + '*! O mel agora rende mais.');
    return;
  }
  const falta = 12 * 3600000 - (Date.now() - c.ultimaColeta);
  if (falta > 0) { await dizer(sock, msg, '🐝 *COLMEIA NÍVEL ' + c.nivel + '*\n' + SEP + '\n🍯 Mel ainda juntando... coleta em *' + tempoTxt(falta) + '*.'); return; }
  c.ultimaColeta = Date.now();
  let valor = 150 + Math.floor(Math.random() * 111) + (c.nivel - 1) * 60;
  let aviso = '';
  if (Math.random() < 0.15) {
    u.vida = Math.max(1, (u.vida || 100) - 5);
    aviso = '\n🐝 Uma abelha te picou: -5 HP. Faz parte!';
  }
  const res = r.creditar(u, valor);
  extrato(u, '🍯 Mel vendido: +' + fmt(res.creditado));
  r.save(id, u);
  await dizer(sock, msg, '🍯 *MEL COLETADO E VENDIDO!*\n' + SEP + '\n💰 +' + fmt(res.creditado) + ' moedas (colmeia nível ' + c.nivel + ')' + aviso + r.avisoTeto(res));
});
reg('piscicultura', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const sub = semAcento(args[0]);
  if (!u.tanque4) {
    if ((sub !== 'montar' && sub !== 'comprar') || u.moedas < 1200) { await dizer(sock, msg, '🐟 *PISCICULTURA*\n' + SEP + '\nMontar um tanque de peixes custa *1.200 moedas* (você tem ' + fmt(u.moedas) + ').\n🎣 Colhe a cada 24h por 320-560 moedas. Alimentar (40 moedas) dobra o rendimento.\nMonta com: $piscicultura montar'); return; }
    u.moedas -= 1200;
    u.tanque4 = { ultimaColheita: Date.now(), alimentado: false };
    extrato(u, '🐟 Montou tanque de peixes: -1.200');
    r.save(id, u);
    await dizer(sock, msg, '🐟 *TANQUE MONTADO!*\n' + SEP + '\nOs peixinhos já tão crescendo. Alimenta com $piscicultura alimentar e colhe em 24h com $piscicultura.');
    return;
  }
  const t = u.tanque4;
  if (sub === 'alimentar' || sub === 'racao') {
    if (t.alimentado) { await dizer(sock, msg, '🐟 Os peixes já foram alimentados nesse ciclo. Colhe com $piscicultura quando der 24h.'); return; }
    if (u.moedas < 40) { await dizer(sock, msg, '🐟 Ração custa *40 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
    u.moedas -= 40;
    t.alimentado = true;
    r.save(id, u);
    await dizer(sock, msg, '🐟 Peixes alimentados! A colheita desse ciclo rende o *dobro*.');
    return;
  }
  const falta = 24 * 3600000 - (Date.now() - t.ultimaColheita);
  if (falta > 0) { await dizer(sock, msg, '🐟 *TANQUE DE PEIXES*\n' + SEP + '\n⏳ Colheita em *' + tempoTxt(falta) + '*' + (t.alimentado ? ' (alimentado: rende dobrado ✅)' : '\n💡 Alimenta com $piscicultura alimentar pra dobrar o rendimento.')); return; }
  let valor = 320 + Math.floor(Math.random() * 241);
  if (t.alimentado) valor *= 2;
  t.ultimaColheita = Date.now();
  t.alimentado = false;
  const res = r.creditar(u, valor);
  extrato(u, '🐟 Peixes vendidos: +' + fmt(res.creditado));
  r.save(id, u);
  r.addXP(id, 15);
  await dizer(sock, msg, '🐟 *COLHEITA DE PEIXES!*\n' + SEP + '\n💰 +' + fmt(res.creditado) + ' moedas • ✨ +15 XP' + r.avisoTeto(res) + '\nNovo ciclo começou: alimenta com $piscicultura alimentar.');
});

// ---------- pets (sobre u.pets existente) ----------
function pegarPet(u, args) {
  const pets = u.pets || [];
  const n = inteiro((argsSemMencao(args || [])).find(a => /^\d+$/.test(a)), 1, pets.length) || 1;
  return pets[n - 1] ? { p: pets[n - 1], n } : null;
}
async function semPet(sock, msg) {
  await dizer(sock, msg, '🐾 *SEM PET*\n' + SEP + '\nVocê não tem esse pet 😅 Vê os seus com $pets ou adota com $adotar <tipo> [nome].');
}
function forcaPet(p) {
  return (p.nivel || 1) * 10 + Math.floor((p.felicidade || 50) / 5) + Math.floor(((p.saude == null ? 80 : p.saude)) / 5) + (p.truques ? p.truques.length * 3 : 0) - Math.floor((p.fome || 50) / 10);
}
reg('batalhapet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const alvo = await alvoMarcado(sock, msg);
  if (!alvo) { await dizer(sock, msg, '🐾 *BATALHA DE PETS*\n' + SEP + '\nDesafia alguém: $batalhapet @pessoa\nSeu pet entra: *' + meu.p.nome + '* (força ' + forcaPet(meu.p) + ')'); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Batalhar contra o próprio pet não vale!'); return; }
  if (!alvo.u) { await dizer(sock, msg, '😅 Essa pessoa ainda não tem conta. Ela precisa criar com $criarconta.', [alvo.mencao]); return; }
  const dele = pegarPet(alvo.u, []);
  if (!dele) { await dizer(sock, msg, '🐾 ' + alvo.texto + ' não tem pet pra batalhar.', [alvo.mencao]); return; }
  const falta = cdFalta(u, 'batalhapet', 30 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🐾 Seu pet tá descansando da última batalha. Volta em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'batalhapet');
  const p1 = meu.p, p2 = dele.p;
  let hp1 = 60 + (p1.nivel || 1) * 10, hp2 = 60 + (p2.nivel || 1) * 10;
  const log = [];
  for (let turno = 1; turno <= 8 && hp1 > 0 && hp2 > 0; turno++) {
    const dano1 = Math.max(3, Math.round(forcaPet(p1) * (0.5 + Math.random() * 0.7)));
    hp2 -= dano1;
    log.push('• ' + p1.nome + ' atacou: -' + dano1 + ' HP em ' + p2.nome);
    if (hp2 <= 0) break;
    const dano2 = Math.max(3, Math.round(forcaPet(p2) * (0.5 + Math.random() * 0.7)));
    hp1 -= dano2;
    log.push('• ' + p2.nome + ' revidou: -' + dano2 + ' HP em ' + p1.nome);
  }
  const venci = hp2 <= 0 || (hp1 > 0 && hp1 >= hp2);
  p1.fome = Math.min(100, (p1.fome || 50) + 15);
  p2.fome = Math.min(100, (p2.fome || 50) + 15);
  p1.xp = (p1.xp || 0) + (venci ? 30 : 10);
  p2.xp = (p2.xp || 0) + (venci ? 10 : 30);
  for (const p of [p1, p2]) { p.nivel = p.nivel || 1; while (p.xp >= p.nivel * 100) { p.xp -= p.nivel * 100; p.nivel++; } }
  let premio = '';
  if (venci) {
    const res = r.creditar(u, 60);
    premio = '\n💰 Prêmio: +' + fmt(res.creditado) + ' moedas';
    contar(u, 'batalhasPetVencidas');
  }
  r.save(id, u);
  r.save(alvo.id, alvo.u);
  await dizer(sock, msg, '🐾 *BATALHA DE PETS!*\n' + SEP + '\n*' + p1.nome + '* (seu) x *' + p2.nome + '* (' + alvo.texto + ')\n' + log.slice(0, 8).join('\n') + '\n\n' + (venci ? '🏆 *' + p1.nome + ' venceu!*' : '💪 *' + p2.nome + ' venceu!*') + premio + '\n🍖 Os dois ficaram com fome: alimenta com $alimentar', [alvo.mencao]);
});
reg('corridapet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const alvo = await alvoMarcado(sock, msg);
  if (!alvo) { await dizer(sock, msg, '🏁 *CORRIDA DE PETS*\n' + SEP + '\nDesafia alguém: $corridapet @pessoa\nSeu corredor: *' + meu.p.nome + '*'); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Correr contra si mesmo não vale!'); return; }
  if (!alvo.u || !pegarPet(alvo.u, [])) { await dizer(sock, msg, '🐾 ' + alvo.texto + ' não tem pet pra correr.', [alvo.mencao]); return; }
  const falta = cdFalta(u, 'corridapet', 20 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🏁 Seu pet tá recuperando o fôlego. Volta em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'corridapet');
  const p1 = meu.p, p2 = pegarPet(alvo.u, []).p;
  const velocidade = (p) => (p.nivel || 1) * 6 + (p.felicidade || 50) / 2 - (p.fome || 50) / 3 + Math.random() * 40;
  const v1 = velocidade(p1), v2 = velocidade(p2);
  const venci = v1 >= v2;
  p1.fome = Math.min(100, (p1.fome || 50) + 10);
  p2.fome = Math.min(100, (p2.fome || 50) + 10);
  let premio = '';
  if (venci) { const res = r.creditar(u, 40); premio = '\n💰 Prêmio: +' + fmt(res.creditado) + ' moedas'; }
  r.save(id, u);
  r.save(alvo.id, alvo.u);
  await dizer(sock, msg, '🏁 *CORRIDA DE PETS!*\n' + SEP + '\n🐾 ' + p1.nome + ' disparou... ' + p2.nome + ' colou do lado...\n\n' + (venci ? '🏆 *' + p1.nome + ' cruzou primeiro!*' : '🏆 *' + p2.nome + ' cruzou primeiro!*') + premio, [alvo.mencao]);
});
reg('concursopet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const falta = cdFalta(u, 'concursopet', 24 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '🏆 O concurso de pets é 1x por dia. Próximo em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'concursopet');
  const p = meu.p;
  const nota = Math.min(10, Math.round(((p.felicidade || 50) / 12 + (p.nivel || 1) + (p.truques ? p.truques.length : 0) + Math.random() * 3) * 10) / 10);
  const premioBase = nota >= 9 ? 250 : nota >= 7 ? 150 : nota >= 5 ? 80 : 30;
  const res = r.creditar(u, premioBase);
  p.felicidade = Math.min(100, (p.felicidade || 50) + 10);
  extrato(u, '🏆 Concurso pet: +' + fmt(res.creditado));
  r.save(id, u);
  await dizer(sock, msg, '🏆 *CONCURSO DE PETS*\n' + SEP + '\n🐾 *' + p.nome + '* desfilou e os juízes deram nota *' + nota + '/10*!\n💰 Prêmio: +' + fmt(res.creditado) + ' moedas\n💡 Felicidade, nível e truques ($ensinartruque) sobem a nota.');
});
reg('veterinario', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const p = meu.p;
  if (p.saude == null) p.saude = 80;
  if (p.saude >= 100) { await dizer(sock, msg, '🩺 *' + p.nome + '* tá com a saúde perfeita (100/100)! Nem precisa de veterinário.'); return; }
  if (u.moedas < 60) { await dizer(sock, msg, '🩺 Consulta custa *60 moedas* (você tem ' + fmt(u.moedas) + '). Saúde do ' + p.nome + ': ' + p.saude + '/100'); return; }
  u.moedas -= 60;
  p.saude = 100;
  p.fome = Math.max(0, (p.fome || 50) - 10);
  r.save(id, u);
  await dizer(sock, msg, '🩺 *VETERINÁRIO*\n' + SEP + '\n🐾 *' + p.nome + '* examinado e tratado!\n❤️ Saúde: *100/100* • 💰 -60 moedas');
});
reg('vacinapet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const p = meu.p;
  if (p.vacinaAte && p.vacinaAte > Date.now()) {
    await dizer(sock, msg, '💉 *' + p.nome + '* já tá vacinado até ' + dataBonita(p.vacinaAte) + '.');
    return;
  }
  if (u.moedas < 45) { await dizer(sock, msg, '💉 Vacina custa *45 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  u.moedas -= 45;
  p.vacinaAte = Date.now() + 7 * 86400000;
  if (p.saude == null) p.saude = 80;
  p.saude = Math.min(100, p.saude + 10);
  r.save(id, u);
  await dizer(sock, msg, '💉 *' + p.nome + ' vacinado!*\nProtegido por 7 dias (até ' + dataBonita(p.vacinaAte) + ') • ❤️ Saúde: ' + p.saude + '/100');
});
const TRUQUES = ['dar a patinha 🐾', 'rolar no chão 🌀', 'fingir de morto 💀', 'pular o arco ⭕', 'equilibrar petisco no focinho 🍪', 'dançar em círculo 💃', 'buscar o jornal 📰', 'dar cambalhota 🤸'];
reg('ensinartruque', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const p = meu.p;
  if (!Array.isArray(p.truques)) p.truques = [];
  if (semAcento(argsSemMencao(args)[0]) === 'apresentar' || semAcento(argsSemMencao(args)[0]) === 'show') {
    if (!p.truques.length) { await dizer(sock, msg, '🎩 *' + p.nome + '* ainda não sabe truque nenhum. Ensina com $ensinartruque'); return; }
    const falta = cdFalta(u, 'showpet', 6 * 3600000);
    if (falta > 0) { await dizer(sock, msg, '🎩 O show do ' + p.nome + ' é a cada 6h. Próximo em *' + tempoTxt(falta) + '*.'); return; }
    cdMarca(u, 'showpet');
    const ganho = 30 + p.truques.length * 15 + Math.floor(Math.random() * 31);
    const res = r.creditar(u, ganho);
    p.felicidade = Math.min(100, (p.felicidade || 50) + 10);
    r.save(id, u);
    await dizer(sock, msg, '🎩 *SHOW DO ' + p.nome.toUpperCase() + '!*\n' + SEP + '\nEle apresentou: ' + p.truques.join(', ') + '\n👏 A plateia jogou moedas: +' + fmt(res.creditado));
    return;
  }
  if (p.truques.length >= TRUQUES.length) { await dizer(sock, msg, '🎩 *' + p.nome + '* já sabe todos os ' + TRUQUES.length + ' truques! Apresenta com $ensinartruque apresentar'); return; }
  const falta = cdFalta(u, 'ensinartruque', 60 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🎩 Treino de truque é 1x por hora. Próximo em *' + tempoTxt(falta) + '*.'); return; }
  if ((u.energia || 0) < 8) { await dizer(sock, msg, '😴 Energia baixa pra treinar o pet (precisa 8). Recupera com $relaxarcasa.'); return; }
  cdMarca(u, 'ensinartruque');
  u.energia -= 8;
  const novos = TRUQUES.filter(t => !p.truques.includes(t));
  const truque = sorteia(novos);
  p.truques.push(truque);
  p.felicidade = Math.min(100, (p.felicidade || 50) + 8);
  r.save(id, u);
  await dizer(sock, msg, '🎩 *TRUQUE NOVO!*\n' + SEP + '\n🐾 *' + p.nome + '* aprendeu a *' + truque + '*\nTruques: ' + p.truques.length + '/' + TRUQUES.length + '\nFaz show e ganha moedas: $ensinartruque apresentar');
});
reg('casinhapet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const p = meu.p;
  if (p.casinha) { await dizer(sock, msg, '🏠 *' + p.nome + '* já tem casinha e dorme que nem rei/rainha. 😴'); return; }
  if (semAcento(argsSemMencao(args)[0]) !== 'comprar' || u.moedas < 350) { await dizer(sock, msg, '🏠 Casinha custa *350 moedas* (você tem ' + fmt(u.moedas) + ').\nBenefício: +20 felicidade na hora e pet mais forte nas batalhas.\nCompra com: $casinhapet comprar'); return; }
  u.moedas -= 350;
  p.casinha = true;
  p.felicidade = Math.min(100, (p.felicidade || 50) + 20);
  r.save(id, u);
  await dizer(sock, msg, '🏠 *CASINHA NOVA!*\n' + SEP + '\n🐾 *' + p.nome + '* ganhou uma casinha aconchegante!\n😊 Felicidade: ' + p.felicidade + '/100');
});
reg('brinquedopet', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = pegarPet(u, args);
  if (!meu) return semPet(sock, msg);
  const p = meu.p;
  if (!p.brinquedo) {
    if (semAcento(argsSemMencao(args)[0]) !== 'comprar' || u.moedas < 120) { await dizer(sock, msg, '🧸 Brinquedo custa *120 moedas* (você tem ' + fmt(u.moedas) + ').\nCompra com: $brinquedopet comprar'); return; }
    u.moedas -= 120;
    p.brinquedo = true;
    p.felicidade = Math.min(100, (p.felicidade || 50) + 15);
    r.save(id, u);
    await dizer(sock, msg, '🧸 *' + p.nome + '* ganhou um brinquedo novo!\n😊 Felicidade: ' + p.felicidade + '/100\nBrinca com ele usando $brinquedopet de novo.');
    return;
  }
  const falta = cdFalta(u, 'brinquedopet', 30 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🧸 *' + p.nome + '* já brincou agora há pouco. Volta em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'brinquedopet');
  p.felicidade = Math.min(100, (p.felicidade || 50) + 12);
  let extra = '';
  if (Math.random() < 0.2) {
    const res = r.creditar(u, 25);
    extra = '\n🎁 Ele achou *' + fmt(res.creditado) + ' moedas* escondidas no brinquedo!';
  }
  r.save(id, u);
  await dizer(sock, msg, '🧸 *' + p.nome + '* brincou até cansar!\n😊 Felicidade: ' + p.felicidade + '/100' + extra);
});

// ---------- casa e móveis (sobre u.casa existente) ----------
const MOVEIS = {
  sofa: { emoji: '🛋️', nome: 'Sofá confortável', preco: 400, conforto: 3 },
  tv: { emoji: '📺', nome: 'TV grande', preco: 700, conforto: 4 },
  cama: { emoji: '🛏️', nome: 'Cama king', preco: 600, conforto: 5 },
  geladeira: { emoji: '🧊', nome: 'Geladeira cheia', preco: 500, conforto: 3 },
  videogame: { emoji: '🎮', nome: 'Videogame', preco: 900, conforto: 5 },
  piscina: { emoji: '🏊', nome: 'Piscina', preco: 2500, conforto: 8 },
  churrasqueira: { emoji: '🍖', nome: 'Churrasqueira', preco: 800, conforto: 4 },
  biblioteca: { emoji: '📚', nome: 'Biblioteca', preco: 650, conforto: 3 },
};
function confortoCasa(u) {
  return (u.moveis4 || []).reduce((t, m) => t + (MOVEIS[m] ? MOVEIS[m].conforto : 0), 0);
}
reg('moveis', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.casa) { await dizer(sock, msg, '🏠 Você ainda não tem casa! Compra com $comprarcasa e depois mobília aqui.'); return; }
  if (!Array.isArray(u.moveis4)) u.moveis4 = [];
  const escolha = semAcento(args.join(' ')).replace(/\s+/g, '');
  const chave = Object.keys(MOVEIS).find(k => k === escolha);
  if (!chave) {
    const linhas = Object.entries(MOVEIS).map(([k, m]) => m.emoji + ' *' + m.nome + '* — ' + fmt(m.preco) + ' moedas (conforto +' + m.conforto + ')' + (u.moveis4.includes(k) ? ' ✅ seu' : '\n   👉 $moveis ' + k));
    await dizer(sock, msg, '🛋️ *LOJA DE MÓVEIS*\n' + SEP + '\nSua casa: ' + (u.casa.emoji || '🏠') + ' ' + u.casa.nome + ' • Conforto total: *' + confortoCasa(u) + '*\n\n' + linhas.join('\n') + '\n\n💡 Mais conforto = $relaxarcasa recupera mais energia.');
    return;
  }
  const movel = MOVEIS[chave];
  if (u.moveis4.includes(chave)) { await dizer(sock, msg, movel.emoji + ' Você já tem *' + movel.nome + '* em casa!'); return; }
  if (u.moedas < movel.preco) { await dizer(sock, msg, movel.emoji + ' *' + movel.nome + '* custa ' + fmt(movel.preco) + ' moedas (você tem ' + fmt(u.moedas) + ').'); return; }
  u.moedas -= movel.preco;
  u.moveis4.push(chave);
  extrato(u, movel.emoji + ' Móvel ' + movel.nome + ': -' + fmt(movel.preco));
  r.save(id, u);
  await dizer(sock, msg, movel.emoji + ' *' + movel.nome.toUpperCase() + ' COMPRADO!*\n' + SEP + '\nConforto da casa agora: *' + confortoCasa(u) + '*\nRelaxa e recupera energia: $relaxarcasa');
});
reg('relaxarcasa', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.casa) { await dizer(sock, msg, '🏠 Sem casa pra relaxar 😅 Compra uma com $comprarcasa.'); return; }
  const falta = cdFalta(u, 'relaxarcasa', 60 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🛋️ Você já relaxou agora há pouco. De novo em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'relaxarcasa');
  const limpeza = u.limpeza4 && u.limpeza4.nivel != null ? u.limpeza4.nivel : 70;
  const ganho = Math.min(100 - (u.energia || 0), 15 + confortoCasa(u) * 2 + Math.floor(limpeza / 10));
  u.energia = Math.min(100, (u.energia || 0) + ganho);
  u.vida = Math.min(r.vidaMax(u), (u.vida || 100) + 10);
  r.save(id, u);
  await dizer(sock, msg, '🛋️ *RELAXANDO EM CASA*\n' + SEP + '\n⚡ Energia: *' + u.energia + '/100* (+' + ganho + ')\n❤️ Vida: ' + u.vida + '/' + r.vidaMax(u) + '\nConforto: ' + confortoCasa(u) + ' • Limpeza: ' + limpeza + '% ($faxinacasa ajuda)');
});
reg('visitacasa', async (sock, msg) => {
  const alvo = await alvoMarcado(sock, msg);
  if (!alvo) { await dizer(sock, msg, '🏠 *VISITAR CASA*\n' + SEP + '\n$visitacasa @pessoa'); return; }
  if (!alvo.u) { await dizer(sock, msg, '😅 Essa pessoa ainda não tem conta.', [alvo.mencao]); return; }
  const u = alvo.u;
  if (!u.casa) { await dizer(sock, msg, '🏠 ' + alvo.texto + ' ainda não tem casa no RPG.', [alvo.mencao]); return; }
  const moveis = (u.moveis4 || []).map(m => MOVEIS[m] ? MOVEIS[m].emoji + ' ' + MOVEIS[m].nome : m);
  await dizer(sock, msg, '🏠 *CASA DE ' + alvo.texto + '*\n' + SEP + '\n' + (u.casa.emoji || '🏠') + ' *' + u.casa.nome + '* (nível ' + (u.casa.nivel || 1) + ')\n🛋️ Conforto: *' + confortoCasa(u) + '*\n' + (moveis.length ? moveis.join('\n') : 'Ainda sem móveis. Dica pra ela: $moveis'), [alvo.mencao]);
});
reg('festacasa', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.casa) { await dizer(sock, msg, '🎉 Sem casa, sem festa 😅 Compra com $comprarcasa.'); return; }
  const falta = cdFalta(u, 'festacasa', 24 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '🎉 Festa em casa é 1x por dia (os vizinhos agradecem). Próxima em *' + tempoTxt(falta) + '*.'); return; }
  if (u.moedas < 150) { await dizer(sock, msg, '🎉 Festa custa *150 moedas* de comida e bebida (você tem ' + fmt(u.moedas) + ').'); return; }
  cdMarca(u, 'festacasa');
  u.moedas -= 150;
  u.karma = (u.karma || 0) + 3;
  (u.pets || []).forEach(p => { p.felicidade = Math.min(100, (p.felicidade || 50) + 10); });
  const presentes = 30 + Math.floor(Math.random() * 71) + confortoCasa(u) * 5;
  const res = r.creditar(u, presentes);
  extrato(u, '🎉 Festa em casa: -150 +' + fmt(res.creditado) + ' presentes');
  r.save(id, u);
  await dizer(sock, msg, '🎉 *FESTA EM CASA!*\n' + SEP + '\nA galera comeu, riu e ainda trouxe presente!\n💰 -150 da festa, +' + fmt(res.creditado) + ' de presentes\n😇 Karma +3' + ((u.pets || []).length ? '\n🐾 Seus pets amaram a bagunça (+10 felicidade)' : ''));
});
reg('faxinacasa', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.casa) { await dizer(sock, msg, '🧹 Sem casa pra faxinar 😅 Compra com $comprarcasa.'); return; }
  if (!u.limpeza4 || typeof u.limpeza4 !== 'object') u.limpeza4 = { nivel: 70, ultima: Date.now() };
  const dias = Math.floor((Date.now() - (u.limpeza4.ultima || Date.now())) / 86400000);
  u.limpeza4.nivel = Math.max(0, (u.limpeza4.nivel == null ? 70 : u.limpeza4.nivel) - dias * 10);
  if ((u.energia || 0) < 10) { await dizer(sock, msg, '😴 Energia baixa pra faxina (precisa 10). Limpeza atual: ' + u.limpeza4.nivel + '%'); return; }
  u.energia -= 10;
  u.limpeza4.nivel = 100;
  u.limpeza4.ultima = Date.now();
  r.save(id, u);
  await dizer(sock, msg, '🧹 *FAXINA FEITA!*\n' + SEP + '\nCasa brilhando: limpeza *100%* ✨\n⚡ -10 energia • $relaxarcasa agora rende mais.');
});

// ---------- veículo (sobre u.carros existente) ----------
function veiculoDe(u) {
  if (!u.veiculo4 || typeof u.veiculo4 !== 'object') u.veiculo4 = { combustivel: 20, revisao: 80, aluguelAte: 0 };
  return u.veiculo4;
}
reg('alugarcarro', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const v = veiculoDe(u);
  if (Array.isArray(u.carros) && u.carros.length) { await dizer(sock, msg, '🚗 Você já tem carro próprio na $garagem! Não precisa alugar.'); return; }
  if (v.aluguelAte > Date.now()) { await dizer(sock, msg, '🚗 Seu carro alugado vale por mais *' + tempoTxt(v.aluguelAte - Date.now()) + '*.'); return; }
  if (u.moedas < 200) { await dizer(sock, msg, '🚗 Alugar carro por 24h custa *200 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  u.moedas -= 200;
  v.aluguelAte = Date.now() + 24 * 3600000;
  v.combustivel = Math.max(v.combustivel || 0, 30);
  extrato(u, '🚗 Aluguel de carro: -200');
  r.save(id, u);
  await dizer(sock, msg, '🚗 *CARRO ALUGADO POR 24H!*\n' + SEP + '\n⛽ Combustível: ' + v.combustivel + 'L\nAgora dá pra trabalhar de $taxista e correr no $corridarua.');
});
reg('abastecer', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!temVeiculo(u)) { await dizer(sock, msg, '⛽ Sem carro pra abastecer. Compra com $comprarcarro ou aluga com $alugarcarro.'); return; }
  const v = veiculoDe(u);
  const litros = inteiro(args[0], 1, 50) || 10;
  const custo = litros * 5;
  if ((v.combustivel || 0) >= 50) { await dizer(sock, msg, '⛽ Tanque já tá cheio (50L)!'); return; }
  if (u.moedas < custo) { await dizer(sock, msg, '⛽ ' + litros + 'L custa *' + custo + ' moedas* (5/litro, você tem ' + fmt(u.moedas) + ').'); return; }
  u.moedas -= custo;
  v.combustivel = Math.min(50, (v.combustivel || 0) + litros);
  r.save(id, u);
  await dizer(sock, msg, '⛽ *ABASTECIDO!*\n' + SEP + '\n+' + litros + 'L por ' + custo + ' moedas\nTanque: *' + v.combustivel + '/50L*');
});
reg('revisaocarro', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!temVeiculo(u)) { await dizer(sock, msg, '🔧 Sem carro pra revisar. Compra com $comprarcarro ou aluga com $alugarcarro.'); return; }
  const v = veiculoDe(u);
  if ((v.revisao || 0) >= 100) { await dizer(sock, msg, '🔧 Carro já tá revisado e perfeito (100%)!'); return; }
  if (u.moedas < 120) { await dizer(sock, msg, '🔧 Revisão custa *120 moedas* (você tem ' + fmt(u.moedas) + '). Estado atual: ' + (v.revisao || 0) + '%'); return; }
  u.moedas -= 120;
  v.revisao = 100;
  r.save(id, u);
  await dizer(sock, msg, '🔧 *REVISÃO FEITA!*\n' + SEP + '\nCarro em *100%*: óleo, freio e pneus novos.\nMenos chance de quebrar no $corridarua.');
});
reg('corridarua', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!temVeiculo(u)) { await dizer(sock, msg, '🏎️ Sem carro pra correr. Compra com $comprarcarro ou aluga com $alugarcarro.'); return; }
  const v = veiculoDe(u);
  const falta = cdFalta(u, 'corridarua', 45 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🏎️ O motor tá esfriando. Próxima corrida em *' + tempoTxt(falta) + '*.'); return; }
  if ((v.combustivel || 0) < 10) { await dizer(sock, msg, '⛽ Combustível baixo (' + (v.combustivel || 0) + 'L, precisa 10L). Abastece com $abastecer.'); return; }
  cdMarca(u, 'corridarua');
  v.combustivel -= 10;
  v.revisao = Math.max(0, (v.revisao || 80) - 8);
  const chanceQuebra = (100 - v.revisao) / 400;
  let texto;
  if (Math.random() < chanceQuebra) {
    const conserto = Math.min(u.moedas, 100 + Math.floor(Math.random() * 101));
    u.moedas -= conserto;
    texto = '💥 *QUEBROU NO MEIO DA CORRIDA!*\nO carro não aguentou e o conserto saiu por *' + conserto + ' moedas*.\n💡 $revisaocarro diminui esse risco.';
    extrato(u, '🏎️ Corrida quebrou: -' + conserto);
  } else if (Math.random() < 0.18) {
    const multa = Math.min(u.moedas, 80 + Math.floor(Math.random() * 71));
    u.moedas -= multa;
    texto = '🚓 *POLÍCIA!*\nVocê foi parado e levou multa de *' + multa + ' moedas*. Corrida de rua tem risco, né?';
    extrato(u, '🚓 Multa corrida: -' + multa);
  } else {
    const premio = 180 + Math.floor(Math.random() * 221);
    const res = r.creditar(u, premio);
    texto = '🏆 *VENCEU A CORRIDA!*\nVocê deixou todo mundo pra trás e levou *' + fmt(res.creditado) + ' moedas*!' + r.avisoTeto(res);
    extrato(u, '🏎️ Corrida vencida: +' + fmt(res.creditado));
    contar(u, 'corridasVencidas');
  }
  r.save(id, u);
  await dizer(sock, msg, '🏎️ *CORRIDA DE RUA*\n' + SEP + '\n' + texto + '\n⛽ Combustível: ' + v.combustivel + 'L • 🔧 Estado do carro: ' + v.revisao + '%');
});

// ---------- pesca nova (iscas, noite, alto-mar) ----------
const ISCAS = {
  minhoca: { emoji: '🪱', nome: 'Minhoca', preco: 8, bonus: 1 },
  camarao: { emoji: '🦐', nome: 'Camarão', preco: 25, bonus: 2 },
  artificial: { emoji: '🎣', nome: 'Isca artificial', preco: 60, bonus: 3 },
};
reg('iscas', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.iscas4 || typeof u.iscas4 !== 'object') u.iscas4 = { minhoca: 0, camarao: 0, artificial: 0 };
  const tipo = semAcento(args[0]);
  const isca = ISCAS[tipo];
  if (!isca) {
    const linhas = Object.entries(ISCAS).map(([k, i]) => i.emoji + ' *' + i.nome + '* — ' + i.preco + ' moedas (você tem ' + (u.iscas4[k] || 0) + ')\n   👉 $iscas ' + k + ' <quantidade>');
    await dizer(sock, msg, '🎣 *LOJA DE ISCAS*\n' + SEP + '\n' + linhas.join('\n') + '\n\nIsca melhor = peixe maior no $pescanoturna e $pescaaltomar.');
    return;
  }
  const qtd = inteiro(args[1], 1, 50) || 1;
  const custo = isca.preco * qtd;
  if (u.moedas < custo) { await dizer(sock, msg, isca.emoji + ' ' + qtd + 'x ' + isca.nome + ' custa *' + custo + ' moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  u.moedas -= custo;
  u.iscas4[tipo] = (u.iscas4[tipo] || 0) + qtd;
  r.save(id, u);
  await dizer(sock, msg, isca.emoji + ' Comprou *' + qtd + 'x ' + isca.nome + '* por ' + custo + ' moedas.\nEstoque: ' + u.iscas4[tipo] + ' • Pesca com $pescanoturna (de noite) ou $pescaaltomar.');
});
function usarMelhorIsca(u) {
  if (!u.iscas4 || typeof u.iscas4 !== 'object') u.iscas4 = { minhoca: 0, camarao: 0, artificial: 0 };
  for (const tipo of ['artificial', 'camarao', 'minhoca']) {
    if ((u.iscas4[tipo] || 0) > 0) { u.iscas4[tipo]--; return ISCAS[tipo]; }
  }
  return null;
}
reg('pescanoturna', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const hora = horaSP();
  if (hora >= 5 && hora < 18) {
    await dizer(sock, msg, '🌙 *PESCA NOTURNA*\n' + SEP + '\nOs peixes da noite só aparecem das *18h às 5h* (agora são ' + hora + 'h).\nDe dia, usa o $pescar normal!');
    return;
  }
  const falta = cdFalta(u, 'pescanoturna', 30 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🌙 Os peixes tão ariscos. Tenta de novo em *' + tempoTxt(falta) + '*.'); return; }
  const isca = usarMelhorIsca(u);
  if (!isca) { await dizer(sock, msg, '🎣 Sem isca! Compra com $iscas (minhoca custa só 8 moedas).'); return; }
  cdMarca(u, 'pescanoturna');
  const peixes = [
    { nome: 'Bagre noturno', emoji: '🐟', preco: 60 },
    { nome: 'Traíra grande', emoji: '🐠', preco: 110 },
    { nome: 'Pintado raro', emoji: '🐡', preco: 220 },
    { nome: 'Peixe-lua dourado', emoji: '🌕', preco: 450 },
  ];
  const sorte = Math.random() + isca.bonus * 0.12;
  const peixe = sorte > 1.25 ? peixes[3] : sorte > 0.95 ? peixes[2] : sorte > 0.55 ? peixes[1] : peixes[0];
  const valor = peixe.preco + Math.floor(Math.random() * 40);
  const res = r.creditar(u, valor);
  const skill = r.ganharHabilidade(u, 'fishing', 12);
  extrato(u, '🌙 Pesca noturna: +' + fmt(res.creditado));
  r.save(id, u);
  r.addXP(id, 12);
  await dizer(sock, msg, '🌙 *PESCA NOTURNA*\n' + SEP + '\n' + isca.emoji + ' Isca: ' + isca.nome + '\n' + peixe.emoji + ' Pescou um *' + peixe.nome + '*!\n💰 Vendido por +' + fmt(res.creditado) + ' moedas • ✨ +12 XP\n🎣 Fishing nível ' + skill.nivel + r.avisoTeto(res));
});
reg('pescaaltomar', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const falta = cdFalta(u, 'pescaaltomar', 2 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '⛵ O barco tá em manutenção. Próxima saída em *' + tempoTxt(falta) + '*.'); return; }
  if (u.moedas < 100) { await dizer(sock, msg, '⛵ Alugar o barco custa *100 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  if ((u.energia || 0) < 15) { await dizer(sock, msg, '😴 Energia baixa pra alto-mar (precisa 15). Recupera com $relaxarcasa.'); return; }
  const isca = usarMelhorIsca(u);
  if (!isca) { await dizer(sock, msg, '🎣 Sem isca! Compra com $iscas antes de embarcar.'); return; }
  cdMarca(u, 'pescaaltomar');
  u.moedas -= 100;
  u.energia -= 15;
  let aviso = '';
  if (Math.random() < 0.2) {
    u.vida = Math.max(1, (u.vida || 100) - 8);
    aviso = '\n🤢 Enjoou no balanço do barco: -8 HP.';
  }
  const peixes = [
    { nome: 'Atum', emoji: '🐟', preco: 280 },
    { nome: 'Dourado do mar', emoji: '🐠', preco: 420 },
    { nome: 'Marlim azul', emoji: '🗡️', preco: 750 },
    { nome: 'Atum gigante lendário', emoji: '👑', preco: 1500 },
  ];
  const sorte = Math.random() + isca.bonus * 0.12;
  const peixe = sorte > 1.3 ? peixes[3] : sorte > 1.0 ? peixes[2] : sorte > 0.6 ? peixes[1] : peixes[0];
  const valor = peixe.preco + Math.floor(Math.random() * 80);
  const res = r.creditar(u, valor);
  const skill = r.ganharHabilidade(u, 'fishing', 20);
  extrato(u, '⛵ Alto-mar: -100 +' + fmt(res.creditado));
  r.save(id, u);
  r.addXP(id, 20);
  await dizer(sock, msg, '⛵ *PESCA EM ALTO-MAR*\n' + SEP + '\n' + isca.emoji + ' Isca: ' + isca.nome + ' • Barco: -100 moedas\n' + peixe.emoji + ' Pescou um *' + peixe.nome + '*!\n💰 Vendido por +' + fmt(res.creditado) + ' moedas • ✨ +20 XP\n🎣 Fishing nível ' + skill.nivel + aviso + r.avisoTeto(res));
});

// ---------- mineração profunda e crafting ----------
reg('prospeccao', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const falta = cdFalta(u, 'prospeccao', 60 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🧭 Você já prospectou a região. Nova prospecção em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'prospeccao');
  const bonus = 1 + Math.floor(Math.random() * 3);
  u.veio4 = { bonus, expira: Date.now() + 6 * 3600000 };
  r.save(id, u);
  await dizer(sock, msg, '🧭 *PROSPECÇÃO FEITA!*\n' + SEP + '\nVocê achou um veio promissor (bônus *+' + bonus + '*)!\n⛏️ Usa na $mineracaoprofunda nas próximas 6h pra achar minério raro.');
});
reg('mineracaoprofunda', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if ((u.level || 1) < 5) { await dizer(sock, msg, '⛏️ Mineração profunda precisa de nível RPG *5* (você tá no ' + (u.level || 1) + ').'); return; }
  const falta = cdFalta(u, 'mineracaoprofunda', 2 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '⛏️ A galeria profunda tá interditada pra inspeção. Volta em *' + tempoTxt(falta) + '*.'); return; }
  if ((u.energia || 0) < 20) { await dizer(sock, msg, '😴 Energia baixa pra descer fundo (precisa 20). Recupera com $relaxarcasa.'); return; }
  cdMarca(u, 'mineracaoprofunda');
  u.energia -= 20;
  const bonus = u.veio4 && u.veio4.expira > Date.now() ? u.veio4.bonus : 0;
  u.veio4 = null;
  let aviso = '';
  if (Math.random() < 0.15) {
    const dano = 15 + Math.floor(Math.random() * 16);
    u.vida = Math.max(1, (u.vida || 100) - dano);
    aviso = '\n🪨 Desabamento parcial! Você saiu machucado: -' + dano + ' HP.';
  }
  const tabela = [['ferro', 30], ['ouro', 26 + bonus * 4], ['esmeralda', 16 + bonus * 4], ['diamante', 8 + bonus * 3], ['cristalinfinito', 1 + bonus]];
  const achados = {};
  const qtd = 3 + bonus;
  for (let i = 0; i < qtd; i++) {
    const total = tabela.reduce((t, x) => t + x[1], 0);
    let sorte = Math.random() * total;
    let escolhido = 'ferro';
    for (const [minerio, peso] of tabela) { sorte -= peso; if (sorte <= 0) { escolhido = minerio; break; } }
    achados[escolhido] = (achados[escolhido] || 0) + 1;
    u.inventario.push(escolhido);
  }
  const skill = r.ganharHabilidade(u, 'mining', 25);
  r.save(id, u);
  r.addXP(id, 25);
  const linhas = Object.entries(achados).map(([m, q]) => {
    const min = r.minerioPorId(m);
    return min.emoji + ' *' + min.nome + '* x' + q + ' (vale ' + fmt(min.precoVenda * q) + ' no $mercador)';
  });
  await dizer(sock, msg, '⛏️ *MINERAÇÃO PROFUNDA*\n' + SEP + '\n' + linhas.join('\n') + aviso + '\n✨ +25 XP • ⛏️ Mining nível ' + skill.nivel + (bonus ? '\n🧭 Veio prospectado usado (bônus +' + bonus + ')' : '\n💡 $prospeccao antes melhora os achados!'));
});
// Receitas novas com materiais que já existem no inventário
function receita(cfg) {
  return async (sock, msg) => {
    const conta = await contaOuAvisa(sock, msg);
    if (!conta) return;
    const { id, u } = conta;
    const faltaCd = cdFalta(u, 'receita_' + cfg.cmd, (cfg.cdMin || 10) * 60000);
    if (faltaCd > 0) { await dizer(sock, msg, cfg.emoji + ' A bancada tá ocupada. De novo em *' + tempoTxt(faltaCd) + '*.'); return; }
    const faltando = Object.entries(cfg.materiais).filter(([m, q]) => !temItem(u, m, q));
    if (faltando.length) {
      const precisa = Object.entries(cfg.materiais).map(([m, q]) => q + 'x ' + nomeItem(m)).join(' + ');
      const tem = Object.entries(cfg.materiais).map(([m]) => nomeItem(m) + ': ' + (u.inventario || []).filter(x => x === m).length).join(' • ');
      await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\nPrecisa: ' + precisa + '\nVocê tem: ' + tem + '\n' + cfg.dica);
      return;
    }
    cdMarca(u, 'receita_' + cfg.cmd);
    for (const [m, q] of Object.entries(cfg.materiais)) tirarItem(u, m, q);
    let resultado;
    if (cfg.item) {
      u.inventario.push(cfg.item);
      resultado = '🎒 Recebeu 1x ' + nomeItem(cfg.item) + ' no inventário!';
    } else {
      const valor = cfg.vende[0] + Math.floor(Math.random() * (cfg.vende[1] - cfg.vende[0] + 1));
      const res = r.creditar(u, valor);
      resultado = '💰 Vendido por +' + fmt(res.creditado) + ' moedas!' + r.avisoTeto(res);
      extrato(u, cfg.emoji + ' ' + cfg.titulo + ': +' + fmt(res.creditado));
    }
    contar(u, 'crafts');
    r.save(id, u);
    r.addXP(id, 12);
    await dizer(sock, msg, cfg.emoji + ' *' + cfg.titulo + '*\n' + SEP + '\n' + cfg.txt + '\n' + resultado + '\n✨ +12 XP');
  };
}
reg('fundir', receita({ cmd: 'fundir', emoji: '🔥', titulo: 'FUNDIÇÃO', materiais: { pedra: 4, carvao: 2 }, item: 'ferro', txt: 'O forno rugiu e a pedra virou metal!', dica: 'Pedra e carvão vêm do $minerar.' }));
reg('fazerantidoto', receita({ cmd: 'fazerantidoto', emoji: '💉', titulo: 'ANTÍDOTO CASEIRO', materiais: { ervamedicinal: 2, cogumelo: 1 }, item: 'antidoto', txt: 'Você macerou as ervas e preparou o antídoto.', dica: 'Erva e cogumelo vêm do $colher e do $jardineiro.' }));
reg('destilarforca', receita({ cmd: 'destilarforca', emoji: '🔥', titulo: 'ELIXIR DE FORÇA', materiais: { cogumelo: 1, flordourada: 1 }, item: 'elixirforca', txt: 'A destilação borbulhou e brilhou!', dica: 'Cogumelo e flor dourada vêm do $colher.' }));
reg('esculpir', receita({ cmd: 'esculpir', emoji: '🗿', titulo: 'ESCULTURA', materiais: { madeira: 2, pedra: 1 }, vende: [60, 180], txt: 'Você esculpiu uma peça única e um colecionador comprou na hora!', dica: 'Madeira vem do $lenhar, pedra do $minerar.' }));
reg('joalheria', receita({ cmd: 'joalheria', emoji: '💍', titulo: 'JOALHERIA', materiais: { ouro: 2, esmeralda: 1 }, item: 'anelsorte', txt: 'Ouro e esmeralda viraram um anel da sorte!', dica: 'Ouro e esmeralda vêm do $minerar e da $mineracaoprofunda.' }));
reg('perfumaria', receita({ cmd: 'perfumaria', emoji: '🌸', titulo: 'PERFUME ARTESANAL', materiais: { flordourada: 1, ervamedicinal: 2 }, vende: [220, 380], txt: 'O perfume ficou irresistível e vendeu rapidinho!', dica: 'Flor dourada e erva vêm do $colher.' }));
reg('lapidar', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const tipo = semAcento(args[0]);
  const pedras = { esmeralda: 260, diamante: 700 };
  if (!pedras[tipo]) {
    await dizer(sock, msg, '💎 *LAPIDAR PEDRA PRECIOSA*\n' + SEP + '\n$lapidar esmeralda ou $lapidar diamante\nSucesso (70%): vende por 1,8x o preço do mercador.\nFalha (30%): a pedra racha e você perde ela. ⚠️');
    return;
  }
  if (!temItem(u, tipo, 1)) { await dizer(sock, msg, '💎 Você não tem ' + nomeItem(tipo) + ' no inventário. Minera com $minerar!'); return; }
  const falta = cdFalta(u, 'lapidar', 20 * 60000);
  if (falta > 0) { await dizer(sock, msg, '💎 A lapidadeira tá ocupada. De novo em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'lapidar');
  tirarItem(u, tipo, 1);
  if (Math.random() < 0.3) {
    r.save(id, u);
    await dizer(sock, msg, '💔 *A PEDRA RACHOU!*\n' + SEP + '\nA ' + nomeItem(tipo) + ' não aguentou a lapidação e virou pó. 😢');
    return;
  }
  const valor = Math.round(pedras[tipo] * 1.8);
  const res = r.creditar(u, valor);
  extrato(u, '💎 Lapidou ' + tipo + ': +' + fmt(res.creditado));
  r.save(id, u);
  await dizer(sock, msg, '💎 *LAPIDAÇÃO PERFEITA!*\n' + SEP + '\nA ' + nomeItem(tipo) + ' virou uma joia deslumbrante!\n💰 Vendida por +' + fmt(res.creditado) + ' moedas (mercador pagaria ' + pedras[tipo] + ')' + r.avisoTeto(res));
});

// ---------- aventura com escolhas ----------
reg('explorarmasmorra', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const ajuda = '🕯️ *MASMORRA COM ESCOLHAS*\n' + SEP + '\n• $explorarmasmorra entrar\n• $explorarmasmorra esquerda | direita | descer\n• $explorarmasmorra sair (coleta o tesouro)\n⚠️ Se sua vida zerar lá dentro, perde o tesouro acumulado!';
  const sub = semAcento(args[0]);
  if (!u.masmorra4) {
    if (sub !== 'entrar' && sub !== 'comecar') { await dizer(sock, msg, ajuda); return; }
    const falta = cdFalta(u, 'masmorra4', 30 * 60000);
    if (falta > 0) { await dizer(sock, msg, '🕯️ A masmorra tá selada se reorganizando. Abre em *' + tempoTxt(falta) + '*.'); return; }
    u.masmorra4 = { andar: 1, tesouro: 0, passos: 0 };
    r.save(id, u);
    await dizer(sock, msg, '🕯️ *VOCÊ ENTROU NA MASMORRA*\n' + SEP + '\nAndar 1 • Tesouro: 0 moedas\nTrês caminhos: $explorarmasmorra esquerda, direita ou descer.\nSair e coletar: $explorarmasmorra sair');
    return;
  }
  const m = u.masmorra4;
  if (sub === 'sair' || sub === 'fugir') {
    const tesouro = m.tesouro;
    u.masmorra4 = null;
    cdMarca(u, 'masmorra4');
    const res = r.creditar(u, tesouro);
    if (tesouro > 0) extrato(u, '🕯️ Masmorra: +' + fmt(res.creditado));
    contar(u, 'masmorras');
    r.save(id, u);
    await dizer(sock, msg, '🌅 *VOCÊ SAIU DA MASMORRA!*\n' + SEP + '\nTesouro coletado: *' + fmt(res.creditado) + ' moedas*' + r.avisoTeto(res));
    return;
  }
  if (!['esquerda', 'direita', 'descer'].includes(sub)) {
    await dizer(sock, msg, '🕯️ *NA MASMORRA* — andar ' + m.andar + ' • tesouro acumulado: ' + fmt(m.tesouro) + ' moedas\n' + ajuda);
    return;
  }
  m.passos += 1;
  if (sub === 'descer') m.andar += 1;
  const risco = Math.min(0.55, 0.25 + m.andar * 0.04);
  const sorte = Math.random();
  let texto;
  if (sorte < risco) {
    const dano = 8 + m.andar * 3 + Math.floor(Math.random() * 10);
    const defesa = Math.min(dano - 1, Math.floor(r.defesaTotal(u) / 3));
    const danoReal = Math.max(1, dano - defesa);
    u.vida = (u.vida || 100) - danoReal;
    texto = sorteia(['🪤 Armadilha de espinhos!', '👹 Um monstro emboscou você!', '🪨 Pedras caíram do teto!']) + '\n🩹 -' + danoReal + ' HP (vida: ' + Math.max(0, u.vida) + '/' + r.vidaMax(u) + ')';
    if (u.vida <= 0) {
      const perdido = m.tesouro;
      u.vida = 1;
      u.masmorra4 = null;
      cdMarca(u, 'masmorra4');
      r.save(id, u);
      await dizer(sock, msg, '💀 *VOCÊ CAIU NA MASMORRA!*\n' + SEP + '\n' + texto + '\nArrastaram você pra fora com 1 HP e o tesouro de *' + fmt(perdido) + ' moedas* ficou lá dentro. 😢\nCura com $curar e tenta de novo em 30 min.');
      return;
    }
  } else if (sorte < risco + 0.45) {
    const ganho = 40 + m.andar * 25 + Math.floor(Math.random() * 60);
    m.tesouro += ganho;
    texto = sorteia(['💰 Baú escondido atrás da parede falsa!', '✨ Um altar com moedas antigas!', '🎒 Mochila de um aventureiro perdido (ele não vai precisar)']) + '\n+' + ganho + ' moedas no tesouro (total ' + fmt(m.tesouro) + ')';
  } else {
    texto = sorteia(['🌫️ Corredor vazio e ecoando...', '🕸️ Só teia de aranha e poeira.', '🔦 Você achou marcas de quem passou antes, mas nada de valor.']);
  }
  r.save(id, u);
  await dizer(sock, msg, '🕯️ *ANDAR ' + m.andar + '* (passo ' + m.passos + ')\n' + SEP + '\n' + texto + '\n\nContinua: esquerda | direita | descer (mais risco, mais tesouro)\nColeta e sai: $explorarmasmorra sair');
});
reg('torreinfinita', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.torre4 || typeof u.torre4 !== 'object') u.torre4 = { andar: 0, recorde: 0 };
  const falta = cdFalta(u, 'torreinfinita', 10 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🗼 Você tá recuperando o fôlego da torre. Próximo andar em *' + tempoTxt(falta) + '*.\nRecorde: andar ' + u.torre4.recorde); return; }
  cdMarca(u, 'torreinfinita');
  const andar = u.torre4.andar + 1;
  const poderInimigo = 30 + andar * 22;
  const meuPoder = r.poderTotal(u) + Math.random() * 60;
  const inimigos = ['👺 Goblin', '👹 Orc', '🌑 Cavaleiro sombrio', '🐍 Hidra jovem', '🧙 Mago renegado', '🐉 Dragão filhote', '💀 Ceifador'];
  const inimigo = inimigos[Math.min(inimigos.length - 1, Math.floor(andar / 3))];
  if (meuPoder >= poderInimigo) {
    u.torre4.andar = andar;
    u.torre4.recorde = Math.max(u.torre4.recorde, andar);
    const premio = 50 + andar * 30;
    const res = r.creditar(u, premio);
    const dano = Math.max(1, Math.floor(andar * 1.5));
    u.vida = Math.max(1, (u.vida || 100) - dano);
    extrato(u, '🗼 Torre andar ' + andar + ': +' + fmt(res.creditado));
    r.save(id, u);
    r.addXP(id, 15);
    await dizer(sock, msg, '🗼 *TORRE INFINITA — ANDAR ' + andar + '*\n' + SEP + '\n' + inimigo + ' derrotado!\n💰 +' + fmt(res.creditado) + ' moedas • ✨ +15 XP • 🩹 -' + dano + ' HP\nRecorde: andar ' + u.torre4.recorde + ' • Próximo andar em 10 min (fica mais difícil!)' + r.avisoTeto(res));
  } else {
    const recorde = u.torre4.recorde;
    u.torre4.andar = 0;
    const dano = 10 + andar * 2;
    u.vida = Math.max(1, (u.vida || 100) - dano);
    r.save(id, u);
    await dizer(sock, msg, '🗼 *TORRE INFINITA — ANDAR ' + andar + '*\n' + SEP + '\n' + inimigo + ' foi forte demais dessa vez! 💥\n🩹 -' + dano + ' HP • Você volta pro térreo (recorde: andar ' + recorde + ')\n💡 Melhora equipamento na $loja e tenta de novo em 10 min.');
  }
});
reg('arenaturnos', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const alvo = await alvoMarcado(sock, msg);
  if (!alvo) { await dizer(sock, msg, '⚔️ *ARENA POR TURNOS*\n' + SEP + '\n$arenaturnos @pessoa [aposta em moedas]\nBatalha turno a turno com seu dano/defesa reais. Aposta opcional: vencedor leva o pote menos 5% de taxa.'); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Lutar contra si mesmo não vale!'); return; }
  if (!alvo.u) { await dizer(sock, msg, '😅 Essa pessoa ainda não tem conta.', [alvo.mencao]); return; }
  const aposta = inteiro(argsSemMencao(args)[0], 0, 100000) || 0;
  if (aposta > 0 && (u.moedas < aposta || alvo.u.moedas < aposta)) {
    await dizer(sock, msg, '💰 Aposta de ' + fmt(aposta) + ' moedas: os dois precisam ter esse saldo na carteira.', [alvo.mencao]);
    return;
  }
  const falta = cdFalta(u, 'arenaturnos', 15 * 60000);
  if (falta > 0) { await dizer(sock, msg, '⚔️ Você tá se recuperando da arena. De novo em *' + tempoTxt(falta) + '*.'); return; }
  cdMarca(u, 'arenaturnos');
  const outro = alvo.u;
  let hp1 = r.vidaMax(u), hp2 = r.vidaMax(outro);
  const log = [];
  const atacar = (atacante, defensor, nomeAtk, nomeDef) => {
    if (Math.random() * 100 < r.esquivaTotal(defensor)) return '💨 ' + nomeDef + ' esquivou do golpe de ' + nomeAtk + '!';
    let dano = Math.max(1, Math.round(r.danoTotal(atacante) * (0.7 + Math.random() * 0.6) - r.defesaTotal(defensor) * 0.4));
    let crit = '';
    if (Math.random() * 100 < r.criticoTotal(atacante)) { dano = Math.round(dano * 1.8); crit = ' 💥 CRÍTICO!'; }
    return { dano, txt: '⚔️ ' + nomeAtk + ' acertou ' + dano + ' de dano em ' + nomeDef + crit };
  };
  for (let turno = 1; turno <= 10 && hp1 > 0 && hp2 > 0; turno++) {
    const a1 = atacar(u, outro, 'Você', alvo.texto);
    if (a1.dano) hp2 -= a1.dano;
    log.push(a1.txt || a1);
    if (hp2 <= 0) break;
    const a2 = atacar(outro, u, alvo.texto, 'você');
    if (a2.dano) hp1 -= a2.dano;
    log.push(a2.txt || a2);
  }
  const venci = hp2 <= 0 || (hp1 > 0 && hp1 / r.vidaMax(u) >= hp2 / r.vidaMax(outro));
  let textoAposta = '';
  if (aposta > 0) {
    // Pote conservado: debita os dois, credita vencedor (taxa 5% queimada);
    // se o teto barrar parte, o resto volta pro perdedor.
    u.moedas -= aposta;
    outro.moedas -= aposta;
    const premio = Math.floor(aposta * 2 * 0.95);
    const vencedor = venci ? u : outro;
    const perdedor = venci ? outro : u;
    const res = r.creditar(vencedor, premio);
    const sobra = premio - res.creditado;
    if (sobra > 0) r.creditar(perdedor, sobra);
    textoAposta = '\n💰 Aposta: vencedor levou *' + fmt(res.creditado) + ' moedas* (taxa da arena: ' + fmt(aposta * 2 - premio) + ')';
    extrato(u, '⚔️ Arena turnos: ' + (venci ? '+' : '-') + fmt(venci ? res.creditado - aposta : aposta));
  }
  if (venci) contar(u, 'arenaVencidas');
  r.save(id, u);
  r.save(alvo.id, outro);
  if (venci) r.addXP(id, 15);
  await dizer(sock, msg, '⚔️ *ARENA POR TURNOS*\n' + SEP + '\nVocê (❤️ ' + r.vidaMax(u) + ') x ' + alvo.texto + ' (❤️ ' + r.vidaMax(outro) + ')\n' + log.slice(0, 10).join('\n') + '\n\n' + (venci ? '🏆 *Você venceu!*' : '🏆 *' + alvo.texto + ' venceu!*') + textoAposta, [alvo.mencao]);
});
reg('acampamento', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const falta = cdFalta(u, 'acampamento', 2 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '🏕️ Você acabou de desmontar o acampamento. De novo em *' + tempoTxt(falta) + '*.'); return; }
  let custoTxt;
  if (temItem(u, 'madeira', 2)) {
    tirarItem(u, 'madeira', 2);
    custoTxt = '🪵 Usou 2x madeira pra fogueira';
  } else if (u.moedas >= 30) {
    u.moedas -= 30;
    custoTxt = '💰 -30 moedas de lenha e mantimentos';
  } else {
    await dizer(sock, msg, '🏕️ Acampar precisa de 2x madeira ($lenhar) ou 30 moedas.');
    return;
  }
  cdMarca(u, 'acampamento');
  const vidaAntes = u.vida || 100;
  const energiaAntes = u.energia || 0;
  u.vida = Math.min(r.vidaMax(u), vidaAntes + 40);
  u.energia = Math.min(100, energiaAntes + 35);
  let extra = '';
  if (Math.random() < 0.3) {
    u.inventario.push('ervamedicinal');
    extra = '\n🌿 Achou erva medicinal ao redor do acampamento!';
  }
  r.save(id, u);
  await dizer(sock, msg, '🏕️ *ACAMPAMENTO MONTADO*\n' + SEP + '\n' + custoTxt + '\n❤️ Vida: ' + vidaAntes + ' → *' + u.vida + '/' + r.vidaMax(u) + '*\n⚡ Energia: ' + energiaAntes + ' → *' + u.energia + '/100*' + extra);
});

// ---------- clã (integra cla.json existente; banco/missão próprios) ----------
function lerClas() {
  const d = db.read('cla.json', {});
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
function claDe(u) {
  if (!u.cla) return null;
  const clas = lerClas();
  return clas[u.cla] ? { nome: u.cla, cla: clas[u.cla], clas } : null;
}
function dadosCla(f, nome) {
  if (!f.clas[nome] || typeof f.clas[nome] !== 'object') f.clas[nome] = { banco: 0, emblema: '🏰', lema: '', missao: null, ultimaGuerra: 0 };
  return f.clas[nome];
}
async function semCla(sock, msg) {
  await dizer(sock, msg, '🏰 Você não tá em nenhum clã.\nCria com $clan criar <nome> ou entra com $clan entrar <nome> (lista: $clan lista)');
}
reg('bancocla', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = claDe(u);
  if (!meu) return semCla(sock, msg);
  const f = lerF();
  const dados = dadosCla(f, meu.nome);
  const sub = semAcento(args[0]);
  const valor = inteiro(args[1], 1, 10000000);
  if (sub === 'depositar' || sub === 'dep') {
    if (!valor) { await dizer(sock, msg, '🏦 *BANCO DO CLÃ ' + meu.nome + '*\n' + SEP + '\nSaldo do clã: *' + fmt(dados.banco) + ' moedas*\nDepositar: $bancocla depositar <valor>\nSacar (só líder): $bancocla sacar <valor>'); return; }
    if (u.moedas < valor) { await dizer(sock, msg, '💰 Você só tem ' + fmt(u.moedas) + ' moedas na carteira.'); return; }
    u.moedas -= valor;
    dados.banco += valor;
    extrato(u, '🏦 Depósito clã: -' + fmt(valor));
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, '🏦 Depositou *' + fmt(valor) + ' moedas* no banco do clã *' + meu.nome + '*!\nSaldo do clã: *' + fmt(dados.banco) + '*');
    return;
  }
  if (sub === 'sacar') {
    if (meu.cla.lider !== id) { await dizer(sock, msg, '👑 Só o líder do clã pode sacar do banco. Depositar, todo membro pode!'); return; }
    if (!valor) { await dizer(sock, msg, '🏦 Sacar: $bancocla sacar <valor> (saldo do clã: ' + fmt(dados.banco) + ')'); return; }
    if (dados.banco < valor) { await dizer(sock, msg, '🏦 O banco do clã só tem ' + fmt(dados.banco) + ' moedas.'); return; }
    // Credita respeitando o teto; só sai do banco o que coube.
    const res = r.creditar(u, valor);
    dados.banco -= res.creditado;
    extrato(u, '🏦 Saque clã: +' + fmt(res.creditado));
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, '🏦 Sacou *' + fmt(res.creditado) + ' moedas* do banco do clã.\nSaldo do clã: *' + fmt(dados.banco) + '*' + r.avisoTeto(res));
    return;
  }
  await dizer(sock, msg, '🏦 *BANCO DO CLÃ ' + meu.nome.toUpperCase() + '*\n' + SEP + '\nSaldo: *' + fmt(dados.banco) + ' moedas*\nMembros: ' + meu.cla.membros.length + '\n\nDepositar: $bancocla depositar <valor>\nSacar (só líder): $bancocla sacar <valor>');
});
reg('missoescla', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = claDe(u);
  if (!meu) return semCla(sock, msg);
  const f = lerF();
  const dados = dadosCla(f, meu.nome);
  const semana = hojeSP().slice(0, 4) + '-S' + Math.ceil((new Date(hojeSP()).getDate()) / 7) + '-' + hojeSP().slice(5, 7);
  if (!dados.missao || dados.missao.semana !== semana) {
    const materiais = ['ferro', 'ouro', 'madeira', 'ervamedicinal', 'carvao'];
    const material = materiais[Math.floor(semente(meu.nome + semana) * materiais.length)];
    dados.missao = { semana, material, meta: 10 + meu.cla.membros.length * 5, progresso: 0, resgatados: [] };
    salvarF(f);
  }
  const m = dados.missao;
  const sub = semAcento(args[0]);
  if (sub === 'contribuir' || sub === 'entregar') {
    const qtd = inteiro(args[1], 1, 100) || 1;
    if (m.progresso >= m.meta) { await dizer(sock, msg, '🏰 A missão da semana já foi concluída! Resgata seu prêmio: $missoescla resgatar'); return; }
    if (!temItem(u, m.material, qtd)) { await dizer(sock, msg, '🏰 Você não tem ' + qtd + 'x ' + nomeItem(m.material) + ' no inventário (tem ' + (u.inventario || []).filter(x => x === m.material).length + ').'); return; }
    tirarItem(u, m.material, qtd);
    m.progresso = Math.min(m.meta, m.progresso + qtd);
    r.save(id, u);
    salvarF(f);
    const pct = Math.round(m.progresso / m.meta * 100);
    await dizer(sock, msg, '🏰 *CONTRIBUIÇÃO PRO CLÃ!*\n' + SEP + '\nEntregou ' + qtd + 'x ' + nomeItem(m.material) + '\n' + barra(pct) + ' ' + m.progresso + '/' + m.meta + (m.progresso >= m.meta ? '\n🎉 *MISSÃO CONCLUÍDA!* Todo membro resgata 300 moedas: $missoescla resgatar' : ''));
    return;
  }
  if (sub === 'resgatar') {
    if (m.progresso < m.meta) { await dizer(sock, msg, '🏰 A missão ainda não acabou (' + m.progresso + '/' + m.meta + '). Contribui com $missoescla contribuir <qtd>'); return; }
    if (m.resgatados.includes(id)) { await dizer(sock, msg, '🏰 Você já resgatou o prêmio dessa semana.'); return; }
    m.resgatados.push(id);
    const res = r.creditar(u, 300);
    extrato(u, '🏰 Missão do clã: +' + fmt(res.creditado));
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, '🎉 *PRÊMIO DA MISSÃO DO CLÃ!*\n💰 +' + fmt(res.creditado) + ' moedas' + r.avisoTeto(res));
    return;
  }
  const pct = Math.round(m.progresso / m.meta * 100);
  await dizer(sock, msg, '🏰 *MISSÃO SEMANAL DO CLÃ ' + meu.nome.toUpperCase() + '*\n' + SEP + '\nEntregar ' + nomeItem(m.material) + ' pro clã\n' + barra(pct) + ' ' + m.progresso + '/' + m.meta + '\n\nContribuir: $missoescla contribuir <quantidade>\nPrêmio ao concluir: 300 moedas pra cada membro');
});
reg('guerradeclas', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = claDe(u);
  if (!meu) return semCla(sock, msg);
  if (meu.cla.lider !== id) { await dizer(sock, msg, '👑 Só o líder pode declarar guerra de clãs.'); return; }
  const nomeAlvo = args.join(' ').trim();
  if (!nomeAlvo) { await dizer(sock, msg, '⚔️ *GUERRA DE CLÃS*\n' + SEP + '\n$guerradeclas <nome do clã rival>\nVencedor leva 10% do banco do perdedor. Cooldown de 24h pros dois clãs.\nVê os clãs: $rankingclas'); return; }
  if (semAcento(nomeAlvo) === semAcento(meu.nome)) { await dizer(sock, msg, '😅 Declarar guerra contra o próprio clã não vale!'); return; }
  const clas = lerClas();
  const nomeReal = Object.keys(clas).find(n => semAcento(n) === semAcento(nomeAlvo));
  if (!nomeReal) { await dizer(sock, msg, '🏰 Clã *' + nomeAlvo + '* não encontrado. Vê a lista: $clan lista'); return; }
  const f = lerF();
  const dadosMeu = dadosCla(f, meu.nome);
  const dadosAlvo = dadosCla(f, nomeReal);
  const agora = Date.now();
  if (agora - (dadosMeu.ultimaGuerra || 0) < 24 * 3600000 || agora - (dadosAlvo.ultimaGuerra || 0) < 24 * 3600000) {
    await dizer(sock, msg, '⚔️ Um dos clãs ainda tá se recuperando da última guerra (cooldown de 24h).');
    return;
  }
  const poderCla = (cla) => cla.membros.reduce((t, membroId) => {
    const contaMembro = r.get(membroId);
    return t + (contaMembro ? r.poderTotal(contaMembro) : 10);
  }, 0) * (0.85 + Math.random() * 0.3);
  const meuPoder = poderCla(meu.cla);
  const poderAlvo = poderCla(clas[nomeReal]);
  dadosMeu.ultimaGuerra = agora;
  dadosAlvo.ultimaGuerra = agora;
  const venci = meuPoder >= poderAlvo;
  let saque = 0;
  if (venci) {
    saque = Math.floor((dadosAlvo.banco || 0) * 0.1);
    dadosAlvo.banco -= saque;
    dadosMeu.banco += saque;
  } else {
    saque = Math.floor((dadosMeu.banco || 0) * 0.1);
    dadosMeu.banco -= saque;
    dadosAlvo.banco += saque;
  }
  salvarF(f);
  await dizer(sock, msg, '⚔️ *GUERRA DE CLÃS!*\n' + SEP + '\n🏰 *' + meu.nome + '* (poder ' + Math.round(meuPoder) + ') x 🏰 *' + nomeReal + '* (poder ' + Math.round(poderAlvo) + ')\n\n'
    + (venci ? '🏆 *' + meu.nome + ' venceu!* Saqueou ' + fmt(saque) + ' moedas do banco rival.' : '💥 *' + nomeReal + ' venceu!* Eles saquearam ' + fmt(saque) + ' moedas do seu banco.'));
});
reg('rankingclas', async (sock, msg) => {
  const clas = lerClas();
  const nomes = Object.keys(clas);
  if (!nomes.length) { await dizer(sock, msg, '🏰 Ainda não tem nenhum clã. Cria o seu: $clan criar <nome>'); return; }
  const f = lerF();
  const lista = nomes.map(nome => {
    const cla = clas[nome];
    const dados = f.clas[nome] || {};
    const poder = cla.membros.reduce((t, membroId) => {
      const c = r.get(membroId);
      return t + (c ? r.poderTotal(c) : 10);
    }, 0);
    return { nome, membros: cla.membros.length, banco: dados.banco || 0, poder, emblema: dados.emblema || '🏰' };
  }).sort((a, b) => b.poder - a.poder);
  const linhas = lista.slice(0, 10).map((c, i) => (i + 1) + '. ' + c.emblema + ' *' + c.nome + '* — ⚔️ poder ' + fmt(c.poder) + ' • 👥 ' + c.membros + ' • 🏦 ' + fmt(c.banco));
  await dizer(sock, msg, '🏆 *RANKING DE CLÃS*\n' + SEP + '\n' + linhas.join('\n'));
});
reg('recrutamentocla', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { u } = conta;
  const meu = claDe(u);
  if (!meu) return semCla(sock, msg);
  const f = lerF();
  const dados = dadosCla(f, meu.nome);
  await dizer(sock, msg, '📣 *RECRUTAMENTO ABERTO!*\n' + SEP + '\n' + (dados.emblema || '🏰') + ' *Clã ' + meu.nome + '* tá recrutando!\n'
    + (dados.lema ? '💬 “' + dados.lema + '”\n' : '')
    + '👥 Membros: ' + meu.cla.membros.length + ' • 🏦 Banco: ' + fmt(dados.banco) + ' moedas\n'
    + '🎯 Missão semanal, guerra de clãs e banco coletivo!\n\nEntra com: $clan entrar ' + meu.nome);
});
reg('emblemacla', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const meu = claDe(u);
  if (!meu) return semCla(sock, msg);
  const f = lerF();
  const dados = dadosCla(f, meu.nome);
  if (!args.length) {
    await dizer(sock, msg, '🏰 *CLÃ ' + meu.nome.toUpperCase() + '*\n' + SEP + '\nEmblema: ' + (dados.emblema || '🏰') + (dados.lema ? '\nLema: “' + dados.lema + '”' : '') + '\n\nLíder muda com: $emblemacla <emoji> <lema>');
    return;
  }
  if (meu.cla.lider !== id) { await dizer(sock, msg, '👑 Só o líder muda emblema e lema do clã.'); return; }
  dados.emblema = args[0].slice(0, 4);
  dados.lema = args.slice(1).join(' ').trim().slice(0, 80);
  salvarF(f);
  await dizer(sock, msg, '🏰 Emblema do clã atualizado: ' + dados.emblema + (dados.lema ? ' “' + dados.lema + '”' : ''));
});

// ---------- economia ----------
reg('vaquinha', async (sock, msg, args) => {
  if (!(await soGrupo(sock, msg, 'vaquinha'))) return;
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const chat = msg.key.remoteJid;
  const ajuda = '🐄 *VAQUINHA DO GRUPO* (moedas do RPG)\n' + SEP + '\n• $vaquinha criar <meta> <pra quê>\n• $vaquinha contribuir <valor>\n• $vaquinha status\n• $vaquinha cancelar (quem criou; devolve tudo)';
  const f = lerF();
  const v = f.vaquinhas[chat];
  const sub = semAcento(args[0]);
  if (sub === 'criar' || sub === 'nova') {
    if (v && v.status === 'aberta') { await dizer(sock, msg, '🐄 Já tem vaquinha aberta: *' + v.titulo + '* (' + fmt(v.arrecadado) + '/' + fmt(v.meta) + ').'); return; }
    const meta = inteiro(args[1], 50, 1000000);
    const titulo = args.slice(2).join(' ').trim().slice(0, 80);
    if (!meta || !titulo) { await dizer(sock, msg, ajuda); return; }
    f.vaquinhas[chat] = { criadorId: id, criadorNome: u.nome || nomeDe(msg), meta, titulo, arrecadado: 0, contribuicoes: [], status: 'aberta', criadoEm: Date.now() };
    salvarF(f);
    await dizer(sock, msg, '🐄 *VAQUINHA CRIADA!*\n' + SEP + '\n🎯 ' + titulo + '\nMeta: *' + fmt(meta) + ' moedas*\nContribui: $vaquinha contribuir <valor>');
    return;
  }
  if (!v || v.status !== 'aberta') { await dizer(sock, msg, ajuda); return; }
  if (sub === 'contribuir' || sub === 'doar') {
    const valor = inteiro(args[1], 1, 1000000);
    if (!valor) { await dizer(sock, msg, ajuda); return; }
    if (u.moedas < valor) { await dizer(sock, msg, '💰 Você só tem ' + fmt(u.moedas) + ' moedas na carteira.'); return; }
    u.moedas -= valor;
    v.arrecadado += valor;
    v.contribuicoes.push({ id, nome: u.nome || nomeDe(msg), valor });
    extrato(u, '🐄 Vaquinha: -' + fmt(valor));
    let texto = '🐄 Você contribuiu *' + fmt(valor) + ' moedas*!\n' + barra(Math.round(v.arrecadado / v.meta * 100)) + ' ' + fmt(v.arrecadado) + '/' + fmt(v.meta);
    if (v.arrecadado >= v.meta) {
      // Meta batida: criador recebe o pote (respeitando o teto dele;
      // o que não couber fica guardado pra resgatar depois).
      const criador = r.get(v.criadorId);
      let entregue = 0;
      if (criador) {
        const res = r.creditar(criador, v.arrecadado);
        entregue = res.creditado;
        r.save(v.criadorId, criador);
      }
      v.status = 'concluida';
      v.restante = v.arrecadado - entregue;
      texto += '\n\n🎉 *META BATIDA!* ' + fmt(entregue) + ' moedas entregues pra ' + v.criadorNome + '!' + (v.restante > 0 ? '\n🏦 ' + fmt(v.restante) + ' ficaram guardadas (teto de saldo) — criador resgata com $vaquinha resgatar.' : '');
    }
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, texto);
    return;
  }
  if (sub === 'resgatar') {
    const atual = f.vaquinhas[chat];
    if (!atual || atual.status !== 'concluida' || !(atual.restante > 0)) { await dizer(sock, msg, '🐄 Nada pra resgatar aqui.'); return; }
    if (atual.criadorId !== id) { await dizer(sock, msg, '😅 Só quem criou a vaquinha resgata o restante.'); return; }
    const res = r.creditar(u, atual.restante);
    atual.restante -= res.creditado;
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, '🐄 Resgatou *' + fmt(res.creditado) + ' moedas* da vaquinha!' + (atual.restante > 0 ? '\nAinda restam ' + fmt(atual.restante) + ' (teto de saldo).' : ''));
    return;
  }
  if (sub === 'cancelar') {
    if (v.criadorId !== id) { await dizer(sock, msg, '😅 Só quem criou pode cancelar a vaquinha.'); return; }
    let devolvido = 0;
    for (const c of v.contribuicoes) {
      const pessoa = r.get(c.id);
      if (!pessoa) continue;
      const res = r.creditar(pessoa, c.valor);
      devolvido += res.creditado;
      r.save(c.id, pessoa);
    }
    const titulo = v.titulo;
    delete f.vaquinhas[chat];
    salvarF(f);
    await dizer(sock, msg, '🐄 Vaquinha *' + titulo + '* cancelada. Devolvi ' + fmt(devolvido) + ' moedas pros contribuintes.');
    return;
  }
  const top = v.contribuicoes.slice().sort((a, b) => b.valor - a.valor).slice(0, 5);
  await dizer(sock, msg, '🐄 *VAQUINHA: ' + v.titulo.toUpperCase() + '*\n' + SEP + '\n' + barra(Math.round(v.arrecadado / v.meta * 100)) + ' ' + fmt(v.arrecadado) + '/' + fmt(v.meta) + ' moedas\nCriada por ' + v.criadorNome
    + (top.length ? '\n\n🏅 Maiores contribuições:\n' + top.map(c => '• ' + c.nome + ': ' + fmt(c.valor)).join('\n') : '')
    + '\n\nContribui: $vaquinha contribuir <valor>');
});
// Preço do dia dos materiais (varia todo dia, igual pra todo mundo)
function precoDoDia(materialId) {
  const min = r.minerioPorId(materialId);
  if (!min) return 0;
  const variacao = 0.7 + semente(materialId + hojeSP()) * 0.9; // 0,7x a 1,6x
  return Math.max(1, Math.round(min.precoVenda * variacao));
}
reg('precosmercado', async (sock, msg) => {
  const linhas = r.MINERIOS.map(min => {
    const hoje = precoDoDia(min.id);
    const pct = Math.round((hoje / min.precoVenda - 1) * 100);
    const seta = pct > 10 ? '📈' : pct < -10 ? '📉' : '➡️';
    return min.emoji + ' *' + min.nome + '* — ' + hoje + ' moedas ' + seta + ' (' + (pct >= 0 ? '+' : '') + pct + '% vs mercador)';
  });
  await dizer(sock, msg, '📊 *PREÇOS DO MERCADO HOJE*\n' + SEP + '\n' + linhas.join('\n') + '\n\nVende pelo preço do dia com $feirante vender <material> [qtd|tudo]\nOs preços mudam todo dia!');
});
reg('feirante', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const ajuda = '🧺 *FEIRANTE*\n' + SEP + '\nVende materiais pelo preço do dia (vê em $precosmercado):\n$feirante vender <material> [quantidade|tudo]';
  const sub = semAcento(args[0]);
  if (sub !== 'vender' || !args[1]) { await dizer(sock, msg, ajuda); return; }
  const resto = args.slice(1);
  const ultimo = semAcento(resto[resto.length - 1]);
  let qtdPedida = null;
  let nomeMaterial = resto.join(' ');
  if (ultimo === 'tudo' || /^\d+$/.test(ultimo)) {
    qtdPedida = ultimo === 'tudo' ? Infinity : inteiro(ultimo, 1, 10000);
    nomeMaterial = resto.slice(0, -1).join(' ');
  }
  const min = r.acharMinerio(nomeMaterial);
  if (!min) { await dizer(sock, msg, '🧺 Material não encontrado. Vê os preços: $precosmercado'); return; }
  const tem = (u.inventario || []).filter(x => x === min.id).length;
  if (!tem) { await dizer(sock, msg, '🧺 Você não tem ' + min.emoji + ' ' + min.nome + ' pra vender.'); return; }
  const qtd = Math.min(tem, qtdPedida || 1);
  tirarItem(u, min.id, qtd);
  const preco = precoDoDia(min.id);
  const res = r.creditar(u, preco * qtd);
  extrato(u, '🧺 Feirante ' + min.nome + ' x' + qtd + ': +' + fmt(res.creditado));
  r.save(id, u);
  await dizer(sock, msg, '🧺 *VENDA NA FEIRA!*\n' + SEP + '\n' + min.emoji + ' ' + min.nome + ' x' + qtd + ' a ' + preco + ' moedas (preço de hoje)\n💰 +' + fmt(res.creditado) + ' moedas' + (preco > min.precoVenda ? '\n📈 Melhor que o mercador (' + min.precoVenda + ')!' : '') + r.avisoTeto(res));
});
// Oferta de venda com custódia (item fica guardado até vender/cancelar)
reg('ofertavenda', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const ajuda = '🏷️ *OFERTA DE VENDA*\n' + SEP + '\n• $ofertavenda @pessoa <item> <preço> (item fica em custódia)\n• $ofertavenda lista\n• $ofertavenda cancelar <número>\nQuem recebe aceita com $aceitaroferta <número>';
  const sub = semAcento(args[0]);
  const f = lerF();
  // Expira ofertas velhas devolvendo o item
  const agora = Date.now();
  let mudou = false;
  f.ofertas = f.ofertas.filter(o => {
    if (o.expira > agora) return true;
    const vendedor = r.get(o.vendedorId);
    if (vendedor) { vendedor.inventario.push(o.item); r.save(o.vendedorId, vendedor); }
    mudou = true;
    return false;
  });
  if (mudou) salvarF(f);
  if (sub === 'lista' || sub === 'minhas') {
    const minhas = f.ofertas.filter(o => o.vendedorId === id || o.compradorId === id);
    if (!minhas.length) { await dizer(sock, msg, '🏷️ Nenhuma oferta sua aberta.\n' + ajuda); return; }
    const linhas = minhas.map(o => '#' + o.numero + ' ' + nomeItem(o.item) + ' por *' + fmt(o.preco) + ' moedas* (' + (o.vendedorId === id ? 'você vende pra ' + o.compradorNome : o.vendedorNome + ' vende pra você') + ')');
    await dizer(sock, msg, '🏷️ *SUAS OFERTAS*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  if (sub === 'cancelar') {
    const numero = inteiro(args[1], 1, 999999);
    const idx = f.ofertas.findIndex(o => o.numero === numero && o.vendedorId === id);
    if (idx === -1) { await dizer(sock, msg, '🏷️ Oferta não encontrada (ou não é sua). Vê: $ofertavenda lista'); return; }
    const [oferta] = f.ofertas.splice(idx, 1);
    u.inventario.push(oferta.item);
    r.save(id, u);
    salvarF(f);
    await dizer(sock, msg, '🏷️ Oferta #' + numero + ' cancelada. ' + nomeItem(oferta.item) + ' voltou pro seu inventário.');
    return;
  }
  const alvo = await alvoMarcado(sock, msg);
  const resto = argsSemMencao(args);
  const preco = inteiro(resto[resto.length - 1], 1, 1000000);
  const itemId = acharQualquerItem(resto.slice(0, -1).join(' '));
  if (!alvo || !preco || !itemId) { await dizer(sock, msg, ajuda); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Vender pra si mesmo não vale!'); return; }
  if (!alvo.u) { await dizer(sock, msg, '😅 Essa pessoa ainda não tem conta.', [alvo.mencao]); return; }
  if (!temItem(u, itemId, 1)) { await dizer(sock, msg, '🎒 Você não tem ' + nomeItem(itemId) + ' no inventário.'); return; }
  tirarItem(u, itemId, 1);
  const numero = (f.ofertas.reduce((t, o) => Math.max(t, o.numero), 0) + 1);
  f.ofertas.push({ numero, vendedorId: id, vendedorNome: u.nome || nomeDe(msg), compradorId: alvo.id, compradorNome: alvo.u.nome || 'Alguém', item: itemId, preco, expira: agora + 48 * 3600000 });
  r.save(id, u);
  salvarF(f);
  await dizer(sock, msg, '🏷️ *OFERTA CRIADA!* (#' + numero + ')\n' + SEP + '\n' + alvo.texto + ', ' + (u.nome || nomeDe(msg)) + ' quer te vender ' + nomeItem(itemId) + ' por *' + fmt(preco) + ' moedas*.\nAceita com: $aceitaroferta ' + numero + '\n⏳ Vale por 48h (item guardado em custódia).', [alvo.mencao]);
});
reg('aceitaroferta', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const numero = inteiro(args[0], 1, 999999);
  if (!numero) { await dizer(sock, msg, '🏷️ *ACEITAR OFERTA*\n' + SEP + '\n$aceitaroferta <número da oferta>\nVê suas ofertas: $ofertavenda lista'); return; }
  const f = lerF();
  const idx = f.ofertas.findIndex(o => o.numero === numero);
  if (idx === -1) { await dizer(sock, msg, '🏷️ Oferta #' + numero + ' não existe ou expirou.'); return; }
  const oferta = f.ofertas[idx];
  if (oferta.compradorId !== id) { await dizer(sock, msg, '😅 Essa oferta não é pra você.'); return; }
  if (oferta.expira <= Date.now()) { await dizer(sock, msg, '⏰ Essa oferta expirou. O item voltou pro vendedor.'); return; }
  if (u.moedas < oferta.preco) { await dizer(sock, msg, '💰 Você precisa de ' + fmt(oferta.preco) + ' moedas (tem ' + fmt(u.moedas) + ').'); return; }
  const vendedor = r.get(oferta.vendedorId);
  if (!vendedor) { await dizer(sock, msg, '😅 Conta do vendedor não encontrada.'); return; }
  // Troca atômica: só conclui se o preço inteiro couber no teto do vendedor
  const res = r.creditar(vendedor, oferta.preco);
  if (res.creditado < oferta.preco) {
    await dizer(sock, msg, '🏦 O vendedor tá no teto de saldo e não cabe o pagamento agora. Tenta mais tarde.');
    return;
  }
  u.moedas -= oferta.preco;
  u.inventario.push(oferta.item);
  extrato(u, '🏷️ Comprou ' + oferta.item + ': -' + fmt(oferta.preco));
  extrato(vendedor, '🏷️ Vendeu ' + oferta.item + ': +' + fmt(oferta.preco));
  f.ofertas.splice(idx, 1);
  r.save(id, u);
  r.save(oferta.vendedorId, vendedor);
  salvarF(f);
  await dizer(sock, msg, '🤝 *NEGÓCIO FECHADO!*\n' + SEP + '\nVocê comprou ' + nomeItem(oferta.item) + ' de ' + oferta.vendedorNome + ' por *' + fmt(oferta.preco) + ' moedas*.\n🎒 Item já tá no seu inventário!');
});
// Ações de empresas fictícias (preço muda todo dia)
const EMPRESAS = {
  m4tech: { emoji: '💻', nome: 'M4 Tech', base: 120 },
  pizzaria: { emoji: '🍕', nome: 'Pizzaria do Bairro', base: 45 },
  mineradora: { emoji: '⛏️', nome: 'Mineradora Cristal', base: 300 },
  fazenda: { emoji: '🚜', nome: 'Fazenda Boa Terra', base: 80 },
};
function precoAcao(chave) {
  const emp = EMPRESAS[chave];
  const variacao = 0.6 + semente('acao' + chave + hojeSP()) * 1.0; // 0,6x a 1,6x
  return Math.max(1, Math.round(emp.base * variacao));
}
reg('acoesempresa', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.acoes4 || typeof u.acoes4 !== 'object') u.acoes4 = {};
  const sub = semAcento(args[0]);
  const chave = semAcento(args[1]);
  if ((sub === 'comprar' || sub === 'vender') && EMPRESAS[chave]) {
    const qtd = inteiro(args[2], 1, 1000) || 1;
    const preco = precoAcao(chave);
    if (sub === 'comprar') {
      const custo = preco * qtd;
      if (u.moedas < custo) { await dizer(sock, msg, '📈 ' + qtd + ' ação(ões) da ' + EMPRESAS[chave].nome + ' custa *' + fmt(custo) + ' moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
      u.moedas -= custo;
      u.acoes4[chave] = (u.acoes4[chave] || 0) + qtd;
      extrato(u, '📈 Comprou ações ' + chave + ': -' + fmt(custo));
      r.save(id, u);
      await dizer(sock, msg, '📈 Comprou *' + qtd + ' ação(ões)* da ' + EMPRESAS[chave].emoji + ' ' + EMPRESAS[chave].nome + ' a ' + preco + ' moedas.\nVocê tem ' + u.acoes4[chave] + ' ação(ões) dela.');
      return;
    }
    const tem = u.acoes4[chave] || 0;
    if (tem < qtd) { await dizer(sock, msg, '📉 Você só tem ' + tem + ' ação(ões) da ' + EMPRESAS[chave].nome + '.'); return; }
    const valor = Math.floor(preco * qtd * 0.98);
    u.acoes4[chave] = tem - qtd;
    const res = r.creditar(u, valor);
    extrato(u, '📉 Vendeu ações ' + chave + ': +' + fmt(res.creditado));
    r.save(id, u);
    await dizer(sock, msg, '📉 Vendeu *' + qtd + ' ação(ões)* da ' + EMPRESAS[chave].emoji + ' ' + EMPRESAS[chave].nome + ' a ' + preco + ' moedas.\n💰 +' + fmt(res.creditado) + ' moedas (taxa de 2%)' + r.avisoTeto(res));
    return;
  }
  const linhas = Object.entries(EMPRESAS).map(([k, emp]) => {
    const preco = precoAcao(k);
    const pct = Math.round((preco / emp.base - 1) * 100);
    const minhas = u.acoes4[k] || 0;
    return emp.emoji + ' *' + emp.nome + '* (' + k + ') — ' + preco + ' moedas ' + (pct >= 0 ? '📈 +' : '📉 ') + pct + '%' + (minhas ? '\n   Você tem ' + minhas + ' (vale ' + fmt(minhas * preco) + ')' : '');
  });
  await dizer(sock, msg, '📊 *BOLSA DE EMPRESAS*\n' + SEP + '\n' + linhas.join('\n') + '\n\nComprar: $acoesempresa comprar <empresa> <qtd>\nVender: $acoesempresa vender <empresa> <qtd>\n⚠️ Preço muda todo dia: pode subir ou cair!');
});
// Contrato de entrega de material pra NPC
reg('contrato', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const sub = semAcento(args[0]);
  if (!u.contrato4) {
    if (sub === 'aceitar') {
      const materiais = ['ferro', 'ouro', 'madeira', 'ervamedicinal', 'cogumelo', 'carvao', 'pedra'];
      const material = sorteia(materiais);
      const min = r.minerioPorId(material);
      const qtd = 3 + Math.floor(Math.random() * 6);
      const recompensa = Math.round(min.precoVenda * qtd * 1.8) + 50;
      u.contrato4 = { material, qtd, recompensa, expira: Date.now() + 24 * 3600000 };
      r.save(id, u);
      await dizer(sock, msg, '📜 *CONTRATO ACEITO!*\n' + SEP + '\nEntregar ' + qtd + 'x ' + nomeItem(material) + ' em 24h\n💰 Recompensa: *' + fmt(recompensa) + ' moedas*\nEntrega com: $contrato entregar');
      return;
    }
    await dizer(sock, msg, '📜 *CONTRATOS DE ENTREGA*\n' + SEP + '\nUm comerciante paga bem por material específico.\nAceita um contrato: $contrato aceitar');
    return;
  }
  const c = u.contrato4;
  if (c.expira <= Date.now()) {
    u.contrato4 = null;
    r.save(id, u);
    await dizer(sock, msg, '⏰ Seu contrato venceu e foi cancelado. Pega outro: $contrato aceitar');
    return;
  }
  if (sub === 'cancelar') {
    u.contrato4 = null;
    r.save(id, u);
    await dizer(sock, msg, '📜 Contrato cancelado. Sem multa dessa vez.');
    return;
  }
  if (sub === 'entregar') {
    if (!temItem(u, c.material, c.qtd)) {
      await dizer(sock, msg, '📜 Você precisa de ' + c.qtd + 'x ' + nomeItem(c.material) + ' (tem ' + (u.inventario || []).filter(x => x === c.material).length + ').\n⏳ Prazo: ' + tempoTxt(c.expira - Date.now()));
      return;
    }
    tirarItem(u, c.material, c.qtd);
    u.contrato4 = null;
    const res = r.creditar(u, c.recompensa);
    contar(u, 'contratos');
    extrato(u, '📜 Contrato entregue: +' + fmt(res.creditado));
    r.save(id, u);
    r.addXP(id, 15);
    await dizer(sock, msg, '📜 *CONTRATO CUMPRIDO!*\n' + SEP + '\n💰 +' + fmt(res.creditado) + ' moedas • ✨ +15 XP' + r.avisoTeto(res) + '\nPega outro: $contrato aceitar');
    return;
  }
  await dizer(sock, msg, '📜 *SEU CONTRATO*\n' + SEP + '\nEntregar ' + c.qtd + 'x ' + nomeItem(c.material) + ' (você tem ' + (u.inventario || []).filter(x => x === c.material).length + ')\n💰 Recompensa: ' + fmt(c.recompensa) + ' moedas • ⏳ ' + tempoTxt(c.expira - Date.now()) + '\nEntrega: $contrato entregar • Cancela: $contrato cancelar');
});
// Armazém (guardar itens fora da mochila)
reg('armazem', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!Array.isArray(u.armazem4)) u.armazem4 = [];
  const CAPACIDADE = 30;
  const sub = semAcento(args[0]);
  const ajuda = '📦 *ARMAZÉM* (' + u.armazem4.length + '/' + CAPACIDADE + ')\n' + SEP + '\n• $armazem guardar <item>\n• $armazem retirar <item>\n• $armazem lista';
  if (sub === 'guardar' || sub === 'retirar') {
    const itemId = acharQualquerItem(args.slice(1).join(' '));
    if (!itemId) { await dizer(sock, msg, ajuda); return; }
    if (sub === 'guardar') {
      if (u.armazem4.length >= CAPACIDADE) { await dizer(sock, msg, '📦 Armazém cheio (' + CAPACIDADE + ' itens)!'); return; }
      if (!temItem(u, itemId, 1)) { await dizer(sock, msg, '🎒 Você não tem ' + nomeItem(itemId) + ' na mochila.'); return; }
      tirarItem(u, itemId, 1);
      u.armazem4.push(itemId);
      r.save(id, u);
      await dizer(sock, msg, '📦 ' + nomeItem(itemId) + ' guardado no armazém (' + u.armazem4.length + '/' + CAPACIDADE + ').');
    } else {
      const idx = u.armazem4.indexOf(itemId);
      if (idx === -1) { await dizer(sock, msg, '📦 ' + nomeItem(itemId) + ' não tá no armazém.'); return; }
      u.armazem4.splice(idx, 1);
      u.inventario.push(itemId);
      r.save(id, u);
      await dizer(sock, msg, '🎒 ' + nomeItem(itemId) + ' voltou pra sua mochila!');
    }
    return;
  }
  if (!u.armazem4.length) { await dizer(sock, msg, ajuda + '\n\nArmazém vazio por enquanto.'); return; }
  const contagem = {};
  u.armazem4.forEach(i => { contagem[i] = (contagem[i] || 0) + 1; });
  const linhas = Object.entries(contagem).map(([i, q]) => '• ' + nomeItem(i) + ' x' + q);
  await dizer(sock, msg, ajuda + '\n\n' + linhas.join('\n'));
});

// ---------- conquistas novas, coleção e relacionamento ----------
function medalhasDe(u) {
  const c = u.contadores4 || {};
  const trabalhos = Object.entries(c).filter(([k]) => k.startsWith('trabalho_')).reduce((t, [, v]) => t + v, 0);
  const lista = [
    { nome: 'Primeiro turno', emoji: '💼', ok: trabalhos >= 1, desc: 'trabalhar 1x nas profissões novas' },
    { nome: 'Trabalhador incansável', emoji: '🔨', ok: trabalhos >= 25, desc: '25 turnos de profissão' },
    { nome: 'Mestre de ofício', emoji: '👑', ok: trabalhos >= 100, desc: '100 turnos de profissão' },
    { nome: 'Colhedor', emoji: '🧺', ok: (c.colheitas || 0) >= 5, desc: '5 colheitas nas culturas novas' },
    { nome: 'Artesão', emoji: '⚒️', ok: (c.crafts || 0) >= 10, desc: 'criar 10 itens nas receitas novas' },
    { nome: 'Explorador de masmorra', emoji: '🕯️', ok: (c.masmorras || 0) >= 3, desc: 'sair de 3 masmorras com tesouro' },
    { nome: 'Campeão da arena', emoji: '⚔️', ok: (c.arenaVencidas || 0) >= 5, desc: 'vencer 5 arenas por turnos' },
    { nome: 'Treinador de pets', emoji: '🐾', ok: (c.batalhasPetVencidas || 0) >= 5, desc: 'vencer 5 batalhas de pet' },
    { nome: 'Piloto de rua', emoji: '🏎️', ok: (c.corridasVencidas || 0) >= 5, desc: 'vencer 5 corridas de rua' },
    { nome: 'Entregador oficial', emoji: '📜', ok: (c.contratos || 0) >= 5, desc: 'cumprir 5 contratos' },
    { nome: 'Colecionador de aves', emoji: '🦜', ok: Object.keys(u.aves4 || {}).length >= 5, desc: 'observar 5 espécies de aves' },
    { nome: 'Curador do museu', emoji: '🏛️', ok: Object.values(u.museu4 || {}).reduce((t, v) => t + v, 0) >= 5, desc: 'doar 5 peças ao museu' },
  ];
  return lista;
}
reg('medalhas', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { u } = conta;
  const lista = medalhasDe(u);
  const ganhas = lista.filter(m => m.ok);
  const linhas = lista.map(m => (m.ok ? '🏅' : '🔒') + ' ' + m.emoji + ' *' + m.nome + '* — ' + m.desc);
  await dizer(sock, msg, '🏅 *SUAS MEDALHAS* (' + ganhas.length + '/' + lista.length + ')\n' + SEP + '\n' + linhas.join('\n') + (u.titulo4 ? '\n\n👑 Título equipado: *' + u.titulo4 + '*' : '\n\nEquipa um título: $titulorpg'));
});
reg('titulorpg', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const ganhas = medalhasDe(u).filter(m => m.ok);
  const escolha = inteiro(args[0], 1, ganhas.length);
  if (!escolha) {
    if (!ganhas.length) { await dizer(sock, msg, '👑 Você ainda não tem medalha pra virar título. Vê como ganhar: $medalhas'); return; }
    const linhas = ganhas.map((m, i) => (i + 1) + '. ' + m.emoji + ' ' + m.nome);
    await dizer(sock, msg, '👑 *SEU TÍTULO*\n' + SEP + '\nAtual: ' + (u.titulo4 || 'nenhum') + '\n\nEscolhe um título das suas medalhas:\n' + linhas.join('\n') + '\n\nUsa: $titulorpg <número>');
    return;
  }
  u.titulo4 = ganhas[escolha - 1].emoji + ' ' + ganhas[escolha - 1].nome;
  r.save(id, u);
  await dizer(sock, msg, '👑 Título equipado: *' + u.titulo4 + '*\nAparece no $medalhas e no seu perfil de aventureiro!');
});
reg('museu', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.museu4 || typeof u.museu4 !== 'object') u.museu4 = {};
  const pontosDe = (minId) => ({ pedra: 1, carvao: 2, madeira: 1, ferro: 5, ervamedicinal: 2, cogumelo: 4, ouro: 15, flordourada: 25, esmeralda: 40, diamante: 100, raizlendaria: 200, cristalinfinito: 500 })[minId] || 1;
  const sub = semAcento(args[0]);
  if (sub === 'doar') {
    const min = r.acharMinerio(args.slice(1).join(' '));
    if (!min) { await dizer(sock, msg, '🏛️ *MUSEU DO REINO*\n' + SEP + '\nDoa uma peça da sua coleção: $museu doar <material>\nPeça rara vale mais pontos! Ranking: $museu ranking'); return; }
    if (!temItem(u, min.id, 1)) { await dizer(sock, msg, '🏛️ Você não tem ' + nomeItem(min.id) + ' pra doar.'); return; }
    tirarItem(u, min.id, 1);
    u.museu4[min.id] = (u.museu4[min.id] || 0) + 1;
    const pontos = Object.entries(u.museu4).reduce((t, [m, q]) => t + pontosDe(m) * q, 0);
    r.save(id, u);
    await dizer(sock, msg, '🏛️ *PEÇA DOADA AO MUSEU!*\n' + SEP + '\n' + nomeItem(min.id) + ' entrou pra exposição (+' + pontosDe(min.id) + ' pontos)\nSeus pontos de curador: *' + fmt(pontos) + '*');
    return;
  }
  if (sub === 'ranking') {
    const todos = db.read('rpg.json', {});
    const lista = Object.values(todos).map(pessoa => ({
      nome: pessoa.nome || 'Alguém',
      pontos: Object.entries(pessoa.museu4 || {}).reduce((t, [m, q]) => t + pontosDe(m) * q, 0),
    })).filter(p => p.pontos > 0).sort((a, b) => b.pontos - a.pontos);
    if (!lista.length) { await dizer(sock, msg, '🏛️ Museu vazio ainda. Doa a primeira peça: $museu doar <material>'); return; }
    const linhas = lista.slice(0, 10).map((p, i) => (i + 1) + '. *' + p.nome + '* — ' + fmt(p.pontos) + ' pontos');
    await dizer(sock, msg, '🏛️ *RANKING DE CURADORES*\n' + SEP + '\n' + linhas.join('\n'));
    return;
  }
  const pecas = Object.entries(u.museu4);
  const pontos = pecas.reduce((t, [m, q]) => t + pontosDe(m) * q, 0);
  const linhas = pecas.length ? pecas.map(([m, q]) => '• ' + nomeItem(m) + ' x' + q + ' (' + pontosDe(m) * q + ' pontos)').join('\n') : 'Nenhuma peça doada ainda.';
  await dizer(sock, msg, '🏛️ *SUA COLEÇÃO NO MUSEU*\n' + SEP + '\n' + linhas + '\n\nPontos de curador: *' + fmt(pontos) + '*\nDoa: $museu doar <material> • Ranking: $museu ranking');
});
reg('colecionador', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { u } = conta;
  const tenho = new Set(u.inventario || []);
  const porTipo = {};
  for (const item of r.ITENS) {
    if (!porTipo[item.tipo]) porTipo[item.tipo] = { total: 0, tenho: 0 };
    porTipo[item.tipo].total++;
    if (tenho.has(item.id)) porTipo[item.tipo].tenho++;
  }
  const totalItens = r.ITENS.length;
  const totalTenho = r.ITENS.filter(i => tenho.has(i.id)).length;
  const pct = Math.round(totalTenho / totalItens * 100);
  const linhas = Object.entries(porTipo).map(([tipo, v]) => '• ' + tipo + ': ' + v.tenho + '/' + v.total);
  const raros = r.ITENS.filter(i => i.raro);
  const rarosTenho = raros.filter(i => tenho.has(i.id)).length;
  await dizer(sock, msg, '🎒 *COLECIONADOR*\n' + SEP + '\n' + barra(pct) + ' ' + pct + '% da loja (' + totalTenho + '/' + totalItens + ' itens na mochila)\n🌌 Itens lendários: ' + rarosTenho + '/' + raros.length + '\n\n' + linhas.join('\n') + '\n\nCompra o que falta: $loja');
});
const AVES = [
  { nome: 'Bem-te-vi', emoji: '🐦', raridade: 'comum', peso: 30 },
  { nome: 'Sabiá-laranjeira', emoji: '🧡', raridade: 'comum', peso: 24 },
  { nome: 'Beija-flor', emoji: '💚', raridade: 'incomum', peso: 18 },
  { nome: 'Tucano', emoji: '🦜', raridade: 'incomum', peso: 12 },
  { nome: 'Arara-azul', emoji: '💙', raridade: 'raro', peso: 8 },
  { nome: 'Gavião-real', emoji: '🦅', raridade: 'raro', peso: 5 },
  { nome: 'Uirapuru', emoji: '✨', raridade: 'lendário', peso: 3 },
];
reg('passarinhar', async (sock, msg, args) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  if (!u.aves4 || typeof u.aves4 !== 'object') u.aves4 = {};
  if (semAcento(args[0]) === 'album' || semAcento(args[0]) === 'lista') {
    const linhas = AVES.map(ave => (u.aves4[ave.nome] ? ave.emoji + ' *' + ave.nome + '* x' + u.aves4[ave.nome] : '❔ ??? (' + ave.raridade + ')'));
    await dizer(sock, msg, '🦜 *ÁLBUM DE AVES* (' + Object.keys(u.aves4).length + '/' + AVES.length + ' espécies)\n' + SEP + '\n' + linhas.join('\n') + '\n\nObserva mais: $passarinhar');
    return;
  }
  const falta = cdFalta(u, 'passarinhar', 60 * 60000);
  if (falta > 0) { await dizer(sock, msg, '🦜 As aves tão escondidas. Tenta de novo em *' + tempoTxt(falta) + '*.\nÁlbum: $passarinhar album'); return; }
  cdMarca(u, 'passarinhar');
  const total = AVES.reduce((t, a) => t + a.peso, 0);
  let sorte = Math.random() * total;
  let ave = AVES[0];
  for (const a of AVES) { sorte -= a.peso; if (sorte <= 0) { ave = a; break; } }
  const nova = !u.aves4[ave.nome];
  u.aves4[ave.nome] = (u.aves4[ave.nome] || 0) + 1;
  const premio = ave.raridade === 'lendário' ? 300 : ave.raridade === 'raro' ? 120 : ave.raridade === 'incomum' ? 50 : 20;
  const res = r.creditar(u, premio);
  r.save(id, u);
  r.addXP(id, 10);
  await dizer(sock, msg, '🦜 *OBSERVAÇÃO DE AVES*\n' + SEP + '\n' + ave.emoji + ' Você avistou um *' + ave.nome + '* (' + ave.raridade + ')!' + (nova ? '\n🎉 Espécie nova no álbum! (' + Object.keys(u.aves4).length + '/' + AVES.length + ')' : '') + '\n💰 Foto vendida: +' + fmt(res.creditado) + ' moedas • ✨ +10 XP');
});

// Relacionamento (sobre namoro/casamento existentes)
async function parceiroDe(sock, msg, conta) {
  const st = namoro.statusDe(conta.u);
  if (st.estado === 'solteiro') return null;
  const parceiro = r.get(st.parceiroId);
  const mencao = await resolverJidPessoa(sock, msg, st.parceiroId);
  return { st, parceiro, mencao, texto: '@' + digitosDe(mencao) };
}
reg('mesversario', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const p = await parceiroDe(sock, msg, conta);
  if (!p) { await dizer(sock, msg, '💘 Você tá solteiro(a). Pede alguém com $namorar @pessoa e o mesversário a gente comemora junto!'); return; }
  const desde = p.st.juntosDesde || Date.now();
  const dias = Math.floor((Date.now() - desde) / 86400000);
  const meses = Math.floor(dias / 30);
  const proximoEm = 30 - (dias % 30);
  await dizer(sock, msg, '💘 *MESVERSÁRIO*\n' + SEP + '\nVocê e ' + p.texto + ' estão juntos há *' + dias + ' dia(s)*' + (meses >= 1 ? ' (' + meses + ' mesversário(s) comemorado(s) 🎉)' : '') + '\n📅 Desde ' + namoro.dataBonita(desde) + '\n🎂 Próximo mesversário em *' + proximoEm + ' dia(s)*', [p.mencao]);
});
reg('bodas', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const p = await parceiroDe(sock, msg, conta);
  if (!p || p.st.estado !== 'casado') { await dizer(sock, msg, '💍 Bodas é pra quem casou! Namora com $namorar @pessoa e depois casa com $casar @pessoa.'); return; }
  const nomesBodas = ['Papel', 'Algodão', 'Couro', 'Flores', 'Madeira', 'Açúcar', 'Lã', 'Bronze', 'Cerâmica', 'Estanho', 'Aço', 'Seda', 'Renda', 'Marfim', 'Cristal'];
  const dias = Math.floor((Date.now() - (p.st.desde || Date.now())) / 86400000);
  const anos = Math.floor(dias / 365);
  const nome = anos >= 1 && anos <= nomesBodas.length ? 'Bodas de ' + nomesBodas[anos - 1] : anos > nomesBodas.length ? 'Bodas lendárias' : 'ainda no primeiro ano';
  await dizer(sock, msg, '💍 *BODAS*\n' + SEP + '\nVocê e ' + p.texto + ' casaram em ' + namoro.dataBonita(p.st.desde) + '\n⏳ ' + dias + ' dia(s) de casamento' + (anos >= 1 ? ' — *' + nome + '* (' + anos + ' ano(s))! 🎉' : '\nFaltam ' + (365 - dias) + ' dia(s) pras Bodas de Papel (1 ano).'), [p.mencao]);
});
function pontosCasal(u, qtd) {
  if (!u.casal4 || typeof u.casal4 !== 'object') u.casal4 = { pontos: 0 };
  u.casal4.pontos = (u.casal4.pontos || 0) + qtd;
  return u.casal4.pontos;
}
reg('encontrocasal', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const p = await parceiroDe(sock, msg, conta);
  if (!p) { await dizer(sock, msg, '💘 Sem par pra encontro 😅 Pede alguém com $namorar @pessoa.'); return; }
  const falta = cdFalta(u, 'encontrocasal', 12 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '💘 Vocês já tiveram encontro hoje. Próximo em *' + tempoTxt(falta) + '*.'); return; }
  if (u.moedas < 80) { await dizer(sock, msg, '💘 Encontro custa *80 moedas* (cinema + lanche). Você tem ' + fmt(u.moedas) + '.'); return; }
  cdMarca(u, 'encontrocasal');
  u.moedas -= 80;
  const pontos = pontosCasal(u, 10);
  if (p.parceiro) { pontosCasal(p.parceiro, 10); r.save(p.st.parceiroId, p.parceiro); }
  r.save(id, u);
  const programas = ['cinema com pipoca grande 🍿', 'piquenique no parque 🧺', 'jantar romântico à luz de velas 🕯️', 'passeio de mãos dadas no pôr do sol 🌅', 'noite de jogos e risadas 🎲'];
  await dizer(sock, msg, '💘 *ENCONTRO DO CASAL*\n' + SEP + '\nVocê e ' + p.texto + ' curtiram: ' + sorteia(programas) + '\n💰 -80 moedas • ❤️ Pontos do casal: *' + pontos + '*', [p.mencao]);
});
reg('renovarvotos', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const p = await parceiroDe(sock, msg, conta);
  if (!p || p.st.estado !== 'casado') { await dizer(sock, msg, '💍 Renovar votos é pra casados! Casa com $casar @pessoa primeiro.'); return; }
  const falta = cdFalta(u, 'renovarvotos', 30 * 86400000);
  if (falta > 0) { await dizer(sock, msg, '💍 Vocês renovaram os votos há pouco. De novo em *' + tempoTxt(falta) + '*.'); return; }
  if (u.moedas < 300) { await dizer(sock, msg, '💍 A cerimônia custa *300 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  cdMarca(u, 'renovarvotos');
  u.moedas -= 300;
  const pontos = pontosCasal(u, 50);
  u.karma = (u.karma || 0) + 5;
  if (p.parceiro) { pontosCasal(p.parceiro, 50); r.save(p.st.parceiroId, p.parceiro); }
  r.save(id, u);
  await dizer(sock, msg, '💍 *VOTOS RENOVADOS!*\n' + SEP + '\n“Prometo te amar, te respeitar e dividir até a última batata frita.” 🍟❤️\nVocê e ' + p.texto + ' renovaram o amor!\n💰 -300 moedas • ❤️ Pontos do casal: *' + pontos + '* • 😇 Karma +5', [p.mencao]);
});
reg('buqueflores', async (sock, msg) => {
  const conta = await contaOuAvisa(sock, msg);
  if (!conta) return;
  const { id, u } = conta;
  const alvo = await alvoMarcado(sock, msg);
  if (!alvo) { await dizer(sock, msg, '💐 *BUQUÊ DE FLORES*\n' + SEP + '\n$buqueflores @pessoa (custa 60 moedas)'); return; }
  if (souEu(msg, sock, alvo)) { await dizer(sock, msg, '😅 Comprar flores pra si mesmo? Até pode na vida real, mas aqui manda pra alguém especial!'); return; }
  if (!alvo.u) { await dizer(sock, msg, '😅 Essa pessoa ainda não tem conta.', [alvo.mencao]); return; }
  const falta = cdFalta(u, 'buqueflores', 6 * 3600000);
  if (falta > 0) { await dizer(sock, msg, '💐 A floricultura tá sem flores frescas. Volta em *' + tempoTxt(falta) + '*.'); return; }
  if (u.moedas < 60) { await dizer(sock, msg, '💐 Buquê custa *60 moedas* (você tem ' + fmt(u.moedas) + ').'); return; }
  cdMarca(u, 'buqueflores');
  u.moedas -= 60;
  u.karma = (u.karma || 0) + 2;
  const st = namoro.statusDe(u);
  let extra = '';
  if (st.parceiroId === alvo.id) {
    const pontos = pontosCasal(u, 15);
    pontosCasal(alvo.u, 15);
    r.save(alvo.id, alvo.u);
    extra = '\n❤️ Pontos do casal: *' + pontos + '*';
  }
  r.save(id, u);
  const flores = ['rosas vermelhas 🌹', 'girassóis 🌻', 'lírios brancos 🤍', 'tulipas coloridas 🌷', 'orquídeas 💜'];
  await dizer(sock, msg, '💐 *BUQUÊ ENTREGUE!*\n' + SEP + '\n' + alvo.texto + ' recebeu um buquê de ' + sorteia(flores) + ' de ' + (u.nome || nomeDe(msg)) + '!\n💰 -60 moedas • 😇 Karma +2' + extra, [alvo.mencao]);
});

module.exports = { handlers, PROFISSOES, CULTURAS, MOVEIS, ISCAS, EMPRESAS, precoDoDia, precoAcao };
