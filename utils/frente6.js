// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Frente 6 (meta 2K): administração/ferramentas de grupo, futebol
// (leitura/diversão, sem tocar no Ultimate Team) e tempo útil.
// Estado próprio em database/frente6.json — não mexe em bem-vindo,
// saída, antipv, antipayment nem downloads. Comando de ADM passa
// por podeAdmin (ADM do grupo ou dono), igual aos comandos antigos.
const { responder } = require('./header');
const db = require('./db');
const { idDoRemetente, digitosDe, mesmoNumeroDigitos } = require('./identidade');
const { jidMarcado, resolverJidPessoa } = require('./mencao');

const SEP = '━━━━━━━━━━━━━━━';
const ARQ = 'frente6.json';

function ler() {
  const d = db.read(ARQ, { grupos: {}, pessoais: {} });
  if (!d.grupos || typeof d.grupos !== 'object') d.grupos = {};
  if (!d.pessoais || typeof d.pessoais !== 'object') d.pessoais = {};
  return d;
}
function salvar(d) { db.write(ARQ, d); }
function grupoDe(d, jid) {
  if (!d.grupos[jid]) d.grupos[jid] = {};
  const g = d.grupos[jid];
  const padrao = { avisoFixado: null, mural: [], sugestoes: [], faq: [], glossario: [],
    links: [], chamada: null, fila: [], meta: null, desafio: null, desafioRank: {},
    votacao: null, tickets: [], pautas: [], ata: null, tarefas: [], cargos: {},
    plantao: null, eventos: [], bolao: null, bolaoRank: {}, bolaoHistorico: {} };
  for (const k of Object.keys(padrao)) if (g[k] === undefined) g[k] = padrao[k];
  return g;
}
const jidDe = msg => msg && msg.key && msg.key.remoteJid;
const nomeDe = msg => (msg && msg.pushName) || 'amigo(a)';
function idDe(sock, msg) {
  return idDoRemetente(msg, sock) || ('nome:' + nomeDe(msg).toLowerCase());
}
const textoArgs = args => (args || []).join(' ').trim();
const semAcento = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const barra = (pct, tam) => {
  const n = Math.max(0, Math.min(tam || 10, Math.round((pct / 100) * (tam || 10))));
  return '█'.repeat(n) + '░'.repeat((tam || 10) - n);
};
const dataBR = ts => new Date(ts).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
const horaBR = ts => new Date(ts).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });

async function soGrupo(sock, msg) {
  const jid = jidDe(msg);
  if (!jid || !jid.endsWith('@g.us')) {
    await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?');
    return false;
  }
  return true;
}
async function soAdm(sock, msg) {
  if (!await soGrupo(sock, msg)) return false;
  if (!await require('./grupo').podeAdmin(sock, msg)) {
    await responder(sock, jidDe(msg), msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️');
    return false;
  }
  return true;
}
async function ajuda(sock, msg, texto) { await responder(sock, jidDe(msg), msg, texto); }

// Menção de verdade: nome registrado em texto, ou @dígitos + mentions
// (o WhatsApp mostra o nome). Nunca número/LID cru sem mentions.
async function mencaoDe(sock, msg, id, nomeRegistrado) {
  if (nomeRegistrado) return { texto: nomeRegistrado, mentions: [] };
  if (!id || !String(id).includes('@')) return { texto: 'membro do grupo', mentions: [] };
  const jid = await resolverJidPessoa(sock, msg, id);
  return { texto: '@' + digitosDe(jid), mentions: [jid] };
}
async function enviarComMencoes(sock, msg, texto, mentions) {
  const lista = [...new Set((mentions || []).filter(Boolean))];
  if (!lista.length) return responder(sock, jidDe(msg), msg, texto);
  return sock.sendMessage(jidDe(msg), { text: texto, mentions: lista }, { quoted: msg });
}

// Anti-flood leve pra recado/sugestão/ticket/pauta (20s por pessoa).
const ultimoEnvio = new Map();
function floodou(sock, msg, tipo) {
  const chave = jidDe(msg) + '|' + idDe(sock, msg) + '|' + tipo;
  const agora = Date.now();
  if (agora - (ultimoEnvio.get(chave) || 0) < 20000) return true;
  ultimoEnvio.set(chave, agora);
  return false;
}
async function avisoFlood(sock, msg) {
  await responder(sock, jidDe(msg), msg, '⏳ Calma aí! Espera uns segundinhos antes de mandar outro, tá?');
}

// ── Aviso fixado / mural / sugestões ─────────────────────────────
async function fixaraviso(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 500);
  if (!texto) return ajuda(sock, msg, '📌 *FIXAR AVISO*\n' + SEP + '\nUse: *$fixaraviso <texto>*\nEx: $fixaraviso Sábado tem reunião às 19h!\n\nTodo mundo vê com *$avisofixado*. Tirar: *$tirarfixado*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.avisoFixado = { texto, por: nomeDe(msg), quando: Date.now() }; salvar(d);
  await responder(sock, jidDe(msg), msg, '📌 *AVISO FIXADO!* ✅\n' + SEP + '\n' + texto + '\n\n👀 Ver a qualquer hora: *$avisofixado*');
}
async function avisofixado(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.avisoFixado) return ajuda(sock, msg, '📌 *AVISO FIXADO*\n' + SEP + '\nNenhum aviso fixado ainda 😅\nADM fixa com *$fixaraviso <texto>*');
  await responder(sock, jidDe(msg), msg, '📌 *AVISO FIXADO*\n' + SEP + '\n' + g.avisoFixado.texto +
    '\n' + SEP + '\n✍️ Fixado por ' + g.avisoFixado.por + ' em ' + dataBR(g.avisoFixado.quando));
}
async function tirarfixado(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.avisoFixado) return ajuda(sock, msg, '📌 Não tem aviso fixado pra tirar 😅');
  g.avisoFixado = null; salvar(d);
  await responder(sock, jidDe(msg), msg, '📌 *AVISO DESFIXADO* ✅\nO mural de avisos ficou limpo.');
}
async function recadogp(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 300);
  if (!texto) return ajuda(sock, msg, '🗒️ *RECADO NO MURAL*\n' + SEP + '\nUse: *$recadogp <recado>*\nEx: $recadogp Alguém tem o link da aula?\n\nVer o mural: *$muralgp*');
  if (floodou(sock, msg, 'recado')) return avisoFlood(sock, msg);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.mural.push({ nome: nomeDe(msg), texto, quando: Date.now() });
  if (g.mural.length > 50) g.mural = g.mural.slice(-50);
  salvar(d);
  await responder(sock, jidDe(msg), msg, '🗒️ *RECADO NO MURAL!* ✅\n' + SEP + '\n“' + texto + '”\n\nVer todos: *$muralgp*');
}
async function muralgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.mural.length) return ajuda(sock, msg, '🗒️ *MURAL DE RECADOS*\n' + SEP + '\nMural vazio por enquanto 😅\nDeixe o primeiro: *$recadogp <recado>*');
  const ultimos = g.mural.slice(-15);
  const linhas = ultimos.map((r, i) => (g.mural.length - ultimos.length + i + 1) + '. *' + r.nome + '* (' + dataBR(r.quando) + '): ' + r.texto);
  await responder(sock, jidDe(msg), msg, '🗒️ *MURAL DE RECADOS* (' + g.mural.length + ')\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\nDeixar recado: *$recadogp <texto>*');
}
async function removerrecado(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!n || n < 1 || n > g.mural.length) return ajuda(sock, msg, '🗒️ Use: *$removerrecado <número>*\nVeja os números no *$muralgp* (1 a ' + g.mural.length + ')');
  const [fora] = g.mural.splice(n - 1, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ Recado ' + n + ' de *' + fora.nome + '* removido do mural ✅');
}
async function limparmural(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const qtd = g.mural.length; g.mural = []; salvar(d);
  await responder(sock, jidDe(msg), msg, '🧹 *MURAL LIMPO!* ✅\n' + qtd + ' recado(s) apagado(s).');
}
async function sugestaogp(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 400);
  if (!texto) return ajuda(sock, msg, '💡 *CAIXA DE SUGESTÕES*\n' + SEP + '\nUse: *$sugestaogp <sua ideia>*\nEx: $sugestaogp Podia ter um dia de jogos no sábado\n\nOs ADMs leem com *$versugestoes* (seu nome vai junto, tá?)');
  if (floodou(sock, msg, 'sugestao')) return avisoFlood(sock, msg);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.sugestoes.push({ nome: nomeDe(msg), texto, quando: Date.now() });
  if (g.sugestoes.length > 100) g.sugestoes = g.sugestoes.slice(-100);
  salvar(d);
  await responder(sock, jidDe(msg), msg, '💡 *SUGESTÃO ENVIADA!* ✅\n' + SEP + '\nObrigado, ' + nomeDe(msg) + '! Os ADMs vão ler na caixa de sugestões 📬');
}
async function versugestoes(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.sugestoes.length) return ajuda(sock, msg, '💡 *CAIXA DE SUGESTÕES*\n' + SEP + '\nNenhuma sugestão ainda 😅');
  const ultimas = g.sugestoes.slice(-20);
  const linhas = ultimas.map((s, i) => (g.sugestoes.length - ultimas.length + i + 1) + '. *' + s.nome + '* (' + dataBR(s.quando) + '): ' + s.texto);
  await responder(sock, jidDe(msg), msg, '💡 *SUGESTÕES DO GRUPO* (' + g.sugestoes.length + ')\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\nLimpar tudo: *$limparsugestoes*');
}
async function limparsugestoes(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const qtd = g.sugestoes.length; g.sugestoes = []; salvar(d);
  await responder(sock, jidDe(msg), msg, '🧹 *CAIXA DE SUGESTÕES LIMPA!* ✅\n' + qtd + ' sugestão(ões) apagada(s).');
}

// ── FAQ / glossário / links úteis ────────────────────────────────
function partirPipe(texto) {
  const i = texto.indexOf('|');
  if (i < 0) return null;
  const a = texto.slice(0, i).trim(), b = texto.slice(i + 1).trim();
  return a && b ? [a, b] : null;
}
async function addfaq(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const par = partirPipe(textoArgs(args));
  if (!par) return ajuda(sock, msg, '❓ *ADICIONAR FAQ*\n' + SEP + '\nUse: *$addfaq pergunta | resposta*\nEx: $addfaq Qual o horário do grupo? | Das 8h às 22h\n\nTodo mundo consulta com *$faqgp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (g.faq.length >= 50) return ajuda(sock, msg, '❓ FAQ lotado (50 perguntas). Remova uma com *$removerfaq <número>*');
  g.faq.push({ pergunta: par[0].slice(0, 200), resposta: par[1].slice(0, 500) }); salvar(d);
  await responder(sock, jidDe(msg), msg, '❓ *FAQ ADICIONADO!* ✅ (' + g.faq.length + ')\n*' + par[0] + '*\n' + par[1]);
}
async function faqgp(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.faq.length) return ajuda(sock, msg, '❓ *FAQ DO GRUPO*\n' + SEP + '\nNenhuma pergunta cadastrada ainda 😅\nADM cadastra com *$addfaq pergunta | resposta*');
  const busca = semAcento(textoArgs(args));
  if (busca) {
    const achado = g.faq.find(f => semAcento(f.pergunta).includes(busca) || busca.split(' ').some(p => p.length > 3 && semAcento(f.pergunta).includes(p)));
    if (achado) return responder(sock, jidDe(msg), msg, '❓ *' + achado.pergunta + '*\n' + SEP + '\n' + achado.resposta);
    await responder(sock, jidDe(msg), msg, '❓ Não achei isso no FAQ 😅 Olha o que tem cadastrado:');
  }
  const linhas = g.faq.map((f, i) => (i + 1) + '. ' + f.pergunta);
  await responder(sock, jidDe(msg), msg, '❓ *FAQ DO GRUPO*\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\nPerguntar: *$faqgp <palavra da pergunta>*');
}
async function removerfaq(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!n || n < 1 || n > g.faq.length) return ajuda(sock, msg, '❓ Use: *$removerfaq <número>* (veja no *$faqgp*)');
  const [fora] = g.faq.splice(n - 1, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ FAQ removido: *' + fora.pergunta + '* ✅');
}
async function addtermo(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const par = partirPipe(textoArgs(args));
  if (!par) return ajuda(sock, msg, '📖 *ADICIONAR TERMO*\n' + SEP + '\nUse: *$addtermo termo | significado*\nEx: $addtermo farmar | juntar recursos repetindo a mesma ação\n\nConsultar: *$termogp farmar* • Lista: *$glossariogp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const termo = par[0].slice(0, 60);
  const existe = g.glossario.findIndex(t => semAcento(t.termo) === semAcento(termo));
  if (existe >= 0) g.glossario[existe].significado = par[1].slice(0, 400);
  else {
    if (g.glossario.length >= 100) return ajuda(sock, msg, '📖 Glossário lotado (100 termos). Remova com *$removertermo <termo>*');
    g.glossario.push({ termo, significado: par[1].slice(0, 400) });
  }
  salvar(d);
  await responder(sock, jidDe(msg), msg, '📖 *TERMO ' + (existe >= 0 ? 'ATUALIZADO' : 'ADICIONADO') + '!* ✅\n*' + termo + '*: ' + par[1]);
}
async function termogp(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const busca = semAcento(textoArgs(args));
  const g = grupoDe(ler(), jidDe(msg));
  if (!busca) return ajuda(sock, msg, '📖 *GLOSSÁRIO*\n' + SEP + '\nUse: *$termogp <termo>*\nEx: $termogp farmar\n\nLista completa: *$glossariogp*');
  const achado = g.glossario.find(t => semAcento(t.termo) === busca) ||
    g.glossario.find(t => semAcento(t.termo).includes(busca));
  if (!achado) return ajuda(sock, msg, '📖 Termo *' + textoArgs(args) + '* não tá no glossário 😅\nVeja os que tem: *$glossariogp*');
  await responder(sock, jidDe(msg), msg, '📖 *' + achado.termo.toUpperCase() + '*\n' + SEP + '\n' + achado.significado);
}
async function glossariogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.glossario.length) return ajuda(sock, msg, '📖 *GLOSSÁRIO DO GRUPO*\n' + SEP + '\nNenhum termo ainda 😅\nADM adiciona com *$addtermo termo | significado*');
  const linhas = [...g.glossario].sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'))
    .slice(0, 40).map(t => '• *' + t.termo + '*: ' + t.significado);
  await responder(sock, jidDe(msg), msg, '📖 *GLOSSÁRIO DO GRUPO* (' + g.glossario.length + ')\n' + SEP + '\n' + linhas.join('\n'));
}
async function removertermo(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const busca = semAcento(textoArgs(args));
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const i = g.glossario.findIndex(t => semAcento(t.termo) === busca);
  if (!busca || i < 0) return ajuda(sock, msg, '📖 Use: *$removertermo <termo>* (veja no *$glossariogp*)');
  const [fora] = g.glossario.splice(i, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ Termo *' + fora.termo + '* removido do glossário ✅');
}
async function addlinkgp(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const par = partirPipe(textoArgs(args));
  if (!par || !/^https?:\/\/\S+\.\S+/.test(par[1])) {
    return ajuda(sock, msg, '🔗 *ADICIONAR LINK ÚTIL*\n' + SEP + '\nUse: *$addlinkgp nome | https://...*\nEx: $addlinkgp Canal do grupo | https://youtube.com/@exemplo\n\nLista: *$linksgp*');
  }
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (g.links.length >= 30) return ajuda(sock, msg, '🔗 Lista de links lotada (30). Remova com *$removerlinkgp <número>*');
  g.links.push({ nome: par[0].slice(0, 80), url: par[1].slice(0, 300) }); salvar(d);
  await responder(sock, jidDe(msg), msg, '🔗 *LINK ADICIONADO!* ✅ (' + g.links.length + ')\n*' + par[0] + '*\n' + par[1]);
}
async function linksgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.links.length) return ajuda(sock, msg, '🔗 *LINKS ÚTEIS*\n' + SEP + '\nNenhum link cadastrado ainda 😅\nADM adiciona com *$addlinkgp nome | https://...*');
  const linhas = g.links.map((l, i) => (i + 1) + '. *' + l.nome + '*\n' + l.url);
  await responder(sock, jidDe(msg), msg, '🔗 *LINKS ÚTEIS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n\n'));
}
async function removerlinkgp(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!n || n < 1 || n > g.links.length) return ajuda(sock, msg, '🔗 Use: *$removerlinkgp <número>* (veja no *$linksgp*)');
  const [fora] = g.links.splice(n - 1, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ Link *' + fora.nome + '* removido ✅');
}

// ── Chamada / presença ───────────────────────────────────────────
async function abrirchamada(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const tema = textoArgs(args).slice(0, 150) || 'Presença no grupo';
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.chamada = { tema, por: nomeDe(msg), quando: Date.now(), respostas: {} }; salvar(d);
  await responder(sock, jidDe(msg), msg, '🙋 *CHAMADA ABERTA!*\n' + SEP + '\n📌 *' + tema + '*\n\n✅ Confirmar: *$confirmarpresenca sim*\n❌ Não vou: *$confirmarpresenca nao*\n🤔 Talvez: *$confirmarpresenca talvez*\n\n📋 Lista: *$listapresenca*');
}
function resumoChamada(g) {
  const resp = Object.values(g.chamada.respostas || {});
  const sim = resp.filter(r => r.status === 'sim'), nao = resp.filter(r => r.status === 'nao'), talvez = resp.filter(r => r.status === 'talvez');
  const lista = (titulo, arr) => titulo + ' (' + arr.length + ')' + (arr.length ? '\n' + arr.map(r => '  • ' + r.nome).join('\n') : '');
  return '📌 *' + g.chamada.tema + '*\n' + SEP + '\n' +
    lista('✅ *VÃO/CONFIRMADOS*', sim) + '\n' + lista('🤔 *TALVEZ*', talvez) + '\n' + lista('❌ *NÃO VÃO*', nao);
}
async function confirmarpresenca(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.chamada) return ajuda(sock, msg, '🙋 *PRESENÇA*\n' + SEP + '\nNenhuma chamada aberta agora 😅\nADM abre com *$abrirchamada <tema>*');
  const bruto = semAcento(args[0] || '');
  const status = ['sim', 'vou', 'confirmo', 'presente'].includes(bruto) ? 'sim'
    : ['nao', 'falto', 'ausente'].includes(bruto) ? 'nao'
    : ['talvez', 'duvida'].includes(bruto) ? 'talvez' : null;
  if (!status) return ajuda(sock, msg, '🙋 *CONFIRMAR PRESENÇA* — ' + g.chamada.tema + '\n' + SEP + '\nUse: *$confirmarpresenca sim* • *nao* • *talvez*');
  g.chamada.respostas[idDe(sock, msg)] = { nome: nomeDe(msg), status }; salvar(d);
  const rotulo = { sim: '✅ Presença confirmada', nao: '❌ Falta registrada', talvez: '🤔 Marcado como talvez' }[status];
  await responder(sock, jidDe(msg), msg, rotulo + ', *' + nomeDe(msg) + '*! 🙋\n📌 ' + g.chamada.tema + '\n📋 Lista completa: *$listapresenca*');
}
async function listapresenca(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.chamada) return ajuda(sock, msg, '🙋 *LISTA DE PRESENÇA*\n' + SEP + '\nNenhuma chamada aberta 😅 ADM abre com *$abrirchamada <tema>*');
  await responder(sock, jidDe(msg), msg, '🙋 *LISTA DE PRESENÇA*\n' + resumoChamada(g) +
    '\n' + SEP + '\nResponder: *$confirmarpresenca sim/nao/talvez*');
}
async function chamadagp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.chamada) return ajuda(sock, msg, '🙋 *CHAMADA*\n' + SEP + '\nNenhuma chamada aberta agora.\nADM abre com *$abrirchamada <tema>*');
  const resp = Object.values(g.chamada.respostas || {});
  const conta = s => resp.filter(r => r.status === s).length;
  await responder(sock, jidDe(msg), msg, '🙋 *CHAMADA ABERTA*\n' + SEP + '\n📌 *' + g.chamada.tema + '*\n✍️ Aberta por ' + g.chamada.por + ' em ' + dataBR(g.chamada.quando) +
    '\n✅ ' + conta('sim') + ' confirmado(s) • 🤔 ' + conta('talvez') + ' talvez • ❌ ' + conta('nao') + ' não vão\n\n📋 *$listapresenca* • Responder: *$confirmarpresenca sim*');
}
async function fecharchamada(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.chamada) return ajuda(sock, msg, '🙋 Nenhuma chamada aberta pra fechar 😅');
  const resumo = resumoChamada(g);
  g.chamada = null; salvar(d);
  await responder(sock, jidDe(msg), msg, '🔒 *CHAMADA FECHADA!*\n' + resumo + '\n' + SEP + '\nValeu, pessoal! 🙌');
}

// ── Fila de espera ───────────────────────────────────────────────
async function entrarfila(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const id = idDe(sock, msg);
  const pos = g.fila.findIndex(f => f.id === id);
  if (pos >= 0) return ajuda(sock, msg, '🎟️ Você já tá na fila, *' + nomeDe(msg) + '*! Posição *' + (pos + 1) + '* de ' + g.fila.length + '.\nSair: *$sairfila*');
  if (g.fila.length >= 100) return ajuda(sock, msg, '🎟️ Fila lotada (100 pessoas) 😅 Espera um pouco!');
  g.fila.push({ id, nome: nomeDe(msg), motivo: textoArgs(args).slice(0, 80), quando: Date.now() }); salvar(d);
  await responder(sock, jidDe(msg), msg, '🎟️ *ENTROU NA FILA!* ✅\n' + SEP + '\n*' + nomeDe(msg) + '* — posição *' + g.fila.length + '*' +
    (g.fila.length > 1 ? '\n⏳ Tem ' + (g.fila.length - 1) + ' pessoa(s) na sua frente.' : '\n🥇 Você é o primeiro!') +
    '\nVer fila: *$filagp* • Sair: *$sairfila*');
}
async function sairfila(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const id = idDe(sock, msg);
  const pos = g.fila.findIndex(f => f.id === id);
  if (pos < 0) return ajuda(sock, msg, '🎟️ Você não tá na fila 😅 Entrar: *$entrarfila*');
  g.fila.splice(pos, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🎟️ *SAIU DA FILA* ✅\n*' + nomeDe(msg) + '* saiu (era o ' + (pos + 1) + 'º). Restam ' + g.fila.length + ' na fila.');
}
async function filagp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.fila.length) return ajuda(sock, msg, '🎟️ *FILA DE ESPERA*\n' + SEP + '\nFila vazia! 🎉 Entrar: *$entrarfila*');
  const linhas = g.fila.slice(0, 30).map((f, i) => (i + 1) + '. *' + f.nome + '*' + (f.motivo ? ' — ' + f.motivo : '') + (i === 0 ? ' 👈 próximo' : ''));
  await responder(sock, jidDe(msg), msg, '🎟️ *FILA DE ESPERA* (' + g.fila.length + ')\n' + SEP + '\n' + linhas.join('\n') +
    (g.fila.length > 30 ? '\n…e mais ' + (g.fila.length - 30) : '') + '\n' + SEP + '\nEntrar: *$entrarfila* • Sair: *$sairfila*');
}
async function chamarproximo(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.fila.length) return ajuda(sock, msg, '🎟️ Fila vazia, ninguém pra chamar 😅');
  const proximo = g.fila.shift(); salvar(d);
  const mencao = await mencaoDe(sock, msg, proximo.id, null);
  await enviarComMencoes(sock, msg, '🔔 *SUA VEZ!* 🎟️\n' + SEP + '\n' + mencao.texto + ' (*' + proximo.nome + '*), chegou sua vez!' +
    (proximo.motivo ? '\n📌 Motivo: ' + proximo.motivo : '') +
    '\n⏳ Restam ' + g.fila.length + ' na fila' + (g.fila.length ? ' — próximo é *' + g.fila[0].nome + '*' : '') + '.', mencao.mentions);
}
async function limparfila(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const qtd = g.fila.length; g.fila = []; salvar(d);
  await responder(sock, jidDe(msg), msg, '🧹 *FILA LIMPA!* ✅\n' + qtd + ' pessoa(s) removida(s) da fila.');
}

// ── Meta do grupo ────────────────────────────────────────────────
async function definemeta(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const par = partirPipe(textoArgs(args));
  const alvo = par ? parseFloat(par[0].replace(',', '.')) : NaN;
  if (!par || !alvo || alvo <= 0) return ajuda(sock, msg, '🎯 *DEFINIR META DO GRUPO*\n' + SEP + '\nUse: *$definemeta <número> | <título>*\nEx: $definemeta 1000 | mensagens no mês\n\nProgresso: *$metagp* • Somar: *$somarmeta <n>*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.meta = { titulo: par[1].slice(0, 120), alvo, atual: 0, quando: Date.now() }; salvar(d);
  await responder(sock, jidDe(msg), msg, '🎯 *META DEFINIDA!* 🚀\n' + SEP + '\n📌 *' + g.meta.titulo + '*\n🏁 Alvo: *' + alvo + '*\n\nBora, pessoal! Progresso em *$metagp*');
}
async function metagp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.meta) return ajuda(sock, msg, '🎯 *META DO GRUPO*\n' + SEP + '\nNenhuma meta definida 😅\nADM define com *$definemeta <número> | <título>*');
  const pct = Math.min(100, Math.round((g.meta.atual / g.meta.alvo) * 100));
  await responder(sock, jidDe(msg), msg, '🎯 *META DO GRUPO*\n' + SEP + '\n📌 *' + g.meta.titulo + '*\n' +
    barra(pct) + ' *' + pct + '%*\n📊 ' + g.meta.atual + ' de ' + g.meta.alvo +
    (pct >= 100 ? '\n\n🏆 *META BATIDA!* Parabéns, grupo! 🎉' : '\n⏳ Faltam *' + (g.meta.alvo - g.meta.atual) + '* pra bater! 💪'));
}
async function somarmeta(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseFloat(String(args[0] || '').replace(',', '.'));
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.meta) return ajuda(sock, msg, '🎯 Nenhuma meta definida. ADM define com *$definemeta <número> | <título>*');
  if (!n) return ajuda(sock, msg, '🎯 Use: *$somarmeta <número>*\nEx: $somarmeta 25 (pode ser negativo pra corrigir)');
  g.meta.atual = Math.max(0, g.meta.atual + n); salvar(d);
  const pct = Math.min(100, Math.round((g.meta.atual / g.meta.alvo) * 100));
  await responder(sock, jidDe(msg), msg, '🎯 *META ATUALIZADA!*\n' + SEP + '\n📌 *' + g.meta.titulo + '*\n' +
    barra(pct) + ' *' + pct + '%* (' + g.meta.atual + '/' + g.meta.alvo + ')' +
    (pct >= 100 ? '\n\n🏆 *META BATIDA!* 🎉🎉' : ''));
}
async function zerarmeta(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.meta) return ajuda(sock, msg, '🎯 Nenhuma meta pra zerar 😅');
  g.meta.atual = 0; salvar(d);
  await responder(sock, jidDe(msg), msg, '🎯 *META ZERADA!* 🔄\n📌 *' + g.meta.titulo + '* voltou pra 0 de ' + g.meta.alvo + '. Bora de novo! 💪');
}

// ── Desafio do grupo ─────────────────────────────────────────────
async function criardesafio(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 200);
  if (!texto) return ajuda(sock, msg, '🏅 *CRIAR DESAFIO DO GRUPO*\n' + SEP + '\nUse: *$criardesafio <desafio>*\nEx: $criardesafio Mandar uma foto do pet hoje\n\nQuem cumprir: *$cumprirdesafio* • Rank: *$rankdesafio*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.desafio = { titulo: texto, por: nomeDe(msg), quando: Date.now(), feitos: {} }; salvar(d);
  await responder(sock, jidDe(msg), msg, '🏅 *DESAFIO LANÇADO!* 🔥\n' + SEP + '\n📌 *' + texto + '*\n\nCumpriu? Marca com *$cumprirdesafio* e soma ponto no *$rankdesafio*!');
}
async function desafiogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.desafio) return ajuda(sock, msg, '🏅 *DESAFIO DO GRUPO*\n' + SEP + '\nNenhum desafio rolando 😅\nADM lança com *$criardesafio <desafio>*');
  const feitos = Object.values(g.desafio.feitos || {});
  await responder(sock, jidDe(msg), msg, '🏅 *DESAFIO DO GRUPO*\n' + SEP + '\n📌 *' + g.desafio.titulo + '*\n✍️ Lançado por ' + g.desafio.por + ' em ' + dataBR(g.desafio.quando) +
    '\n✅ Já cumpriram: *' + feitos.length + '*' + (feitos.length ? ' (' + feitos.slice(0, 10).join(', ') + ')' : '') +
    '\n\nCumpriu? *$cumprirdesafio*');
}
async function cumprirdesafio(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.desafio) return ajuda(sock, msg, '🏅 Nenhum desafio rolando agora 😅');
  const id = idDe(sock, msg);
  if (g.desafio.feitos[id]) return ajuda(sock, msg, '🏅 Você já marcou esse desafio, *' + nomeDe(msg) + '*! ✅\nRank: *$rankdesafio*');
  g.desafio.feitos[id] = nomeDe(msg);
  if (!g.desafioRank[id]) g.desafioRank[id] = { nome: nomeDe(msg), total: 0 };
  g.desafioRank[id].nome = nomeDe(msg);
  g.desafioRank[id].total += 1; salvar(d);
  await responder(sock, jidDe(msg), msg, '🏅 *DESAFIO CUMPRIDO!* 🎉\n' + SEP + '\nParabéns, *' + nomeDe(msg) + '*! +1 ponto (total: *' + g.desafioRank[id].total + '*)\n📌 ' + g.desafio.titulo + '\n🏆 Rank: *$rankdesafio*');
}
async function rankdesafio(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const lista = Object.values(g.desafioRank || {}).sort((a, b) => b.total - a.total).slice(0, 10);
  if (!lista.length) return ajuda(sock, msg, '🏆 *RANK DE DESAFIOS*\n' + SEP + '\nNinguém pontuou ainda 😅\nADM lança: *$criardesafio <desafio>*');
  const medalha = ['🥇', '🥈', '🥉'];
  const linhas = lista.map((r, i) => (medalha[i] || (i + 1) + '.') + ' *' + r.nome + '* — ' + r.total + ' desafio(s)');
  await responder(sock, jidDe(msg), msg, '🏆 *RANK DE DESAFIOS*\n' + SEP + '\n' + linhas.join('\n'));
}
async function encerrardesafio(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.desafio) return ajuda(sock, msg, '🏅 Nenhum desafio rolando pra encerrar 😅');
  const feitos = Object.values(g.desafio.feitos || {});
  const titulo = g.desafio.titulo;
  g.desafio = null; salvar(d);
  await responder(sock, jidDe(msg), msg, '🏁 *DESAFIO ENCERRADO!*\n' + SEP + '\n📌 *' + titulo + '*\n✅ Cumpriram: *' + feitos.length + '*' +
    (feitos.length ? ' (' + feitos.slice(0, 15).join(', ') + ')' : '') + '\n🏆 Rank geral: *$rankdesafio*');
}

// ── Votação rápida com contagem ──────────────────────────────────
async function abrirvotacao(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const partes = textoArgs(args).split('|').map(p => p.trim()).filter(Boolean);
  if (partes.length < 3 || partes.length > 7) {
    return ajuda(sock, msg, '🗳️ *ABRIR VOTAÇÃO*\n' + SEP + '\nUse: *$abrirvotacao pergunta | opção1 | opção2*\nEx: $abrirvotacao Qual jogo sábado? | Futebol | Vôlei | Futsal\n\n(Máximo 6 opções. Votar: *$votaropcao <número>*)');
  }
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.votacao = { pergunta: partes[0].slice(0, 200), opcoes: partes.slice(1).map(o => o.slice(0, 80)),
    por: nomeDe(msg), quando: Date.now(), votos: {} }; salvar(d);
  const linhas = g.votacao.opcoes.map((o, i) => (i + 1) + '️⃣ ' + o);
  await responder(sock, jidDe(msg), msg, '🗳️ *VOTAÇÃO ABERTA!*\n' + SEP + '\n❓ *' + g.votacao.pergunta + '*\n\n' + linhas.join('\n') +
    '\n' + SEP + '\nVotar: *$votaropcao <número>* • Parcial: *$resultadovotacao*');
}
function placarVotacao(v) {
  const contagem = v.opcoes.map(() => 0);
  for (const idx of Object.values(v.votos || {})) if (contagem[idx] !== undefined) contagem[idx]++;
  const total = contagem.reduce((a, b) => a + b, 0);
  const linhas = v.opcoes.map((o, i) => {
    const pct = total ? Math.round((contagem[i] / total) * 100) : 0;
    return (i + 1) + '. *' + o + '* — ' + contagem[i] + ' voto(s) (' + pct + '%)\n   ' + barra(pct);
  });
  return { contagem, total, texto: '❓ *' + v.pergunta + '*\n' + SEP + '\n' + linhas.join('\n') + '\n' + SEP + '\n🗳️ Total: *' + total + '* voto(s)' };
}
async function votaropcao(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.votacao) return ajuda(sock, msg, '🗳️ Nenhuma votação aberta 😅\nADM abre com *$abrirvotacao pergunta | opção1 | opção2*');
  const n = parseInt(args[0], 10);
  if (!n || n < 1 || n > g.votacao.opcoes.length) {
    return ajuda(sock, msg, '🗳️ *VOTAR* — ' + g.votacao.pergunta + '\n' + SEP + '\n' +
      g.votacao.opcoes.map((o, i) => (i + 1) + '. ' + o).join('\n') + '\n\nUse: *$votaropcao <número>*');
  }
  const id = idDe(sock, msg);
  const trocou = g.votacao.votos[id] !== undefined && g.votacao.votos[id] !== n - 1;
  g.votacao.votos[id] = n - 1; salvar(d);
  await responder(sock, jidDe(msg), msg, '🗳️ *VOTO ' + (trocou ? 'TROCADO' : 'REGISTRADO') + '!* ✅\n*' + nomeDe(msg) + '* votou em: *' + g.votacao.opcoes[n - 1] + '*\n📊 Parcial: *$resultadovotacao*');
}
async function resultadovotacao(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.votacao) return ajuda(sock, msg, '🗳️ Nenhuma votação aberta 😅');
  await responder(sock, jidDe(msg), msg, '📊 *RESULTADO PARCIAL*\n' + placarVotacao(g.votacao).texto +
    '\nVotar/trocar: *$votaropcao <número>*');
}
async function votacaogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.votacao) return ajuda(sock, msg, '🗳️ *VOTAÇÃO*\n' + SEP + '\nNenhuma votação aberta agora.\nADM abre com *$abrirvotacao pergunta | opção1 | opção2*');
  const total = Object.keys(g.votacao.votos || {}).length;
  await responder(sock, jidDe(msg), msg, '🗳️ *VOTAÇÃO ABERTA*\n' + SEP + '\n❓ *' + g.votacao.pergunta + '*\n' +
    g.votacao.opcoes.map((o, i) => (i + 1) + '. ' + o).join('\n') +
    '\n' + SEP + '\n🗳️ ' + total + ' voto(s) até agora • Aberta por ' + g.votacao.por +
    '\nVotar: *$votaropcao <número>* • Parcial: *$resultadovotacao*');
}
async function encerrarvotacao(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.votacao) return ajuda(sock, msg, '🗳️ Nenhuma votação aberta pra encerrar 😅');
  const { contagem, total, texto } = placarVotacao(g.votacao);
  const maior = Math.max(...contagem);
  const vencedoras = g.votacao.opcoes.filter((_, i) => contagem[i] === maior && maior > 0);
  g.votacao = null; salvar(d);
  await responder(sock, jidDe(msg), msg, '🏁 *VOTAÇÃO ENCERRADA!*\n' + texto +
    (total === 0 ? '\n\n😅 Ninguém votou...' : vencedoras.length === 1
      ? '\n\n🏆 *Venceu: ' + vencedoras[0] + '* 🎉'
      : '\n\n🤝 *Empate entre: ' + vencedoras.join(' e ') + '*'));
}

// ── Relatório / atividade (leitura do utils/atividade) ───────────
function perfisDoGrupo(jid) {
  try { return require('./atividade').perfisGrupo(jid) || {}; } catch (e) { return {}; }
}
async function metadataGrupo(sock, jid) {
  try { return await require('./grupo').metadata(sock, jid); } catch (e) { return null; }
}
async function relatoriogp(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = jidDe(msg);
  const meta = await metadataGrupo(sock, jid);
  const perfis = Object.values(perfisDoGrupo(jid));
  const g = grupoDe(ler(), jid);
  const totalMsg = perfis.reduce((a, p) => a + (p.mensagens || 0), 0);
  const totalCmd = perfis.reduce((a, p) => a + (p.comandos || 0), 0);
  const totalFig = perfis.reduce((a, p) => a + (p.figurinhas || 0), 0);
  const hoje = dataBR(Date.now());
  const ativosHoje = perfis.filter(p => p.ultimoVisto && dataBR(p.ultimoVisto) === hoje).length;
  const maisAtivo = [...perfis].sort((a, b) => (b.mensagens || 0) - (a.mensagens || 0))[0];
  const membros = meta && meta.participants ? meta.participants.length : null;
  const adms = meta && meta.participants ? meta.participants.filter(p => p.admin).length : null;
  await responder(sock, jid, msg, '📊 *RELATÓRIO DO GRUPO*\n' + SEP +
    (meta ? '\n👥 *' + (meta.subject || 'Grupo') + '*' : '') +
    (membros !== null ? '\n👥 Membros: *' + membros + '* (🛡️ ' + adms + ' ADM)' : '') +
    '\n💬 Mensagens registradas: *' + totalMsg + '*' +
    '\n🤖 Comandos usados: *' + totalCmd + '*' +
    '\n🖼️ Figurinhas: *' + totalFig + '*' +
    '\n🟢 Ativos hoje: *' + ativosHoje + '*' +
    (maisAtivo && maisAtivo.nome ? '\n🏆 Mais ativo: *' + maisAtivo.nome + '* (' + (maisAtivo.mensagens || 0) + ' msg)' : '') +
    '\n' + SEP +
    '\n📌 Aviso fixado: ' + (g.avisoFixado ? 'sim' : 'não') +
    ' • 🗒️ Recados: ' + g.mural.length +
    ' • 💡 Sugestões: ' + g.sugestoes.length +
    '\n🎟️ Fila: ' + g.fila.length +
    ' • 🎫 Tickets abertos: ' + g.tickets.filter(t => t.status !== 'fechado').length +
    ' • 📅 Eventos: ' + g.eventos.length +
    '\n\n🔍 Detalhes: *$inativosgp* • *$veteranosgp* • *$ativoshoje*');
}
async function inativosgp(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const jid = jidDe(msg);
  let dias = parseInt(args[0], 10);
  if (!dias || dias < 1) dias = 30;
  if (dias > 365) dias = 365;
  const corte = Date.now() - dias * 86400000;
  const perfis = perfisDoGrupo(jid);
  const inativos = Object.entries(perfis)
    .filter(([, p]) => p && p.ultimoVisto && p.ultimoVisto < corte)
    .sort((a, b) => a[1].ultimoVisto - b[1].ultimoVisto);
  const meta = await metadataGrupo(sock, jid);
  const semRegistro = meta && meta.participants
    ? Math.max(0, meta.participants.length - Object.keys(perfis).length) : null;
  if (!inativos.length) {
    return ajuda(sock, msg, '😴 *INATIVOS* (sem falar há ' + dias + '+ dias)\n' + SEP +
      '\nNinguém inativo registrado nesse período 🎉' +
      (semRegistro ? '\n\n⚠️ ' + semRegistro + ' membro(s) ainda sem registro de atividade (nunca falaram desde que o bot entrou).' : ''));
  }
  const mostrar = inativos.slice(0, 20);
  const linhas = [], mentions = [];
  for (let i = 0; i < mostrar.length; i++) {
    const [id, p] = mostrar[i];
    const mencao = await mencaoDe(sock, msg, id, p.nome || null);
    mentions.push(...mencao.mentions);
    const parados = Math.floor((Date.now() - p.ultimoVisto) / 86400000);
    linhas.push((i + 1) + '. ' + mencao.texto + ' — parado há *' + parados + ' dia(s)* (' + (p.mensagens || 0) + ' msg no total)');
  }
  await enviarComMencoes(sock, msg, '😴 *INATIVOS* (sem falar há ' + dias + '+ dias)\n' + SEP + '\n' + linhas.join('\n') +
    (inativos.length > 20 ? '\n…e mais ' + (inativos.length - 20) + ' pessoa(s)' : '') +
    '\n' + SEP + '\nTotal: *' + inativos.length + '* inativo(s)' +
    (semRegistro ? '\n⚠️ E ' + semRegistro + ' membro(s) sem nenhum registro de atividade.' : '') +
    '\n💡 Outro período: *$inativosgp 7*', mentions);
}
async function veteranosgp(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = jidDe(msg);
  const perfis = Object.entries(perfisDoGrupo(jid))
    .filter(([, p]) => p && p.primeiroVisto)
    .sort((a, b) => a[1].primeiroVisto - b[1].primeiroVisto).slice(0, 10);
  if (!perfis.length) return ajuda(sock, msg, '🏛️ *VETERANOS DO GRUPO*\n' + SEP + '\nAinda sem registro de quem chegou primeiro 😅\n(O registro começa quando a pessoa entra ou manda a 1ª mensagem.)');
  const linhas = [], mentions = [];
  for (let i = 0; i < perfis.length; i++) {
    const [id, p] = perfis[i];
    const mencao = await mencaoDe(sock, msg, id, p.nome || null);
    mentions.push(...mencao.mentions);
    linhas.push((i + 1) + '. ' + mencao.texto + ' — desde *' + dataBR(p.primeiroVisto) + '* (' + (p.mensagens || 0) + ' msg)');
  }
  await enviarComMencoes(sock, msg, '🏛️ *VETERANOS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\nOs mais antigos registrados pelo bot 👑', mentions);
}
async function exportarnomes(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = jidDe(msg);
  const nomes = [...new Set(Object.values(perfisDoGrupo(jid)).map(p => (p.nome || '').trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  if (!nomes.length) return ajuda(sock, msg, '📋 *EXPORTAR NOMES*\n' + SEP + '\nNenhum nome registrado ainda 😅\n(O bot registra o nome quando a pessoa manda mensagem.)');
  const mostrar = nomes.slice(0, 100);
  await responder(sock, jid, msg, '📋 *NOMES DO GRUPO* (' + nomes.length + ' registrados)\n' + SEP + '\n' +
    mostrar.map((n, i) => (i + 1) + '. ' + n).join('\n') +
    (nomes.length > 100 ? '\n…e mais ' + (nomes.length - 100) + ' nome(s)' : '') +
    '\n' + SEP + '\n🔒 Só nomes, sem número de ninguém.');
}
async function ativoshoje(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const perfis = Object.values(perfisDoGrupo(jidDe(msg)));
  const hoje = dataBR(Date.now());
  const ativos = perfis.filter(p => p.ultimoVisto && dataBR(p.ultimoVisto) === hoje);
  const nomes = ativos.map(p => p.nome).filter(Boolean).slice(0, 15);
  await responder(sock, jidDe(msg), msg, '🟢 *ATIVOS HOJE*\n' + SEP + '\n👥 *' + ativos.length + '* pessoa(s) falaram hoje (' + hoje + ')' +
    (nomes.length ? '\n\n' + nomes.map(n => '• ' + n).join('\n') + (ativos.length > nomes.length ? '\n…e mais gente!' : '') : '\n\nNinguém registrado hoje ainda 😅 Bora puxar assunto!'));
}
async function topfigurinhasgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const perfis = Object.entries(perfisDoGrupo(jidDe(msg)))
    .filter(([, p]) => p && (p.figurinhas || 0) > 0)
    .sort((a, b) => (b[1].figurinhas || 0) - (a[1].figurinhas || 0)).slice(0, 10);
  if (!perfis.length) return ajuda(sock, msg, '🖼️ *TOP FIGURINHAS*\n' + SEP + '\nNinguém mandou figurinha registrada ainda 😅');
  const medalha = ['🥇', '🥈', '🥉'];
  const linhas = [], mentions = [];
  for (let i = 0; i < perfis.length; i++) {
    const [id, p] = perfis[i];
    const mencao = await mencaoDe(sock, msg, id, p.nome || null);
    mentions.push(...mencao.mentions);
    linhas.push((medalha[i] || (i + 1) + '.') + ' ' + mencao.texto + ' — *' + p.figurinhas + '* figurinha(s)');
  }
  await enviarComMencoes(sock, msg, '🖼️ *TOP FIGURINHAS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n'), mentions);
}
async function resumogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const jid = jidDe(msg);
  const meta = await metadataGrupo(sock, jid);
  const g = grupoDe(ler(), jid);
  if (!meta) return ajuda(sock, msg, '👥 Não consegui ler as informações do grupo agora 😅 Tenta de novo já já.');
  const membros = (meta.participants || []).length;
  const adms = (meta.participants || []).filter(p => p.admin).length;
  await responder(sock, jid, msg, '👥 *RESUMO DO GRUPO*\n' + SEP + '\n📌 *' + (meta.subject || 'Grupo') + '*' +
    (meta.desc ? '\n📝 ' + String(meta.desc).slice(0, 200) : '') +
    '\n👥 Membros: *' + membros + '* • 🛡️ ADMs: *' + adms + '*' +
    (meta.creation ? '\n📅 Criado em: *' + dataBR(meta.creation * 1000) + '*' : '') +
    '\n' + SEP +
    '\n📌 Aviso fixado: ' + (g.avisoFixado ? 'sim (*$avisofixado*)' : 'não') +
    '\n🎯 Meta: ' + (g.meta ? g.meta.titulo + ' (' + g.meta.atual + '/' + g.meta.alvo + ')' : 'nenhuma') +
    '\n🏅 Desafio: ' + (g.desafio ? g.desafio.titulo : 'nenhum') +
    '\n🗳️ Votação: ' + (g.votacao ? 'aberta (*$votacaogp*)' : 'nenhuma') +
    '\n🎟️ Fila: ' + g.fila.length + ' pessoa(s) • 📅 Eventos: ' + g.eventos.length);
}
async function descricaogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const meta = await metadataGrupo(sock, jidDe(msg));
  if (!meta) return ajuda(sock, msg, '📝 Não consegui ler a descrição agora 😅 Tenta de novo já já.');
  if (!meta.desc) return ajuda(sock, msg, '📝 *DESCRIÇÃO DO GRUPO*\n' + SEP + '\nEsse grupo ainda não tem descrição 😅\nADM coloca com *$descgrupo <texto>*');
  await responder(sock, jidDe(msg), msg, '📝 *DESCRIÇÃO DO GRUPO*\n' + SEP + '\n📌 *' + (meta.subject || 'Grupo') + '*\n\n' + String(meta.desc).slice(0, 1000));
}

// ── Aviso agendado por horário (ADM, timer em memória) ───────────
const timersAviso = new Map();
let seqAviso = 0;
function minutosSP(agora) {
  const partes = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(agora || new Date());
  const pega = t => Number((partes.find(p => p.type === t) || {}).value || 0);
  return { min: (pega('hour') % 24) * 60 + pega('minute'), seg: pega('second') };
}
function msAteHorario(hhmm) {
  const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  const agora = minutosSP();
  let diffMin = (h * 60 + min) - agora.min;
  if (diffMin <= 0) diffMin += 1440;
  return diffMin * 60000 - agora.seg * 1000;
}
async function agendaraviso(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const horario = args[0] || '';
  const texto = args.slice(1).join(' ').trim().slice(0, 400);
  const ms = msAteHorario(horario);
  if (ms === null || !texto) return ajuda(sock, msg, '⏰ *AGENDAR AVISO*\n' + SEP + '\nUse: *$agendaraviso <HH:MM> <texto>*\nEx: $agendaraviso 19:30 Reunião do clã, todo mundo online!\n\n(Horário de Brasília, máximo 12h pra frente. Lista: *$avisosagendados*)');
  if (ms > 12 * 3600000) return ajuda(sock, msg, '⏰ Esse horário tá a mais de *12 horas* daqui 😅\nAgenda mais perto da hora, tá? (limite do aviso agendado)');
  const jid = jidDe(msg);
  const id = ++seqAviso;
  const quando = Date.now() + ms;
  const timer = setTimeout(() => {
    timersAviso.delete(id);
    sock.sendMessage(jid, { text: '⏰ *AVISO AGENDADO!* 📢\n' + SEP + '\n📌 ' + texto + '\n\n🕐 Agendado para ' + horario + ' (Brasília)' }).catch(() => {});
  }, ms);
  if (timer.unref) timer.unref();
  timersAviso.set(id, { id, jid, horario, texto, quando, timer, por: nomeDe(msg) });
  await responder(sock, jid, msg, '⏰ *AVISO AGENDADO!* ✅\n' + SEP + '\n📌 ' + texto + '\n🕐 Hoje/amanhã às *' + horario + '* (Brasília), daqui a ~' + Math.round(ms / 60000) + ' min\n🔢 Código: *' + id + '* (cancelar: *$cancelaraviso ' + id + '*)\n\n⚠️ Se o bot reiniciar antes, o aviso não dispara.');
}
async function avisosagendados(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const lista = [...timersAviso.values()].filter(a => a.jid === jidDe(msg)).sort((a, b) => a.quando - b.quando);
  if (!lista.length) return ajuda(sock, msg, '⏰ *AVISOS AGENDADOS*\n' + SEP + '\nNenhum aviso agendado 😅\nAgendar: *$agendaraviso <HH:MM> <texto>*');
  const linhas = lista.map(a => '🔢 *' + a.id + '* — 🕐 ' + a.horario + ' (em ~' + Math.max(1, Math.round((a.quando - Date.now()) / 60000)) + ' min)\n   📌 ' + a.texto + '\n   ✍️ por ' + a.por);
  await responder(sock, jidDe(msg), msg, '⏰ *AVISOS AGENDADOS* (' + lista.length + ')\n' + SEP + '\n' + linhas.join('\n\n') +
    '\n' + SEP + '\nCancelar: *$cancelaraviso <código>*');
}
async function cancelaraviso(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const id = parseInt(args[0], 10);
  const aviso = timersAviso.get(id);
  if (!id || !aviso || aviso.jid !== jidDe(msg)) return ajuda(sock, msg, '⏰ Use: *$cancelaraviso <código>*\nVeja os códigos em *$avisosagendados*');
  clearTimeout(aviso.timer); timersAviso.delete(id);
  await responder(sock, jidDe(msg), msg, '🗑️ Aviso *' + id + '* (' + aviso.horario + ') cancelado ✅\n📌 ' + aviso.texto);
}

// ── Tickets de suporte ───────────────────────────────────────────
async function ticketgp(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 400);
  if (!texto) return ajuda(sock, msg, '🎫 *SUPORTE DO GRUPO*\n' + SEP + '\nUse: *$ticketgp <seu problema>*\nEx: $ticketgp Não consigo entrar no jogo do grupo\n\nUm ADM responde aqui. Seus tickets: *$meustickets*');
  if (floodou(sock, msg, 'ticket')) return avisoFlood(sock, msg);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const id = (g.tickets.reduce((a, t) => Math.max(a, t.id || 0), 0) || 0) + 1;
  g.tickets.push({ id, autorId: idDe(sock, msg), autor: nomeDe(msg), texto, status: 'aberto', quando: Date.now(), resposta: null });
  if (g.tickets.length > 100) g.tickets = g.tickets.slice(-100);
  salvar(d);
  await responder(sock, jidDe(msg), msg, '🎫 *TICKET #' + id + ' ABERTO!* ✅\n' + SEP + '\n📌 ' + texto + '\n\n⏳ Um ADM vai responder. Acompanha com *$meustickets*');
}
async function meustickets(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const id = idDe(sock, msg);
  const meus = g.tickets.filter(t => t.autorId === id).slice(-10);
  if (!meus.length) return ajuda(sock, msg, '🎫 *MEUS TICKETS*\n' + SEP + '\nVocê não abriu nenhum ticket 😅\nPrecisa de ajuda? *$ticketgp <problema>*');
  const icone = { aberto: '🟡 aberto', respondido: '🟢 respondido', fechado: '⚫ fechado' };
  const linhas = meus.map(t => '🎫 *#' + t.id + '* — ' + (icone[t.status] || t.status) + ' (' + dataBR(t.quando) + ')\n   📌 ' + t.texto +
    (t.resposta ? '\n   💬 ADM: ' + t.resposta : ''));
  await responder(sock, jidDe(msg), msg, '🎫 *MEUS TICKETS*\n' + SEP + '\n' + linhas.join('\n\n'));
}
async function listatickets(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const abertos = g.tickets.filter(t => t.status !== 'fechado').slice(-20);
  if (!abertos.length) return ajuda(sock, msg, '🎫 *TICKETS DO GRUPO*\n' + SEP + '\nNenhum ticket aberto 🎉');
  const linhas = abertos.map(t => '🎫 *#' + t.id + '* — *' + t.autor + '* (' + dataBR(t.quando) + ', ' + t.status + ')\n   📌 ' + t.texto);
  await responder(sock, jidDe(msg), msg, '🎫 *TICKETS ABERTOS* (' + abertos.length + ')\n' + SEP + '\n' + linhas.join('\n\n') +
    '\n' + SEP + '\nResponder: *$responderticket <n> <texto>* • Fechar: *$fecharticket <n>*');
}
async function responderticket(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const texto = args.slice(1).join(' ').trim().slice(0, 400);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const ticket = g.tickets.find(t => t.id === n);
  if (!n || !texto || !ticket) return ajuda(sock, msg, '🎫 Use: *$responderticket <número> <resposta>*\nVeja os abertos em *$listatickets*');
  if (ticket.status === 'fechado') return ajuda(sock, msg, '🎫 Ticket #' + n + ' já tá fechado ⚫');
  ticket.resposta = texto; ticket.status = 'respondido'; salvar(d);
  const mencao = await mencaoDe(sock, msg, ticket.autorId, null);
  await enviarComMencoes(sock, msg, '🎫 *TICKET #' + n + ' RESPONDIDO!* 💬\n' + SEP + '\n' + mencao.texto + ' (*' + ticket.autor + '*), olha a resposta:\n📌 ' + ticket.texto + '\n💬 *ADM:* ' + texto, mencao.mentions);
}
async function fecharticket(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const ticket = g.tickets.find(t => t.id === n);
  if (!n || !ticket) return ajuda(sock, msg, '🎫 Use: *$fecharticket <número>*\nVeja os abertos em *$listatickets*');
  if (ticket.status === 'fechado') return ajuda(sock, msg, '🎫 Ticket #' + n + ' já tava fechado ⚫');
  ticket.status = 'fechado'; salvar(d);
  await responder(sock, jidDe(msg), msg, '🎫 *TICKET #' + n + ' FECHADO* ✅\n📌 ' + ticket.texto + '\n👤 De: *' + ticket.autor + '*');
}

// ── Pautas / ata / tarefas / cargos / plantão ────────────────────
async function addpauta(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 200);
  if (!texto) return ajuda(sock, msg, '🗂️ *PAUTA DE REUNIÃO*\n' + SEP + '\nUse: *$addpauta <assunto>*\nEx: $addpauta Decidir o dia do campeonato\n\nVer pautas: *$pautasgp*');
  if (floodou(sock, msg, 'pauta')) return avisoFlood(sock, msg);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (g.pautas.length >= 30) return ajuda(sock, msg, '🗂️ Pauta lotada (30 assuntos). ADM limpa com *$limparpautas*');
  g.pautas.push({ nome: nomeDe(msg), texto, quando: Date.now() }); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗂️ *PAUTA ADICIONADA!* ✅ (' + g.pautas.length + ')\n📌 ' + texto + '\nVer todas: *$pautasgp*');
}
async function pautasgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.pautas.length) return ajuda(sock, msg, '🗂️ *PAUTAS*\n' + SEP + '\nNenhum assunto pautado 😅\nAdicionar: *$addpauta <assunto>*');
  const linhas = g.pautas.map((p, i) => (i + 1) + '. *' + p.texto + '*\n   ✍️ ' + p.nome + ' • ' + dataBR(p.quando));
  await responder(sock, jidDe(msg), msg, '🗂️ *PAUTAS DA REUNIÃO* (' + g.pautas.length + ')\n' + SEP + '\n' + linhas.join('\n'));
}
async function limparpautas(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const qtd = g.pautas.length; g.pautas = []; salvar(d);
  await responder(sock, jidDe(msg), msg, '🧹 *PAUTAS LIMPAS!* ✅\n' + qtd + ' assunto(s) apagado(s).');
}
async function registrarata(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 1000);
  if (!texto) return ajuda(sock, msg, '📜 *REGISTRAR ATA*\n' + SEP + '\nUse: *$registrarata <resumo do que foi decidido>*\nEx: $registrarata Decidido: campeonato sábado 19h, inscrição até sexta\n\nTodo mundo lê com *$atagp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.ata = { texto, por: nomeDe(msg), quando: Date.now() }; salvar(d);
  await responder(sock, jidDe(msg), msg, '📜 *ATA REGISTRADA!* ✅\n' + SEP + '\n' + texto + '\n\nLer a qualquer hora: *$atagp*');
}
async function atagp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.ata) return ajuda(sock, msg, '📜 *ATA DO GRUPO*\n' + SEP + '\nNenhuma ata registrada ainda 😅\nADM registra com *$registrarata <resumo>*');
  await responder(sock, jidDe(msg), msg, '📜 *ATA DO GRUPO*\n' + SEP + '\n' + g.ata.texto +
    '\n' + SEP + '\n✍️ Registrada por ' + g.ata.por + ' em ' + dataBR(g.ata.quando));
}
async function addtarefa(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const par = partirPipe(textoArgs(args));
  const texto = par ? par[0] : textoArgs(args);
  if (!texto) return ajuda(sock, msg, '✅ *ADICIONAR TAREFA*\n' + SEP + '\nUse: *$addtarefa <tarefa>* ou *$addtarefa <tarefa> | <responsável>*\nEx: $addtarefa Montar a tabela do campeonato | João\n\nLista: *$tarefasgp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (g.tarefas.length >= 50) return ajuda(sock, msg, '✅ Lista de tarefas lotada (50). Conclua/remova alguma antes.');
  const id = (g.tarefas.reduce((a, t) => Math.max(a, t.id || 0), 0) || 0) + 1;
  g.tarefas.push({ id, texto: texto.slice(0, 200), responsavel: par ? par[1].slice(0, 60) : '', feita: false, quando: Date.now() });
  salvar(d);
  await responder(sock, jidDe(msg), msg, '✅ *TAREFA #' + id + ' ADICIONADA!*\n📌 ' + texto + (par ? '\n👤 Responsável: *' + par[1] + '*' : '') + '\nLista: *$tarefasgp*');
}
async function tarefasgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.tarefas.length) return ajuda(sock, msg, '✅ *TAREFAS DO GRUPO*\n' + SEP + '\nNenhuma tarefa 😅\nADM adiciona com *$addtarefa <tarefa>*');
  const linhas = g.tarefas.map(t => (t.feita ? '☑️' : '⬜') + ' *#' + t.id + '* ' + t.texto + (t.responsavel ? ' — 👤 ' + t.responsavel : ''));
  const feitas = g.tarefas.filter(t => t.feita).length;
  await responder(sock, jidDe(msg), msg, '✅ *TAREFAS DO GRUPO* (' + feitas + '/' + g.tarefas.length + ' feitas)\n' + SEP + '\n' + linhas.join('\n'));
}
async function concluitarefa(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const tarefa = g.tarefas.find(t => t.id === n);
  if (!n || !tarefa) return ajuda(sock, msg, '✅ Use: *$concluitarefa <número>*\nVeja a lista em *$tarefasgp*');
  tarefa.feita = !tarefa.feita; salvar(d);
  await responder(sock, jidDe(msg), msg, (tarefa.feita ? '☑️ *TAREFA CONCLUÍDA!* 🎉' : '⬜ *TAREFA REABERTA*') + '\n📌 #' + n + ' ' + tarefa.texto);
}
async function removetarefa(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const i = g.tarefas.findIndex(t => t.id === n);
  if (!n || i < 0) return ajuda(sock, msg, '✅ Use: *$removetarefa <número>*\nVeja a lista em *$tarefasgp*');
  const [fora] = g.tarefas.splice(i, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ Tarefa #' + n + ' removida: *' + fora.texto + '* ✅');
}
async function addcargo(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const alvo = jidMarcado(msg);
  const cargo = args.filter(a => !a.startsWith('@')).join(' ').trim().slice(0, 60);
  if (!alvo || !cargo) return ajuda(sock, msg, '🎖️ *CARGO INTERNO DO GRUPO*\n' + SEP + '\nUse: *$addcargo @pessoa <cargo>*\nEx: $addcargo @Maria organizadora dos jogos\n\n(É um título interno do grupo, não vira ADM do WhatsApp.)\nLista: *$cargosgp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.cargos[alvo] = { cargo, quando: Date.now() }; salvar(d);
  const mencao = await mencaoDe(sock, msg, alvo, null);
  await enviarComMencoes(sock, msg, '🎖️ *CARGO DEFINIDO!* ✅\n' + mencao.texto + ' agora é: *' + cargo + '*\nLista: *$cargosgp*', mencao.mentions);
}
async function cargosgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const entradas = Object.entries(g.cargos || {});
  if (!entradas.length) return ajuda(sock, msg, '🎖️ *CARGOS DO GRUPO*\n' + SEP + '\nNenhum cargo interno ainda 😅\nADM define com *$addcargo @pessoa <cargo>*');
  const linhas = [], mentions = [];
  for (const [id, c] of entradas.slice(0, 30)) {
    const mencao = await mencaoDe(sock, msg, id, null);
    mentions.push(...mencao.mentions);
    linhas.push('🎖️ ' + mencao.texto + ' — *' + c.cargo + '*');
  }
  await enviarComMencoes(sock, msg, '🎖️ *CARGOS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n'), mentions);
}
async function removercargo(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const alvo = jidMarcado(msg);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!alvo || !g.cargos[alvo]) return ajuda(sock, msg, '🎖️ Use: *$removercargo @pessoa*\nVeja os cargos em *$cargosgp*');
  const cargo = g.cargos[alvo].cargo;
  delete g.cargos[alvo]; salvar(d);
  const mencao = await mencaoDe(sock, msg, alvo, null);
  await enviarComMencoes(sock, msg, '🎖️ Cargo removido de ' + mencao.texto + ' (era *' + cargo + '*) ✅', mencao.mentions);
}
async function definirplantao(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const texto = textoArgs(args).slice(0, 500);
  if (!texto) return ajuda(sock, msg, '🛎️ *ESCALA DE PLANTÃO*\n' + SEP + '\nUse: *$definirplantao <escala>*\nEx: $definirplantao Seg: Maria • Ter: João • Qua: Ana\n\nTodo mundo vê com *$plantaogp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.plantao = { texto, por: nomeDe(msg), quando: Date.now() }; salvar(d);
  await responder(sock, jidDe(msg), msg, '🛎️ *PLANTÃO DEFINIDO!* ✅\n' + SEP + '\n' + texto + '\n\nVer: *$plantaogp*');
}
async function plantaogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.plantao) return ajuda(sock, msg, '🛎️ *PLANTÃO*\n' + SEP + '\nNenhuma escala definida 😅\nADM define com *$definirplantao <escala>*');
  await responder(sock, jidDe(msg), msg, '🛎️ *ESCALA DE PLANTÃO*\n' + SEP + '\n' + g.plantao.texto +
    '\n' + SEP + '\n✍️ Definida por ' + g.plantao.por + ' em ' + dataBR(g.plantao.quando));
}

// ── Eventos do grupo ─────────────────────────────────────────────
async function criarevento(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const partes = textoArgs(args).split('|').map(p => p.trim()).filter(Boolean);
  if (partes.length < 2) return ajuda(sock, msg, '📅 *CRIAR EVENTO*\n' + SEP + '\nUse: *$criarevento nome | quando | local (opcional)*\nEx: $criarevento Futebol da galera | sábado 16h | quadra do bairro\n\nConfirmar: *$confirmarevento <n> sim* • Lista: *$eventosgp*');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (g.eventos.length >= 20) return ajuda(sock, msg, '📅 Muitos eventos abertos (20). Cancele algum com *$cancelarevento <n>*');
  const id = (g.eventos.reduce((a, e) => Math.max(a, e.id || 0), 0) || 0) + 1;
  g.eventos.push({ id, nome: partes[0].slice(0, 120), quando: partes[1].slice(0, 80),
    local: (partes[2] || '').slice(0, 120), por: nomeDe(msg), confirmacoes: {} });
  salvar(d);
  await responder(sock, jidDe(msg), msg, '📅 *EVENTO #' + id + ' CRIADO!* 🎉\n' + SEP + '\n📌 *' + partes[0] + '*\n🕐 ' + partes[1] +
    (partes[2] ? '\n📍 ' + partes[2] : '') + '\n\n✅ Confirmar: *$confirmarevento ' + id + ' sim*');
}
async function eventosgp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.eventos.length) return ajuda(sock, msg, '📅 *EVENTOS DO GRUPO*\n' + SEP + '\nNenhum evento marcado 😅\nADM cria com *$criarevento nome | quando | local*');
  const linhas = g.eventos.map(e => {
    const conf = Object.values(e.confirmacoes || {});
    const sim = conf.filter(c => c.status === 'sim').length;
    return '📅 *#' + e.id + ' ' + e.nome + '*\n   🕐 ' + e.quando + (e.local ? ' • 📍 ' + e.local : '') + '\n   ✅ ' + sim + ' confirmado(s)';
  });
  await responder(sock, jidDe(msg), msg, '📅 *EVENTOS DO GRUPO*\n' + SEP + '\n' + linhas.join('\n\n') +
    '\n' + SEP + '\nConfirmar: *$confirmarevento <n> sim/nao* • Quem vai: *$listaconfirmados <n>*');
}
async function confirmarevento(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const bruto = semAcento(args[1] || 'sim');
  const status = ['nao', 'falto'].includes(bruto) ? 'nao' : ['talvez'].includes(bruto) ? 'talvez' : 'sim';
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const evento = g.eventos.find(e => e.id === n);
  if (!n || !evento) return ajuda(sock, msg, '📅 Use: *$confirmarevento <número> sim/nao/talvez*\nVeja os eventos em *$eventosgp*');
  evento.confirmacoes[idDe(sock, msg)] = { nome: nomeDe(msg), status }; salvar(d);
  const rotulo = { sim: '✅ Confirmado', nao: '❌ Não vai', talvez: '🤔 Talvez' }[status];
  await responder(sock, jidDe(msg), msg, rotulo + ' no evento *#' + n + ' ' + evento.nome + '*, *' + nomeDe(msg) + '*! 📅\nQuem vai: *$listaconfirmados ' + n + '*');
}
async function listaconfirmados(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const g = grupoDe(ler(), jidDe(msg));
  const evento = g.eventos.find(e => e.id === n);
  if (!n || !evento) return ajuda(sock, msg, '📅 Use: *$listaconfirmados <número do evento>*\nVeja os eventos em *$eventosgp*');
  const conf = Object.values(evento.confirmacoes || {});
  const lista = (titulo, s) => {
    const arr = conf.filter(c => c.status === s);
    return titulo + ' (' + arr.length + ')' + (arr.length ? '\n' + arr.map(c => '  • ' + c.nome).join('\n') : '');
  };
  await responder(sock, jidDe(msg), msg, '📅 *EVENTO #' + n + ' — ' + evento.nome + '*\n🕐 ' + evento.quando +
    (evento.local ? ' • 📍 ' + evento.local : '') + '\n' + SEP + '\n' +
    lista('✅ *CONFIRMADOS*', 'sim') + '\n' + lista('🤔 *TALVEZ*', 'talvez') + '\n' + lista('❌ *NÃO VÃO*', 'nao'));
}
async function cancelarevento(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const n = parseInt(args[0], 10);
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  const i = g.eventos.findIndex(e => e.id === n);
  if (!n || i < 0) return ajuda(sock, msg, '📅 Use: *$cancelarevento <número>*\nVeja os eventos em *$eventosgp*');
  const [fora] = g.eventos.splice(i, 1); salvar(d);
  await responder(sock, jidDe(msg), msg, '🗑️ Evento *#' + n + ' ' + fora.nome + '* cancelado ✅');
}

// ── Tempo útil: lembrete pessoal / alarme / pomodoro ─────────────
const timersPessoais = new Map();
let seqPessoal = 0;
function parseDuracao(bruto) {
  const m = String(bruto || '').toLowerCase().match(/^(\d+(?:[.,]\d+)?)(s|seg|m|min|h)?$/);
  if (!m) return null;
  let seg = parseFloat(m[1].replace(',', '.'));
  const un = m[2] || 'm'; // sem unidade = minutos (lembrete)
  if (un === 'm' || un === 'min') seg *= 60;
  if (un === 'h') seg *= 3600;
  return seg;
}
const rotuloDuracao = seg => seg >= 3600 ? (Math.round(seg / 360) / 10) + 'h'
  : seg >= 60 ? Math.round(seg / 60) + ' min' : Math.round(seg) + 's';
async function melembra(sock, msg, args) {
  const seg = parseDuracao(args[0]);
  const texto = args.slice(1).join(' ').trim().slice(0, 300);
  if (!seg || seg < 10 || seg > 86400 || !texto) {
    return ajuda(sock, msg, '⏰ *ME LEMBRA*\n' + SEP + '\nUse: *$melembra <tempo> <o quê>*\nEx: $melembra 30 tirar a roupa da máquina\nEx: $melembra 2h tomar o remédio\n\n(Sem unidade = minutos. Máximo 24h.)\nVer: *$meuslembretes* • Cancelar: *$cancelarlembrete <n>*');
  }
  const jid = jidDe(msg), dono = idDe(sock, msg), nome = nomeDe(msg);
  const id = ++seqPessoal;
  const timer = setTimeout(() => {
    timersPessoais.delete(id);
    sock.sendMessage(jid, { text: '🔔 *LEMBRETE, ' + nome + '!* ⏰\n' + SEP + '\n📌 ' + texto }, { quoted: msg }).catch(() => {});
  }, seg * 1000);
  if (timer.unref) timer.unref();
  timersPessoais.set(id, { id, jid, dono, nome, texto, quando: Date.now() + seg * 1000, timer });
  await responder(sock, jid, msg, '⏰ *LEMBRETE MARCADO!* ✅\n' + SEP + '\n📌 ' + texto + '\n🕐 Daqui a *' + rotuloDuracao(seg) + '* eu te aviso aqui, ' + nome + '!\n🔢 Código: *' + id + '*\n\n⚠️ Se o bot reiniciar antes, o lembrete não dispara.');
}
async function meuslembretes(sock, msg) {
  const dono = idDe(sock, msg);
  const lista = [...timersPessoais.values()].filter(t => t.dono === dono && t.jid === jidDe(msg))
    .sort((a, b) => a.quando - b.quando);
  if (!lista.length) return ajuda(sock, msg, '⏰ *MEUS LEMBRETES*\n' + SEP + '\nNenhum lembrete marcado aqui 😅\nMarcar: *$melembra 30 <o quê>*');
  const linhas = lista.map(t => '🔢 *' + t.id + '* — em ~' + rotuloDuracao(Math.max(1, (t.quando - Date.now()) / 1000)) + '\n   📌 ' + t.texto);
  await responder(sock, jidDe(msg), msg, '⏰ *MEUS LEMBRETES* (' + lista.length + ')\n' + SEP + '\n' + linhas.join('\n\n') +
    '\n' + SEP + '\nCancelar: *$cancelarlembrete <código>*');
}
async function cancelarlembrete(sock, msg, args) {
  const id = parseInt(args[0], 10);
  const lembrete = timersPessoais.get(id);
  if (!id || !lembrete || lembrete.dono !== idDe(sock, msg)) {
    return ajuda(sock, msg, '⏰ Use: *$cancelarlembrete <código>*\nVeja seus códigos em *$meuslembretes*');
  }
  clearTimeout(lembrete.timer); timersPessoais.delete(id);
  await responder(sock, jidDe(msg), msg, '🗑️ Lembrete *' + id + '* cancelado ✅\n📌 ' + lembrete.texto);
}
async function alarmechat(sock, msg, args) {
  const horario = args[0] || '';
  const texto = args.slice(1).join(' ').trim().slice(0, 300) || 'Acorda! ⏰';
  const ms = msAteHorario(horario);
  if (ms === null) return ajuda(sock, msg, '⏰ *ALARME NO CHAT*\n' + SEP + '\nUse: *$alarmechat <HH:MM> <texto>*\nEx: $alarmechat 07:30 acordar pra aula\n\n(Horário de Brasília, máximo 12h pra frente.)');
  if (ms > 12 * 3600000) return ajuda(sock, msg, '⏰ Esse horário tá a mais de *12 horas* daqui 😅\nO alarme do chat só marca até 12h pra frente.');
  const jid = jidDe(msg), nome = nomeDe(msg);
  const timer = setTimeout(() => {
    sock.sendMessage(jid, { text: '🔔🔔🔔 *ALARME, ' + nome + '!* ⏰\n' + SEP + '\n📌 ' + texto + '\n🕐 ' + horario + ' (Brasília)' }, { quoted: msg }).catch(() => {});
  }, ms);
  if (timer.unref) timer.unref();
  await responder(sock, jid, msg, '⏰ *ALARME MARCADO!* ✅\n' + SEP + '\n🕐 Às *' + horario + '* (Brasília), daqui a ~' + Math.round(ms / 60000) + ' min\n📌 ' + texto + '\n\n⚠️ Se o bot reiniciar antes, o alarme não toca.');
}
async function pomodoro(sock, msg, args) {
  let ciclos = parseInt(args[0], 10);
  if (!ciclos || ciclos < 1) ciclos = 1;
  if (ciclos > 4) ciclos = 4;
  const jid = jidDe(msg), nome = nomeDe(msg);
  await responder(sock, jid, msg, '🍅 *POMODORO LIGADO, ' + nome + '!*\n' + SEP +
    '\n🎯 ' + ciclos + ' ciclo(s) de *25 min de foco* + *5 min de pausa*\n📵 Celular longe e bora focar! Eu aviso a cada troca de fase.\n\n⚠️ Se o bot reiniciar, o pomodoro para.');
  let fase = 0;
  const totalFases = ciclos * 2;
  const proxima = () => {
    fase++;
    if (fase > totalFases) {
      sock.sendMessage(jid, { text: '🍅🏆 *POMODORO COMPLETO, ' + nome + '!* 🎉\n' + SEP + '\n' + ciclos + ' ciclo(s) de foco feitos. Merece um descanso de verdade! 😌' }, { quoted: msg }).catch(() => {});
      return;
    }
    const foco = fase % 2 === 1;
    const cicloAtual = Math.ceil(fase / 2);
    const duracao = (foco ? 25 : 5) * 60000;
    const timer = setTimeout(() => {
      sock.sendMessage(jid, { text: foco
        ? '🍅 *FIM DO FOCO ' + cicloAtual + '/' + ciclos + ', ' + nome + '!*\n☕ Pausa de *5 min*: levanta, bebe água, respira.'
        : '🍅 *FIM DA PAUSA, ' + nome + '!*\n🎯 Volta pro foco: *25 min* valendo!' }, { quoted: msg }).catch(() => {});
      proxima();
    }, duracao);
    if (timer.unref) timer.unref();
  };
  proxima();
}

// ── Datas e calendário ───────────────────────────────────────────
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS_SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
function parseData(bruto) {
  const m = String(bruto || '').match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  if (!m) return null;
  const dia = Number(m[1]), mes = Number(m[2]);
  let ano = m[3] ? Number(m[3]) : new Date().getFullYear();
  if (ano < 100) ano += 2000;
  const d = new Date(ano, mes - 1, dia);
  if (d.getFullYear() !== ano || d.getMonth() !== mes - 1 || d.getDate() !== dia) return null;
  return d;
}
const fmtData = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
async function quediasemana(sock, msg, args) {
  const d = args[0] ? parseData(args[0]) : new Date();
  if (!d) return ajuda(sock, msg, '📅 *DIA DA SEMANA*\n' + SEP + '\nUse: *$quediasemana <dd/mm/aaaa>*\nEx: $quediasemana 25/12/2026\n(Sem data, mostra hoje.)');
  await responder(sock, jidDe(msg), msg, '📅 *' + fmtData(d) + '* cai numa *' + DIAS_SEMANA[d.getDay()] + '*' +
    (d.getDay() === 0 || d.getDay() === 6 ? ' 🎉 (fim de semana!)' : ''));
}
async function quantosdias(sock, msg, args) {
  const a = parseData(args[0]), b = parseData(args[1]);
  if (!a || !b) return ajuda(sock, msg, '📅 *QUANTOS DIAS ENTRE DATAS*\n' + SEP + '\nUse: *$quantosdias <data1> <data2>*\nEx: $quantosdias 01/01/2026 25/12/2026');
  const dias = Math.round(Math.abs(b - a) / 86400000);
  const semanas = Math.floor(dias / 7), resto = dias % 7;
  await responder(sock, jidDe(msg), msg, '📅 *ENTRE ' + fmtData(a) + ' E ' + fmtData(b) + '*\n' + SEP +
    '\n⏳ *' + dias + ' dia(s)*' + (semanas ? ' = ' + semanas + ' semana(s)' + (resto ? ' e ' + resto + ' dia(s)' : '') : ''));
}
async function datafutura(sock, msg, args) {
  const d = parseData(args[0]);
  const n = parseInt(args[1], 10);
  if (!d || isNaN(n) || Math.abs(n) > 36500) return ajuda(sock, msg, '📅 *SOMAR DIAS NUMA DATA*\n' + SEP + '\nUse: *$datafutura <dd/mm/aaaa> <dias>*\nEx: $datafutura 20/12/2026 30\n(Pode usar número negativo pra voltar.)');
  const resultado = new Date(d.getTime() + n * 86400000);
  await responder(sock, jidDe(msg), msg, '📅 *' + fmtData(d) + '* ' + (n >= 0 ? '+' : '−') + ' ' + Math.abs(n) + ' dia(s) =\n' + SEP +
    '\n🗓️ *' + fmtData(resultado) + '* (' + DIAS_SEMANA[resultado.getDay()] + ')');
}
function agoraSP() {
  const partes = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const pega = t => Number((partes.find(p => p.type === t) || {}).value || 0);
  return { ano: pega('year'), mes: pega('month'), dia: pega('day'), hora: pega('hour') % 24, min: pega('minute') };
}
async function progressotempo(sock, msg) {
  const a = agoraSP();
  const pctDia = Math.round(((a.hora * 60 + a.min) / 1440) * 100);
  const diasMes = new Date(a.ano, a.mes, 0).getDate();
  const pctMes = Math.round((a.dia / diasMes) * 100);
  const inicioAno = new Date(a.ano, 0, 1), fimAno = new Date(a.ano + 1, 0, 1);
  const hoje = new Date(a.ano, a.mes - 1, a.dia);
  const pctAno = Math.round(((hoje - inicioAno) / (fimAno - inicioAno)) * 100);
  await responder(sock, jidDe(msg), msg, '⏳ *PROGRESSO DO TEMPO* (Brasília)\n' + SEP +
    '\n🌅 Hoje (' + String(a.hora).padStart(2, '0') + ':' + String(a.min).padStart(2, '0') + '):\n' + barra(pctDia) + ' *' + pctDia + '%*' +
    '\n📅 ' + MESES[a.mes - 1] + ' (dia ' + a.dia + '/' + diasMes + '):\n' + barra(pctMes) + ' *' + pctMes + '%*' +
    '\n🎆 Ano ' + a.ano + ':\n' + barra(pctAno) + ' *' + pctAno + '%*');
}
async function semanadoano(sock, msg) {
  const a = agoraSP();
  const hoje = new Date(Date.UTC(a.ano, a.mes - 1, a.dia));
  const diaSemana = hoje.getUTCDay() || 7;
  hoje.setUTCDate(hoje.getUTCDate() + 4 - diaSemana);
  const inicioAno = new Date(Date.UTC(hoje.getUTCFullYear(), 0, 1));
  const semana = Math.ceil((((hoje - inicioAno) / 86400000) + 1) / 7);
  const trimestre = Math.floor((a.mes - 1) / 3) + 1;
  const diasRestantes = Math.round((new Date(a.ano, 11, 31) - new Date(a.ano, a.mes - 1, a.dia)) / 86400000);
  await responder(sock, jidDe(msg), msg, '🗓️ *SEMANA DO ANO*\n' + SEP +
    '\n📅 Hoje: *' + fmtData(new Date(a.ano, a.mes - 1, a.dia)) + '* (' + DIAS_SEMANA[new Date(a.ano, a.mes - 1, a.dia).getDay()] + ')' +
    '\n🔢 Semana *' + semana + '* do ano • Trimestre *' + trimestre + '*' +
    '\n⏳ Faltam *' + diasRestantes + ' dia(s)* pra virar o ano 🎆');
}
function pascoa(ano) {
  // Algoritmo de Meeus/Jones/Butcher (computus gregoriano)
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}
async function feriadosmes(sock, msg, args) {
  const a = agoraSP();
  let mes = parseInt(args[0], 10) || a.mes;
  let ano = parseInt(args[1], 10) || a.ano;
  if (mes < 1 || mes > 12) return ajuda(sock, msg, '📅 Use: *$feriadosmes <mês> <ano>*\nEx: $feriadosmes 12 2026');
  const fixos = { '1/1': 'Confraternização Universal', '21/4': 'Tiradentes', '1/5': 'Dia do Trabalhador',
    '7/9': 'Independência do Brasil', '12/10': 'Nossa Senhora Aparecida', '2/11': 'Finados',
    '15/11': 'Proclamação da República', '20/11': 'Consciência Negra', '25/12': 'Natal' };
  const p = pascoa(ano);
  const moveis = {};
  const soma = (base, dias, nome) => {
    const d = new Date(base.getTime() + dias * 86400000);
    moveis[d.getDate() + '/' + (d.getMonth() + 1)] = nome;
  };
  soma(p, -48, 'Carnaval (segunda)');
  soma(p, -47, 'Carnaval (terça)');
  soma(p, -2, 'Sexta-feira Santa');
  soma(p, 60, 'Corpus Christi');
  const lista = [];
  const dias = new Date(ano, mes, 0).getDate();
  for (let d = 1; d <= dias; d++) {
    const chave = d + '/' + mes;
    const nome = fixos[chave] || moveis[chave];
    if (nome) lista.push('🎉 *' + String(d).padStart(2, '0') + '/' + String(mes).padStart(2, '0') + '* (' +
      DIAS_SEMANA[new Date(ano, mes - 1, d).getDay()] + ') — ' + nome);
  }
  await responder(sock, jidDe(msg), msg, '📅 *FERIADOS — ' + MESES[mes - 1].toUpperCase() + '/' + ano + '*\n' + SEP + '\n' +
    (lista.length ? lista.join('\n') : 'Nenhum feriado nacional esse mês 😅') +
    '\n' + SEP + '\n🇧🇷 Feriados nacionais (fixos + móveis). Feriado da sua cidade/estado pode variar!');
}
async function relogiobrasil(sock, msg) {
  const fusos = [['🌴 Fernando de Noronha', 'America/Noronha'], ['🏙️ Brasília / SP / RJ', 'America/Sao_Paulo'],
    ['🌊 Manaus / Cuiabá', 'America/Manaus'], ['🌳 Rio Branco (Acre)', 'America/Rio_Branco']];
  const linhas = fusos.map(([nome, tz]) => nome + ': *' +
    new Date().toLocaleTimeString('pt-BR', { timeZone: tz, hour: '2-digit', minute: '2-digit' }) + '*');
  await responder(sock, jidDe(msg), msg, '🕐 *RELÓGIO DO BRASIL*\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\n🇧🇷 O Brasil tem 4 fusos horários!');
}
async function diasuteismes(sock, msg, args) {
  const a = agoraSP();
  let mes = parseInt(args[0], 10) || a.mes;
  let ano = parseInt(args[1], 10) || a.ano;
  if (mes < 1 || mes > 12) mes = a.mes;
  const dias = new Date(ano, mes, 0).getDate();
  let uteis = 0, sabados = 0, domingos = 0;
  for (let d = 1; d <= dias; d++) {
    const ds = new Date(ano, mes - 1, d).getDay();
    if (ds === 0) domingos++; else if (ds === 6) sabados++; else uteis++;
  }
  await responder(sock, jidDe(msg), msg, '💼 *DIAS ÚTEIS — ' + MESES[mes - 1].toUpperCase() + '/' + ano + '*\n' + SEP +
    '\n💼 Dias úteis (seg–sex): *' + uteis + '*' +
    '\n🎉 Sábados: *' + sabados + '* • Domingos: *' + domingos + '*' +
    '\n📅 Total do mês: *' + dias + ' dia(s)*\n\n⚠️ Sem descontar feriados, tá?\nOutro mês: *$diasuteismes 12 2026*');
}
async function fimdesemana(sock, msg) {
  const a = agoraSP();
  const hoje = new Date(a.ano, a.mes - 1, a.dia);
  const ds = hoje.getDay();
  if (ds === 6 || ds === 0) {
    return responder(sock, jidDe(msg), msg, '🎉 *É FIM DE SEMANA!* 🥳\n' + SEP + '\nHoje é *' + DIAS_SEMANA[ds] + '* — aproveita, ' + nomeDe(msg) + '!');
  }
  const faltam = 6 - ds;
  const sabado = new Date(hoje.getTime() + faltam * 86400000);
  await responder(sock, jidDe(msg), msg, '🏖️ *FIM DE SEMANA*\n' + SEP + '\nHoje é *' + DIAS_SEMANA[ds] + '*.\n⏳ Faltam *' + faltam + ' dia(s)* pro sábado (' + fmtData(sabado) + '). Força! 💪');
}
async function proximasdatas(sock, msg, args) {
  let n = parseInt(args[0], 10);
  if (!n || n < 1) n = 7;
  if (n > 14) n = 14;
  const a = agoraSP();
  const hoje = new Date(a.ano, a.mes - 1, a.dia);
  const linhas = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(hoje.getTime() + i * 86400000);
    linhas.push((i === 0 ? '👉' : '•') + ' *' + fmtData(d) + '* — ' + DIAS_SEMANA[d.getDay()] + (i === 0 ? ' (hoje)' : i === 1 ? ' (amanhã)' : ''));
  }
  await responder(sock, jidDe(msg), msg, '🗓️ *PRÓXIMOS ' + n + ' DIAS*\n' + SEP + '\n' + linhas.join('\n'));
}
async function diasdomes(sock, msg, args) {
  const a = agoraSP();
  let mes = parseInt(args[0], 10) || a.mes;
  let ano = parseInt(args[1], 10) || a.ano;
  if (mes < 1 || mes > 12) return ajuda(sock, msg, '📅 Use: *$diasdomes <mês> <ano>*\nEx: $diasdomes 2 2028');
  const dias = new Date(ano, mes, 0).getDate();
  await responder(sock, jidDe(msg), msg, '📅 *' + MESES[mes - 1].charAt(0).toUpperCase() + MESES[mes - 1].slice(1) + ' de ' + ano + '* tem *' + dias + ' dias*' +
    (mes === 2 ? (dias === 29 ? ' (ano bissexto! 🐸)' : ' (ano comum)') : ''));
}
async function anobissexto(sock, msg, args) {
  const ano = parseInt(args[0], 10) || agoraSP().ano;
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
  await responder(sock, jidDe(msg), msg, '🐸 *ANO ' + ano + '*\n' + SEP + '\n' +
    (bissexto ? '✅ É *bissexto*: fevereiro tem *29 dias* e o ano tem 366 dias!'
      : '❌ Não é bissexto: fevereiro tem 28 dias e o ano tem 365 dias.') +
    '\n💡 Regra: divisível por 4 (e, se for por 100, só vale se for por 400 também).');
}

// ── Futebol: bolão do grupo ──────────────────────────────────────
function parsePlacar(bruto) {
  const m = String(bruto || '').toLowerCase().match(/^(\d{1,2})\s*[x:-]\s*(\d{1,2})$/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2])];
}
const sinalPlacar = p => p[0] > p[1] ? 1 : p[0] < p[1] ? -1 : 0;
async function abrirbolao(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const jogo = textoArgs(args).slice(0, 120);
  if (!jogo) return ajuda(sock, msg, '⚽ *ABRIR BOLÃO*\n' + SEP + '\nUse: *$abrirbolao <jogo>*\nEx: $abrirbolao Brasil x Argentina\n\nPalpitar: *$palpitefut 2x1* • Fechar palpites: *$fecharbolao*\nResultado: *$resultadobolao 2x1* (placar exato = 3 pts, vencedor = 1 pt)');
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  g.bolao = { jogo, por: nomeDe(msg), quando: Date.now(), aberto: true, palpites: {} }; salvar(d);
  await responder(sock, jidDe(msg), msg, '⚽ *BOLÃO ABERTO!* 🎯\n' + SEP + '\n🏟️ *' + jogo + '*\n\nPalpite: *$palpitefut 2x1*\n🏆 Placar exato = *3 pontos* • Acertar vencedor/empate = *1 ponto*\nRank geral: *$rankbolao*');
}
async function bolaogp(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.bolao) return ajuda(sock, msg, '⚽ *BOLÃO*\n' + SEP + '\nNenhum bolão rolando 😅\nADM abre com *$abrirbolao <jogo>*');
  const total = Object.keys(g.bolao.palpites || {}).length;
  await responder(sock, jidDe(msg), msg, '⚽ *BOLÃO DO GRUPO*\n' + SEP + '\n🏟️ *' + g.bolao.jogo + '*\n' +
    (g.bolao.aberto ? '🟢 Palpites *abertos* — manda o seu: *$palpitefut 2x1*' : '🔒 Palpites *fechados* — esperando o resultado!') +
    '\n🎯 ' + total + ' palpite(s) até agora • Aberto por ' + g.bolao.por +
    '\nVer palpites: *$palpitesfut* • Rank: *$rankbolao*');
}
async function palpitefut(sock, msg, args) {
  if (!await soGrupo(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.bolao) return ajuda(sock, msg, '⚽ Nenhum bolão aberto 😅\nADM abre com *$abrirbolao <jogo>*');
  if (!g.bolao.aberto) return ajuda(sock, msg, '🔒 Palpites fechados pra *' + g.bolao.jogo + '*!\nAgora é torcer 🍀 Resultado sai com *$resultadobolao*');
  const placar = parsePlacar(args[0]);
  if (!placar) return ajuda(sock, msg, '🎯 *PALPITE DO BOLÃO* — ' + g.bolao.jogo + '\n' + SEP + '\nUse: *$palpitefut <placar>*\nEx: $palpitefut 2x1');
  const id = idDe(sock, msg);
  const trocou = !!g.bolao.palpites[id];
  g.bolao.palpites[id] = { nome: nomeDe(msg), placar }; salvar(d);
  await responder(sock, jidDe(msg), msg, '🎯 *PALPITE ' + (trocou ? 'TROCADO' : 'REGISTRADO') + '!* ✅\n*' + nomeDe(msg) + '*: ' + g.bolao.jogo + ' → *' + placar[0] + ' x ' + placar[1] + '*\nVer todos: *$palpitesfut*');
}
async function palpitesfut(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  if (!g.bolao) return ajuda(sock, msg, '⚽ Nenhum bolão rolando 😅');
  const lista = Object.values(g.bolao.palpites || {});
  if (!lista.length) return ajuda(sock, msg, '🎯 *PALPITES* — ' + g.bolao.jogo + '\n' + SEP + '\nNinguém palpitou ainda 😅 Manda o seu: *$palpitefut 2x1*');
  const linhas = lista.slice(0, 40).map(p => '• *' + p.nome + '*: ' + p.placar[0] + ' x ' + p.placar[1]);
  await responder(sock, jidDe(msg), msg, '🎯 *PALPITES DO BOLÃO*\n' + SEP + '\n🏟️ *' + g.bolao.jogo + '* (' + lista.length + ')\n' + linhas.join('\n') +
    (lista.length > 40 ? '\n…e mais ' + (lista.length - 40) : ''));
}
async function fecharbolao(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.bolao) return ajuda(sock, msg, '⚽ Nenhum bolão rolando 😅');
  if (!g.bolao.aberto) return ajuda(sock, msg, '🔒 Os palpites já tão fechados!');
  g.bolao.aberto = false; salvar(d);
  const total = Object.keys(g.bolao.palpites || {}).length;
  await responder(sock, jidDe(msg), msg, '🔒 *PALPITES FECHADOS!*\n' + SEP + '\n🏟️ *' + g.bolao.jogo + '*\n🎯 ' + total + ' palpite(s) registrados.\n\nQuando acabar: *$resultadobolao <placar>*');
}
async function resultadobolao(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const d = ler(); const g = grupoDe(d, jidDe(msg));
  if (!g.bolao) return ajuda(sock, msg, '⚽ Nenhum bolão rolando 😅');
  const placar = parsePlacar(args[0]);
  if (!placar) return ajuda(sock, msg, '🏁 *RESULTADO DO BOLÃO* — ' + g.bolao.jogo + '\n' + SEP + '\nUse: *$resultadobolao <placar final>*\nEx: $resultadobolao 2x1');
  const jogo = g.bolao.jogo;
  const resultados = [];
  for (const [id, p] of Object.entries(g.bolao.palpites || {})) {
    let pontos = 0;
    if (p.placar[0] === placar[0] && p.placar[1] === placar[1]) pontos = 3;
    else if (sinalPlacar(p.placar) === sinalPlacar(placar)) pontos = 1;
    if (!g.bolaoRank[id]) g.bolaoRank[id] = { nome: p.nome, pontos: 0, exatos: 0, jogos: 0 };
    g.bolaoRank[id].nome = p.nome;
    g.bolaoRank[id].pontos += pontos;
    g.bolaoRank[id].jogos += 1;
    if (pontos === 3) g.bolaoRank[id].exatos += 1;
    if (!g.bolaoHistorico[id]) g.bolaoHistorico[id] = [];
    g.bolaoHistorico[id].push({ jogo, palpite: p.placar, resultado: placar, pontos, quando: Date.now() });
    if (g.bolaoHistorico[id].length > 20) g.bolaoHistorico[id] = g.bolaoHistorico[id].slice(-20);
    resultados.push({ nome: p.nome, palpite: p.placar, pontos });
  }
  g.bolao = null; salvar(d);
  resultados.sort((a, b) => b.pontos - a.pontos);
  const linhas = resultados.slice(0, 20).map(r =>
    (r.pontos === 3 ? '🎯' : r.pontos === 1 ? '✅' : '❌') + ' *' + r.nome + '* (' + r.palpite[0] + 'x' + r.palpite[1] + ') — +' + r.pontos + ' pt(s)');
  await responder(sock, jidDe(msg), msg, '🏁 *FIM DE JOGO!* ⚽\n' + SEP + '\n🏟️ *' + jogo + '*\n🔢 Placar final: *' + placar[0] + ' x ' + placar[1] + '*\n\n' +
    (linhas.length ? linhas.join('\n') : '😅 Ninguém tinha palpitado...') +
    '\n' + SEP + '\n🏆 Rank geral do bolão: *$rankbolao*');
}
async function rankbolao(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const lista = Object.values(g.bolaoRank || {})
    .sort((a, b) => b.pontos - a.pontos || b.exatos - a.exatos).slice(0, 10);
  if (!lista.length) return ajuda(sock, msg, '🏆 *RANK DO BOLÃO*\n' + SEP + '\nNinguém pontuou ainda 😅\nADM abre: *$abrirbolao <jogo>*');
  const medalha = ['🥇', '🥈', '🥉'];
  const linhas = lista.map((r, i) => (medalha[i] || (i + 1) + '.') + ' *' + r.nome + '* — *' + r.pontos + ' pt(s)* (🎯 ' + r.exatos + ' exato(s) em ' + r.jogos + ' jogo(s))');
  await responder(sock, jidDe(msg), msg, '🏆 *RANK DO BOLÃO*\n' + SEP + '\n' + linhas.join('\n') +
    '\n' + SEP + '\n🎯 Placar exato = 3 pts • Vencedor/empate = 1 pt');
}
async function meuspalpites(sock, msg) {
  if (!await soGrupo(sock, msg)) return;
  const g = grupoDe(ler(), jidDe(msg));
  const id = idDe(sock, msg);
  const hist = (g.bolaoHistorico || {})[id] || [];
  const rank = (g.bolaoRank || {})[id];
  if (!hist.length) return ajuda(sock, msg, '🎯 *MEUS PALPITES*\n' + SEP + '\nVocê ainda não participou de nenhum bolão aqui 😅\nQuando abrir: *$palpitefut 2x1*');
  const linhas = [...hist].reverse().slice(0, 10).map(h =>
    (h.pontos === 3 ? '🎯' : h.pontos === 1 ? '✅' : '❌') + ' *' + h.jogo + '*: palpite ' + h.palpite[0] + 'x' + h.palpite[1] +
    ' • final ' + h.resultado[0] + 'x' + h.resultado[1] + ' (+' + h.pontos + ' pt)');
  await responder(sock, jidDe(msg), msg, '🎯 *MEUS PALPITES*\n' + SEP + '\n' + linhas.join('\n') +
    (rank ? '\n' + SEP + '\n🏆 Total: *' + rank.pontos + ' pt(s)* • 🎯 ' + rank.exatos + ' exato(s) em ' + rank.jogos + ' jogo(s)' : ''));
}

// ── Futebol: leitura da base e do seu time (sem alterar nada) ────
function baseJogadores() {
  try { return require('./futebol').JOGADORES || []; } catch (e) { return []; }
}
function buscarJogador(nome) {
  const busca = semAcento(nome);
  if (!busca) return null;
  const base = baseJogadores();
  return base.find(j => semAcento(j.nome) === busca) ||
    base.filter(j => semAcento(j.nome).includes(busca)).sort((a, b) => b.overall - a.overall)[0] || null;
}
const EMOJI_RAR = { lenda: '👑', ouro: '🥇', prata: '🥈', bronze: '🥉' };
const linhaBase = j => (EMOJI_RAR[j.raridade] || '⚽') + ' *' + j.nome + '* (' + j.pos + ' • ' + j.overall + ' • ' + j.raridade + ' • ' + j.pais + ')';
function meuTimeLeitura(sock, msg) {
  const dados = db.read('futebol.json', { times: {} });
  const times = (dados && dados.times) || {};
  const meu = digitosDe(idDoRemetente(msg, sock));
  if (!meu) return null;
  if (times[meu]) return times[meu];
  for (const t of Object.values(times)) if (t && mesmoNumeroDigitos(t.dono, meu)) return t;
  return null;
}
function elencoResolvido(time) {
  const porId = new Map(baseJogadores().map(j => [j.id, j]));
  const elenco = Array.isArray(time.elenco) && time.elenco.length
    ? time.elenco
    : (time.jogadores || []).map(id => ({ id, papel: 'principal' }));
  return elenco.map(e => ({ papel: e.papel || 'principal', jogador: porId.get(e.id) })).filter(e => e.jogador);
}
async function semTime(sock, msg) {
  await ajuda(sock, msg, '⚽ Você ainda não tem time no Ultimate Team 😅\nCrie o seu: *$criartime <nome do time>* e ganhe packs grátis! 🎁');
}
async function compararjogadores(sock, msg, args) {
  const par = partirPipe(textoArgs(args));
  if (!par) return ajuda(sock, msg, '⚔️ *COMPARAR JOGADORES*\n' + SEP + '\nUse: *$compararjogadores nome1 | nome2*\nEx: $compararjogadores Messi | Cristiano Ronaldo');
  const a = buscarJogador(par[0]), b = buscarJogador(par[1]);
  if (!a || !b) return ajuda(sock, msg, '🔎 Não achei ' + (!a ? '*' + par[0] + '*' : '*' + par[1] + '*') + ' na base 😅\nConfira o nome ou busque com *$topbasefut*');
  const preco = j => Math.round(({ bronze: 100, prata: 400, ouro: 1500, lenda: 6000 }[j.raridade] || 100) * (0.7 + (j.overall % 10) / 20));
  const vencedor = a.overall === b.overall ? '🤝 *Empate no overall!*' :
    '🏆 *' + (a.overall > b.overall ? a.nome : b.nome) + '* leva no overall (+' + Math.abs(a.overall - b.overall) + ')';
  await responder(sock, jidDe(msg), msg, '⚔️ *COMPARAÇÃO DE JOGADORES*\n' + SEP + '\n' +
    linhaBase(a) + '\n💰 Valor: ' + preco(a) + ' GOLD\n\n🆚\n\n' +
    linhaBase(b) + '\n💰 Valor: ' + preco(b) + ' GOLD\n' + SEP + '\n' + vencedor +
    '\n\nBuild completa: *$verjogador <nome>*');
}
async function escalacaodossonhos(sock, msg, args) {
  const pais = textoArgs(args);
  const base = baseJogadores();
  const formacao = [['GOL', 1], ['DEF', 4], ['MEI', 3], ['ATA', 3]];
  const usados = new Set();
  const linhas = [];
  let completou = false;
  for (const [pos, qtd] of formacao) {
    let pool = base.filter(j => j.pos === pos && !usados.has(j.id));
    if (pais) {
      const doPais = pool.filter(j => semAcento(j.pais).includes(semAcento(pais)));
      if (doPais.length >= qtd) pool = doPais;
      else if (doPais.length) { pool = [...doPais, ...pool.filter(j => !doPais.includes(j))]; completou = true; }
      else completou = true;
    }
    const escolhidos = pool.sort((x, y) => y.overall - x.overall).slice(0, qtd);
    escolhidos.forEach(j => usados.add(j.id));
    linhas.push(({ GOL: '🧤 *GOLEIRO*', DEF: '🛡️ *DEFESA*', MEI: '🎯 *MEIO-CAMPO*', ATA: '⚔️ *ATAQUE*' })[pos] +
      '\n' + escolhidos.map(j => '  ' + linhaBase(j)).join('\n'));
  }
  const media = Math.round([...usados].map(id => base.find(j => j.id === id)).reduce((a, j) => a + j.overall, 0) / 11);
  await responder(sock, jidDe(msg), msg, '🌟 *ESCALAÇÃO DOS SONHOS* (4-3-3)' + (pais ? ' — ' + pais : '') + '\n' + SEP + '\n' +
    linhas.join('\n') + '\n' + SEP + '\n⭐ Overall médio: *' + media + '*' +
    (completou ? '\n⚠️ Não tinha jogador suficiente desse país em toda posição, completei com a base geral.' : '') +
    '\n💡 De um país: *$escalacaodossonhos Brasil*');
}
async function topbasefut(sock, msg, args) {
  const filtro = semAcento(textoArgs(args));
  let pool = baseJogadores();
  let titulo = 'geral';
  if (['gol', 'def', 'mei', 'ata'].includes(filtro)) { pool = pool.filter(j => j.pos === filtro.toUpperCase()); titulo = 'posição ' + filtro.toUpperCase(); }
  else if (['lenda', 'ouro', 'prata', 'bronze'].includes(filtro)) { pool = pool.filter(j => j.raridade === filtro); titulo = 'raridade ' + filtro; }
  else if (filtro) { pool = pool.filter(j => semAcento(j.pais).includes(filtro)); titulo = 'país: ' + textoArgs(args); }
  if (!pool.length) return ajuda(sock, msg, '🔎 Nada encontrado com esse filtro 😅\nUse: *$topbasefut* • *$topbasefut ATA* • *$topbasefut lenda* • *$topbasefut Brasil*');
  const top = [...pool].sort((a, b) => b.overall - a.overall).slice(0, 10);
  const medalha = ['🥇', '🥈', '🥉'];
  await responder(sock, jidDe(msg), msg, '🏆 *TOP 10 DA BASE* (' + titulo + ')\n' + SEP + '\n' +
    top.map((j, i) => (medalha[i] || (i + 1) + '.') + ' ' + linhaBase(j)).join('\n') +
    '\n' + SEP + '\n📚 Base com ' + baseJogadores().length + ' jogadores • Contratar: *$contratarjogador <nome>*');
}
async function jogadorespais(sock, msg, args) {
  const pais = textoArgs(args);
  if (!pais) return ajuda(sock, msg, '🌍 *JOGADORES POR PAÍS*\n' + SEP + '\nUse: *$jogadorespais <país>*\nEx: $jogadorespais Brasil');
  const pool = baseJogadores().filter(j => semAcento(j.pais).includes(semAcento(pais)));
  if (!pool.length) return ajuda(sock, msg, '🌍 Nenhum jogador de *' + pais + '* na base 😅');
  const top = [...pool].sort((a, b) => b.overall - a.overall).slice(0, 15);
  await responder(sock, jidDe(msg), msg, '🌍 *JOGADORES — ' + top[0].pais.toUpperCase() + '* (' + pool.length + ' na base)\n' + SEP + '\n' +
    top.map((j, i) => (i + 1) + '. ' + linhaBase(j)).join('\n') +
    (pool.length > 15 ? '\n…e mais ' + (pool.length - 15) + ' jogador(es)' : ''));
}
async function buscarposicaofut(sock, msg, args) {
  const pos = semAcento(args[0] || '').toUpperCase();
  const minimo = parseInt(args[1], 10) || 0;
  if (!['GOL', 'DEF', 'MEI', 'ATA'].includes(pos)) {
    return ajuda(sock, msg, '🔎 *BUSCAR POR POSIÇÃO*\n' + SEP + '\nUse: *$buscarposicaofut <GOL/DEF/MEI/ATA> [overall mínimo]*\nEx: $buscarposicaofut DEF 85');
  }
  const pool = baseJogadores().filter(j => j.pos === pos && j.overall >= minimo)
    .sort((a, b) => b.overall - a.overall);
  if (!pool.length) return ajuda(sock, msg, '🔎 Nenhum ' + pos + ' com overall ' + minimo + '+ na base 😅');
  await responder(sock, jidDe(msg), msg, '🔎 *' + pos + ' NA BASE*' + (minimo ? ' (overall ' + minimo + '+)' : '') + ' — ' + pool.length + ' jogador(es)\n' + SEP + '\n' +
    pool.slice(0, 15).map((j, i) => (i + 1) + '. ' + linhaBase(j)).join('\n') +
    (pool.length > 15 ? '\n…e mais ' + (pool.length - 15) : ''));
}
function titularesDe(time) {
  const elenco = elencoResolvido(time);
  let titulares = elenco.filter(e => e.papel === 'principal').map(e => e.jogador);
  if (titulares.length < 5) titulares = elenco.map(e => e.jogador).sort((a, b) => b.overall - a.overall).slice(0, 11);
  return titulares;
}
async function setoresmeutime(sock, msg) {
  const time = meuTimeLeitura(sock, msg);
  if (!time) return semTime(sock, msg);
  const titulares = titularesDe(time);
  const setores = [['GOL', '🧤 Goleiro'], ['DEF', '🛡️ Defesa'], ['MEI', '🎯 Meio-campo'], ['ATA', '⚔️ Ataque']];
  const linhas = setores.map(([pos, rotulo]) => {
    const doSetor = titulares.filter(j => j.pos === pos);
    if (!doSetor.length) return rotulo + ': — ninguém escalado —';
    const media = Math.round(doSetor.reduce((a, j) => a + j.overall, 0) / doSetor.length);
    return rotulo + ' (' + doSetor.length + '): média *' + media + '*\n' + barra(media) + '\n' +
      doSetor.sort((a, b) => b.overall - a.overall).map(j => '   ' + linhaBase(j)).join('\n');
  });
  const forca = titulares.length ? Math.round(titulares.reduce((a, j) => a + j.overall, 0) / titulares.length) : 0;
  await responder(sock, jidDe(msg), msg, '📊 *SETORES — ' + time.nome + '*\n' + SEP + '\n' + linhas.join('\n\n') +
    '\n' + SEP + '\n💪 Força dos titulares: *' + forca + '*');
}
async function analiseelenco(sock, msg) {
  const time = meuTimeLeitura(sock, msg);
  if (!time) return semTime(sock, msg);
  const elenco = elencoResolvido(time);
  const titulares = titularesDe(time);
  const forca = titulares.length ? Math.round(titulares.reduce((a, j) => a + j.overall, 0) / titulares.length) : 0;
  const medias = ['GOL', 'DEF', 'MEI', 'ATA'].map(pos => {
    const doSetor = titulares.filter(j => j.pos === pos);
    return { pos, media: doSetor.length ? Math.round(doSetor.reduce((a, j) => a + j.overall, 0) / doSetor.length) : 0, qtd: doSetor.length };
  }).filter(s => s.qtd > 0);
  const forte = [...medias].sort((a, b) => b.media - a.media)[0];
  const fraco = [...medias].sort((a, b) => a.media - b.media)[0];
  const craque = [...elenco].sort((a, b) => b.jogador.overall - a.jogador.overall)[0];
  const lesionados = Object.entries(time.lesionados || {}).filter(([, ate]) => ate > Date.now()).length;
  const rotuloPos = { GOL: 'goleiro 🧤', DEF: 'defesa 🛡️', MEI: 'meio-campo 🎯', ATA: 'ataque ⚔️' };
  await responder(sock, jidDe(msg), msg, '🔍 *ANÁLISE DO ELENCO — ' + time.nome + '*\n' + SEP +
    '\n💪 Força dos titulares: *' + forca + '*' +
    '\n👥 Elenco: *' + elenco.length + '/30* jogador(es)' +
    (craque ? '\n🌟 Craque: ' + linhaBase(craque.jogador) : '') +
    (forte ? '\n✅ Setor mais forte: *' + rotuloPos[forte.pos] + '* (média ' + forte.media + ')' : '') +
    (fraco && fraco.pos !== (forte && forte.pos) ? '\n⚠️ Setor pra reforçar: *' + rotuloPos[fraco.pos] + '* (média ' + fraco.media + ')' : '') +
    '\n🏥 Lesionados agora: *' + lesionados + '*' +
    '\n🪙 GOLD: *' + (time.moedas || 0) + '*' +
    '\n' + SEP +
    '\n💡 Reforço: *$buscarposicaofut ' + (fraco ? fraco.pos : 'ATA') + ' ' + Math.max(60, forca) + '* • Loja: *$lojajogador*');
}
async function raridadeselenco(sock, msg) {
  const time = meuTimeLeitura(sock, msg);
  if (!time) return semTime(sock, msg);
  const elenco = elencoResolvido(time);
  const preco = j => Math.round(({ bronze: 100, prata: 400, ouro: 1500, lenda: 6000 }[j.raridade] || 100) * (0.7 + (j.overall % 10) / 20));
  const contagem = { lenda: 0, ouro: 0, prata: 0, bronze: 0 };
  let valor = 0;
  for (const e of elenco) { contagem[e.jogador.raridade] = (contagem[e.jogador.raridade] || 0) + 1; valor += preco(e.jogador); }
  await responder(sock, jidDe(msg), msg, '💎 *RARIDADES DO ELENCO — ' + time.nome + '*\n' + SEP +
    '\n👑 Lendas: *' + contagem.lenda + '*\n🥇 Ouro: *' + contagem.ouro + '*\n🥈 Prata: *' + contagem.prata + '*\n🥉 Bronze: *' + contagem.bronze + '*' +
    '\n' + SEP + '\n💰 Valor estimado do elenco: *' + valor.toLocaleString('pt-BR') + ' GOLD*' +
    '\n👥 Total: ' + elenco.length + ' jogador(es)');
}
async function paiseselenco(sock, msg) {
  const time = meuTimeLeitura(sock, msg);
  if (!time) return semTime(sock, msg);
  const elenco = elencoResolvido(time);
  const contagem = {};
  for (const e of elenco) contagem[e.jogador.pais] = (contagem[e.jogador.pais] || 0) + 1;
  const lista = Object.entries(contagem).sort((a, b) => b[1] - a[1]);
  await responder(sock, jidDe(msg), msg, '🌍 *NACIONALIDADES — ' + time.nome + '*\n' + SEP + '\n' +
    lista.map(([pais, qtd]) => '• *' + pais + '*: ' + qtd + ' jogador(es)').join('\n') +
    '\n' + SEP + '\n🌐 ' + lista.length + ' país(es) no elenco');
}
async function lesionadosmeutime(sock, msg) {
  const time = meuTimeLeitura(sock, msg);
  if (!time) return semTime(sock, msg);
  const porId = new Map(baseJogadores().map(j => [j.id, j]));
  const lesionados = Object.entries(time.lesionados || {})
    .filter(([, ate]) => ate > Date.now())
    .map(([id, ate]) => ({ jogador: porId.get(id), ate }))
    .filter(x => x.jogador)
    .sort((a, b) => a.ate - b.ate);
  if (!lesionados.length) return ajuda(sock, msg, '🏥 *DEPARTAMENTO MÉDICO — ' + time.nome + '*\n' + SEP + '\nNinguém lesionado! 🎉 Elenco inteiro à disposição 💪');
  await responder(sock, jidDe(msg), msg, '🏥 *LESIONADOS — ' + time.nome + '*\n' + SEP + '\n' +
    lesionados.map(x => '🚑 ' + linhaBase(x.jogador) + '\n   Volta em: *' + dataBR(x.ate) + '*').join('\n') +
    '\n' + SEP + '\n💡 Monte os melhores disponíveis com *$iatime*');
}
async function capitaofut(sock, msg, args) {
  const d = ler();
  const id = idDe(sock, msg);
  if (!d.pessoais[id]) d.pessoais[id] = {};
  const nome = textoArgs(args);
  if (!nome) {
    const atual = d.pessoais[id].capitao;
    if (!atual) return ajuda(sock, msg, '©️ *CAPITÃO DO SEU TIME*\n' + SEP + '\nNenhum capitão definido 😅\nDefinir: *$capitaofut <nome do jogador>*');
    return responder(sock, jidDe(msg), msg, '©️ *CAPITÃO*\n' + SEP + '\n🎖️ *' + atual + '* usa a braçadeira do seu time!\nTrocar: *$capitaofut <nome>* • Tirar: *$capitaofut remover*');
  }
  if (semAcento(nome) === 'remover') {
    delete d.pessoais[id].capitao; salvar(d);
    return responder(sock, jidDe(msg), msg, '©️ Braçadeira retirada. Time sem capitão definido.');
  }
  const time = meuTimeLeitura(sock, msg);
  if (time) {
    const elenco = elencoResolvido(time);
    const achado = elenco.find(e => semAcento(e.jogador.nome).includes(semAcento(nome)));
    if (!achado) return ajuda(sock, msg, '🔎 *' + nome + '* não tá no seu elenco 😅\nVeja quem tem: *$elenco*');
    d.pessoais[id].capitao = achado.jogador.nome; salvar(d);
    return responder(sock, jidDe(msg), msg, '©️ *NOVO CAPITÃO!* 🎖️\n' + SEP + '\n' + linhaBase(achado.jogador) + '\nAgora usa a braçadeira do *' + time.nome + '*!');
  }
  const jogador = buscarJogador(nome);
  d.pessoais[id].capitao = jogador ? jogador.nome : nome.slice(0, 60); salvar(d);
  await responder(sock, jidDe(msg), msg, '©️ *CAPITÃO DEFINIDO!* 🎖️\n*' + d.pessoais[id].capitao + '* usa a braçadeira!\n(Crie seu time com *$criartime <nome>* pra valer no Ultimate Team.)');
}

// ── Futebol: formações, posições e regras ────────────────────────
const FORMACOES = {
  '433': ['4-3-3', '4 defensores, 3 meias e 3 atacantes (2 pontas + centroavante).', 'Pressão alta e ataque pelas pontas. Pede pontas rápidos e laterais que apoiam.', 'Times ofensivos e com elenco veloz.'],
  '442': ['4-4-2', '4 defensores, 4 meias (2 volantes + 2 meias abertos) e 2 atacantes.', 'Equilíbrio total: marca com duas linhas de 4 e ataca com dupla de frente.', 'Quem quer segurança sem abrir mão do ataque.'],
  '352': ['3-5-2', '3 zagueiros, 5 meias (alas fazem o corredor inteiro) e 2 atacantes.', 'Domina o meio-campo e libera os alas. Exige alas com fôlego absurdo.', 'Contra times com 2 atacantes ou pra povoar o meio.'],
  '4231': ['4-2-3-1', '4 defensores, 2 volantes, 3 meias ofensivos e 1 centroavante.', 'A formação mais usada no mundo: protege a defesa e tem meia de ligação livre.', 'Quase qualquer elenco — é o "padrão" moderno.'],
  '343': ['3-4-3', '3 zagueiros, 4 meias (alas) e 3 atacantes.', 'Muita gente na frente e saída de bola com 3. Arriscada se os alas não voltarem.', 'Times que querem sufocar o adversário no campo dele.'],
  '541': ['5-4-1', '5 defensores, 4 meias e 1 atacante isolado.', 'Retranca organizada: fecha tudo e joga no contra-ataque.', 'Segurar resultado ou enfrentar time muito mais forte.'],
};
async function formacoesfut(sock, msg, args) {
  const chave = String(args[0] || '').replace(/[^0-9]/g, '');
  if (!chave || !FORMACOES[chave]) {
    return ajuda(sock, msg, '📋 *FORMAÇÕES DO FUTEBOL*\n' + SEP + '\n' +
      Object.values(FORMACOES).map(f => '• *$formacoesfut ' + f[0].replace(/-/g, '') + '* — ' + f[0]).join('\n') +
      '\n' + SEP + '\nEx: $formacoesfut 433');
  }
  const f = FORMACOES[chave];
  await responder(sock, jidDe(msg), msg, '📋 *FORMAÇÃO ' + f[0] + '*\n' + SEP +
    '\n👥 Como monta: ' + f[1] + '\n🎯 Estilo: ' + f[2] + '\n✅ Ideal pra: ' + f[3]);
}
const POSICOES_FUT = {
  gol: ['Goleiro (GOL)', 'Defende o gol, sai nas bolas aéreas e hoje também inicia a jogada com os pés. Único que pode usar as mãos (dentro da área).'],
  zag: ['Zagueiro (ZAG)', 'Marca os atacantes, ganha bola aérea e cobre os laterais. Precisa de posicionamento e força.'],
  le: ['Lateral-esquerdo (LE)', 'Defende o lado esquerdo e apoia o ataque pelo corredor. Corre o campo todo o jogo inteiro.'],
  ld: ['Lateral-direito (LD)', 'Defende o lado direito e apoia o ataque pelo corredor. Corre o campo todo o jogo inteiro.'],
  vol: ['Volante (VOL)', 'Protege a defesa, rouba bola e distribui o primeiro passe. É o "cão de guarda" do meio.'],
  mc: ['Meia central (MC)', 'Liga defesa e ataque, dita o ritmo e chega de trás pra chutar.'],
  mei: ['Meia ofensivo (MEI)', 'O camisa 10: cria jogadas, dá o último passe e aparece pra finalizar.'],
  pe: ['Ponta-esquerda (PE)', 'Ataca pelo lado esquerdo, parte pra cima do lateral e cruza ou corta pra dentro.'],
  pd: ['Ponta-direita (PD)', 'Ataca pelo lado direito, parte pra cima do lateral e cruza ou corta pra dentro.'],
  ca: ['Centroavante (CA)', 'O homem-gol: fica na área, faz pivô e finaliza as jogadas. Vive de posicionamento.'],
};
async function posicoesfut(sock, msg, args) {
  const chave = semAcento(args[0] || '');
  if (!chave || !POSICOES_FUT[chave]) {
    return ajuda(sock, msg, '📍 *POSIÇÕES DO FUTEBOL*\n' + SEP + '\n' +
      Object.entries(POSICOES_FUT).map(([k, v]) => '• *$posicoesfut ' + k + '* — ' + v[0]).join('\n'));
  }
  const p = POSICOES_FUT[chave];
  await responder(sock, jidDe(msg), msg, '📍 *' + p[0].toUpperCase() + '*\n' + SEP + '\n' + p[1] +
    '\n\n🔎 Melhores da base nessa posição: *$topbasefut ' + (['gol'].includes(chave) ? 'GOL' : ['zag', 'le', 'ld'].includes(chave) ? 'DEF' : ['vol', 'mc', 'mei'].includes(chave) ? 'MEI' : 'ATA') + '*');
}
async function regrasfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '📖 *REGRAS DO FUTEBOL*\n' + SEP +
    '\nEscolhe um tema que eu explico direitinho:\n' +
    '\n🚩 *$impedimentofut* — a regra mais polêmica' +
    '\n📺 *$varfut* — quando o VAR pode entrar' +
    '\n🟨 *$cartoesfut* — amarelo, vermelho e suspensão' +
    '\n🔄 *$substituicoesfut* — quantas trocas valem' +
    '\n⏱️ *$prorrogacaofut* — prorrogação e pênaltis' +
    '\n↩️ *$saidasfut* — lateral, escanteio e tiro de meta' +
    '\n🏟️ *$futsalfut* — futsal x campo');
}
async function impedimentofut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🚩 *IMPEDIMENTO*\n' + SEP +
    '\nUm jogador tá impedido quando, *no momento do passe* de um companheiro, ele está:' +
    '\n• No campo de ataque, E' +
    '\n• Mais perto da linha do gol que a bola E que o penúltimo defensor (geralmente o goleiro é o último).' +
    '\n\n📌 Não existe impedimento em: tiro de meta, escanteio e lateral.' +
    '\n📌 Estar impedido não é falta sozinho: só apita se ele participar da jogada.' +
    '\n📌 Empatado com o defensor = posição legal (vale o ataque!).');
}
async function varfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '📺 *VAR — ÁRBITRO DE VÍDEO*\n' + SEP +
    '\nO VAR só pode revisar *4 tipos* de lance:' +
    '\n⚽ Gol (foi válido?)' +
    '\n🎯 Pênalti (marcou ou deixou de marcar?)' +
    '\n🟥 Cartão vermelho direto' +
    '\n👤 Confusão de identidade (puniu o jogador errado)' +
    '\n\n📌 Erro precisa ser *claro e óbvio* pra mudar a decisão.' +
    '\n📌 Quem decide no fim é o árbitro de campo — o VAR só recomenda.' +
    '\n📌 Impedimento é checado com linhas: é fato, não interpretação.');
}
async function cartoesfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🟨🟥 *CARTÕES NO FUTEBOL*\n' + SEP +
    '\n🟨 *Amarelo*: falta dura, reclamação, retardar o jogo, simulação...\n   Dois amarelos no mesmo jogo = vermelho e rua!' +
    '\n🟥 *Vermelho direto*: falta violenta, impedir chance clara de gol com falta, cuspir, agressão...' +
    '\n\n📌 Expulso não pode ser substituído: o time fica com um a menos.' +
    '\n📌 Em campeonatos, acumular amarelos em jogos diferentes também suspende (geralmente 3).');
}
async function substituicoesfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🔄 *SUBSTITUIÇÕES*\n' + SEP +
    '\n📌 Hoje são *5 substituições* por time (em até 3 paradas, fora o intervalo).' +
    '\n📌 Na prorrogação, ganha *1 troca extra* (a 6ª).' +
    '\n📌 Jogador substituído não volta mais pro jogo.' +
    '\n📌 Concussão (batida na cabeça): troca extra especial, sem gastar as 5.' +
    '\n\n💡 Antes eram só 3 — mudou na pandemia e ficou.');
}
async function prorrogacaofut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '⏱️ *PRORROGAÇÃO E PÊNALTIS*\n' + SEP +
    '\n📌 Em mata-mata empatado: *2 tempos de 15 min* de prorrogação.' +
    '\n📌 Não tem mais gol de ouro: joga os 30 min inteiros.' +
    '\n📌 Continuou empatado? *Disputa de pênaltis*: 5 cobranças pra cada, alternadas.' +
    '\n📌 Empatou nas 5? Vai pra morte súbita: errou e o outro fez, acabou.' +
    '\n📌 Goleiro pode cobrar pênalti também (e já decidiu título assim!).');
}
async function saidasfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '↩️ *SAÍDAS DE BOLA*\n' + SEP +
    '\n🙌 *Lateral*: bola saiu pela linha do lado. Cobra com as duas mãos, pés no chão. Não vale gol direto de lateral!' +
    '\n🚩 *Escanteio*: defensor tocou por último e a bola saiu pela linha de fundo. Vale gol olímpico (direto do escanteio)!' +
    '\n🧤 *Tiro de meta*: atacante tocou por último e saiu pela linha de fundo. O goleiro repõe a bola.' +
    '\n\n📌 Nessas 3 saídas *não existe impedimento* no lance seguinte.');
}
async function futsalfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🏟️ *FUTSAL x CAMPO*\n' + SEP +
    '\n👥 Jogadores: futsal *5x5* • campo *11x11*' +
    '\n⏱️ Tempo: futsal *2x20 min* (cronômetro para) • campo *2x45 min*' +
    '\n🔄 Trocas: futsal *ilimitadas* (entra e sai) • campo *5*' +
    '\n🚫 Impedimento: futsal *não tem* • campo tem' +
    '\n⚠️ Faltas: no futsal, a partir da *6ª falta* do time no tempo vira tiro livre direto sem barreira!' +
    '\n🧤 Goleiro-linha: no futsal o goleiro joga muito com os pés e vira jogador de linha.');
}
const CURIOSIDADES_FUT = [
  'Pelé é o único jogador tricampeão mundial (1958, 1962 e 1970).',
  'O gol mais rápido da história das Copas foi de Hakan Şükür, da Turquia, aos 11 segundos contra a Coreia do Sul em 2002.',
  'A primeira Copa do Mundo foi em 1930, no Uruguai — e o Uruguai ganhou.',
  'O Brasil é a única seleção que jogou TODAS as Copas do Mundo.',
  'Marta é a maior artilheira da história das Copas do Mundo femininas, com 17 gols.',
  'O Maracanazo (1950): o Brasil precisava só empatar a final em casa contra o Uruguai, perdeu de 2x1 e o estádio silenciou.',
  'Um jogo de futebol já foi decidido por moeda: a semifinal da Euro 1968, Itália x URSS, empatou e a Itália avançou no cara ou coroa.',
  'O cartão amarelo e o vermelho foram inspirados em semáforo, ideia do árbitro inglês Ken Aston em 1966.',
  'Rogério Ceni, goleiro, fez mais de 100 gols na carreira cobrando falta e pênalti.',
  'A bola da Copa de 1970, a Telstar, foi a primeira com gomos pretos e brancos — pra aparecer bem na TV.',
  'O futebol feminino foi proibido no Brasil por lei de 1941 até 1979.',
  'A maior goleada em Copa foi Hungria 10x1 El Salvador, em 1982.',
  'Pelé, Vavá, Breitner, Zidane e Mbappé marcaram gol em duas finais de Copa diferentes.',
  'O primeiro gol da história das Copas foi do francês Lucien Laurent, em 1930.',
  'Em 1969, uma guerra entre Honduras e El Salvador ficou conhecida como "Guerra do Futebol" após jogos das eliminatórias.',
  'O goleiro Yashin, da URSS, é o único goleiro que ganhou a Bola de Ouro (1963).',
  'A trave tem 7,32m de largura e 2,44m de altura — medidas em jardas (8 x 2,66) desde o século XIX.',
  'Cristiano Ronaldo é o maior artilheiro da história do futebol de seleções.',
  'O apito do árbitro só entrou no futebol em 1878; antes ele gritava e acenava com lenço.',
  'Na Copa de 1938, a Itália jogou um jogo de uniforme preto por ordem do regime fascista.',
];
async function curiosidadesfut(sock, msg) {
  const item = CURIOSIDADES_FUT[Math.floor(Math.random() * CURIOSIDADES_FUT.length)];
  await responder(sock, jidDe(msg), msg, '🤯 *CURIOSIDADE DO FUTEBOL*\n' + SEP + '\n' + item +
    '\n\nManda *$curiosidadesfut* de novo pra outra!');
}
async function historiafut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '📜 *HISTÓRIA DO FUTEBOL*\n' + SEP +
    '\n🏴󐁧󐁢󐁥󐁮󐁧󐁿 *1863* — Nasce o futebol moderno na Inglaterra, com regras escritas.' +
    '\n🇧🇷 *1894* — Charles Miller traz bolas e regras pro Brasil.' +
    '\n🌍 *1904* — Fundação da FIFA, em Paris.' +
    '\n🏆 *1930* — Primeira Copa do Mundo, no Uruguai.' +
    '\n⭐ *1958* — Brasil ganha a 1ª Copa, com Pelé aos 17 anos.' +
    '\n📺 *1970* — Copa no México, primeira transmitida em cores; Brasil tricampeão.' +
    '\n👩 *1991* — Primeira Copa do Mundo feminina, na China.' +
    '\n🖥️ *2018* — VAR estreia em Copa do Mundo, na Rússia.');
}
async function copadomundofut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🏆 *COPA DO MUNDO — CAMPEÕES* (até 2022)\n' + SEP +
    '\n🇧🇷 Brasil: *5* (1958, 1962, 1970, 1994, 2002)' +
    '\n🇩🇪 Alemanha: *4* (1954, 1974, 1990, 2014)' +
    '\n🇮🇹 Itália: *4* (1934, 1938, 1982, 2006)' +
    '\n🇦🇷 Argentina: *3* (1978, 1986, 2022)' +
    '\n🇫🇷 França: *2* (1998, 2018)' +
    '\n🇺🇾 Uruguai: *2* (1930, 1950)' +
    '\n🏴󐁧󐁢󐁥󐁮󐁧󐁿 Inglaterra: *1* (1966)' +
    '\n🇪🇸 Espanha: *1* (2010)' +
    '\n' + SEP + '\n👑 Só 8 seleções já levantaram a taça!');
}
async function selecaobrasilfut(sock, msg) {
  await responder(sock, jidDe(msg), msg, '🇧🇷 *SELEÇÃO BRASILEIRA*\n' + SEP +
    '\n🏆 Copas do Mundo: *5* (1958, 1962, 1970, 1994, 2002) — recorde mundial!' +
    '\n🏆 Copa América: *9 títulos* (o último em 2019)' +
    '\n🏆 Copa das Confederações: *4 títulos* (recorde)' +
    '\n🥇 Olimpíadas: ouro em 2016 (em casa!) e 2020' +
    '\n⭐ Única seleção presente em *todas* as Copas' +
    '\n👑 Maior nome: Pelé, o Rei do Futebol' +
    '\n\n🌟 Escalação dos sonhos brasileira: *$escalacaodossonhos Brasil*');
}
async function craquesbrasilfut(sock, msg) {
  const pool = baseJogadores().filter(j => semAcento(j.pais) === 'brasil')
    .sort((a, b) => b.overall - a.overall).slice(0, 15);
  await responder(sock, jidDe(msg), msg, '🇧🇷 *CRAQUES DO BRASIL NA BASE*\n' + SEP + '\n' +
    pool.map((j, i) => (i + 1) + '. ' + linhaBase(j)).join('\n') +
    '\n' + SEP + '\nContratar pro seu time: *$contratarjogador <nome>*');
}
async function simularjogo(sock, msg, args) {
  const texto = textoArgs(args);
  const partes = texto.split(/\s+x\s+/i).map(p => p.trim()).filter(Boolean);
  if (partes.length !== 2) return ajuda(sock, msg, '🎲 *SIMULAR JOGO*\n' + SEP + '\nUse: *$simularjogo TimeA x TimeB*\nEx: $simularjogo Brasil x Argentina\n\n(Simulação de brincadeira, placar sorteado!)');
  const [timeA, timeB] = [partes[0].slice(0, 40), partes[1].slice(0, 40)];
  const sortearGols = () => {
    const r = Math.random();
    return r < 0.28 ? 0 : r < 0.58 ? 1 : r < 0.80 ? 2 : r < 0.92 ? 3 : r < 0.98 ? 4 : 5;
  };
  const golsA = sortearGols(), golsB = sortearGols();
  const eventos = [];
  const minutos = new Set();
  const minutoLivre = () => { let m; do { m = 1 + Math.floor(Math.random() * 90); } while (minutos.has(m)); minutos.add(m); return m; };
  for (let i = 0; i < golsA; i++) eventos.push({ min: minutoLivre(), texto: '⚽ Gol do *' + timeA + '*!' });
  for (let i = 0; i < golsB; i++) eventos.push({ min: minutoLivre(), texto: '⚽ Gol do *' + timeB + '*!' });
  eventos.sort((a, b) => a.min - b.min);
  const resultado = golsA === golsB ? '🤝 *Empate!*' :
    '🏆 *' + (golsA > golsB ? timeA : timeB) + ' vence!*';
  await responder(sock, jidDe(msg), msg, '🎲 *SIMULAÇÃO DE JOGO*\n' + SEP +
    '\n🏟️ *' + timeA + ' ' + golsA + ' x ' + golsB + ' ' + timeB + '*\n' +
    (eventos.length ? '\n' + eventos.map(e => '⏱️ ' + e.min + "' — " + e.texto).join('\n') + '\n' : '\n😴 Jogo truncado, sem gols...\n') +
    SEP + '\n' + resultado + '\n\n🎯 Quer valer ponto? ADM abre *$abrirbolao ' + timeA + ' x ' + timeB + '*');
}

module.exports = {
  fixaraviso, avisofixado, tirarfixado, recadogp, muralgp, removerrecado, limparmural,
  sugestaogp, versugestoes, limparsugestoes, addfaq, faqgp, removerfaq, addtermo, termogp,
  glossariogp, removertermo, addlinkgp, linksgp, removerlinkgp,
  abrirchamada, confirmarpresenca, listapresenca, chamadagp, fecharchamada,
  entrarfila, sairfila, filagp, chamarproximo, limparfila,
  definemeta, metagp, somarmeta, zerarmeta,
  criardesafio, desafiogp, cumprirdesafio, rankdesafio, encerrardesafio,
  abrirvotacao, votaropcao, resultadovotacao, votacaogp, encerrarvotacao,
  relatoriogp, inativosgp, veteranosgp, exportarnomes, ativoshoje, topfigurinhasgp,
  resumogp, descricaogp, agendaraviso, avisosagendados, cancelaraviso,
  ticketgp, meustickets, listatickets, responderticket, fecharticket,
  addpauta, pautasgp, limparpautas, registrarata, atagp,
  addtarefa, tarefasgp, concluitarefa, removetarefa,
  addcargo, cargosgp, removercargo, definirplantao, plantaogp,
  criarevento, eventosgp, confirmarevento, listaconfirmados, cancelarevento,
  melembra, meuslembretes, cancelarlembrete, alarmechat, pomodoro,
  quediasemana, quantosdias, datafutura, progressotempo, semanadoano, feriadosmes,
  relogiobrasil, diasuteismes, fimdesemana, proximasdatas, diasdomes, anobissexto,
  abrirbolao, bolaogp, palpitefut, palpitesfut, fecharbolao, resultadobolao,
  rankbolao, meuspalpites, compararjogadores, escalacaodossonhos, topbasefut,
  jogadorespais, buscarposicaofut, setoresmeutime, analiseelenco, raridadeselenco,
  paiseselenco, lesionadosmeutime, capitaofut, formacoesfut, posicoesfut, regrasfut,
  impedimentofut, varfut, cartoesfut, substituicoesfut, prorrogacaofut, saidasfut,
  futsalfut, curiosidadesfut, historiafut, copadomundofut, selecaobrasilfut,
  craquesbrasilfut, simularjogo,
};
