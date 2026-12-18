// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// AFK funcional: $afk <motivo> marca a pessoa como ausente,
// quem marcar ela no grupo recebe o painel de ausente com o
// tempo calculado de verdade, e quando ela mandar qualquer
// mensagem o AFK sai sozinho com o painel de volta.
// Antes o $afk era só um aviso solto: não salvava nada, então
// marcar a pessoa não mostrava painel nenhum.
// Identidade: guarda TODOS os IDs da pessoa (telefone e LID,
// participant/participantAlt/remoteJidAlt) porque a menção pode
// vir num formato e a mensagem dela em outro.
const db = require('./db');
const { idDoRemetente, normalizarJid, digitosDe, mesmoNumeroDigitos } = require('./identidade');
const { desembrulhar, textoDaMensagem } = require('./midia');

const ARQUIVO = 'afk.json';
const ARQUIVO_ALIAS = 'afk-alias.json';
const ANTI_SPAM_MS = 60000;
// AFK expira sozinho em 24h: sem isso, se a volta não fosse
// reconhecida (ex.: pessoa falando só pelo LID), a ausência
// ficava travada "o dia todo" e o painel nunca mais batia.
const EXPIRA_MS = 24 * 60 * 60 * 1000;
// Folga mínima antes de aceitar a "volta": logo depois do $afk
// chegam ecos/reentregas da própria mensagem e eventos internos
// do WhatsApp, e sem essa folga o bot mandava "BEM VINDO DE
// VOLTA ... 1 segundo offline" na hora, apagando o AFK recém-
// criado (bug ao vivo na v2.17.14).
const FOLGA_VOLTA_MS = 5000;
// ultimo aviso por grupo+pessoa (só memória: reiniciar limpa)
const ultimosAvisos = new Map();

function carregar() {
  const dados = db.read(ARQUIVO, { usuarios: {} });
  if (!dados || typeof dados !== 'object' || !dados.usuarios) return { usuarios: {} };
  // Limpeza: ausência velha (>24h) ou sem data sai sozinha.
  const agora = Date.now();
  let limpou = false;
  for (const [chave, entrada] of Object.entries(dados.usuarios)) {
    if (!entrada || !(entrada.desde > 0) || agora - entrada.desde > EXPIRA_MS) {
      delete dados.usuarios[chave]; limpou = true;
    }
  }
  if (limpou) { try { db.write(ARQUIVO, dados); } catch (e) {} }
  return dados;
}
function salvar(dados) { db.write(ARQUIVO, dados); }

// Par LID<->telefone aprendido de mensagens reais: a menção pode
// vir só como LID e a ausência ter sido criada só com telefone
// (ou o contrário) — sem o par, o painel nunca disparava e a
// volta nunca era reconhecida.
function carregarAlias() {
  const dados = db.read(ARQUIVO_ALIAS, {});
  return (dados && typeof dados === 'object' && !Array.isArray(dados)) ? dados : {};
}
function aprenderAlias(ids) {
  const telefone = (ids || []).find(i => i.endsWith('@s.whatsapp.net'));
  const lid = (ids || []).find(i => i.endsWith('@lid'));
  if (!telefone || !lid) return;
  const alias = carregarAlias();
  if (alias[lid] === telefone && alias[telefone] === lid) return;
  alias[lid] = telefone; alias[telefone] = lid;
  try { db.write(ARQUIVO_ALIAS, alias); } catch (e) {}
}
function expandirIds(ids) {
  const alias = carregarAlias();
  const saida = new Set(ids || []);
  for (const id of [...saida]) if (alias[id]) saida.add(alias[id]);
  return [...saida];
}
function registrarIdentidade(msg, sock) {
  try { aprenderAlias(idsDoRemetente(msg, sock)); } catch (e) {}
}

// Todos os IDs conhecidos de quem mandou a mensagem.
function idsDoRemetente(msg, sock) {
  const ids = new Set();
  const principal = idDoRemetente(msg, sock);
  if (principal) ids.add(principal);
  const key = (msg && msg.key) || {};
  for (const campo of [key.participant, key.participantAlt, key.remoteJidAlt]) {
    const n = normalizarJid(campo);
    if (n) ids.add(n);
  }
  if (!key.fromMe) {
    const doChat = normalizarJid(key.remoteJid);
    if (doChat) ids.add(doChat);
  }
  return [...ids];
}

function mesmoUsuario(idsA, idsB) {
  for (const a of idsA || []) {
    for (const b of idsB || []) {
      if (a === b) return true;
      const da = digitosDe(a), db_ = digitosDe(b);
      // Telefone bate com/sem 55 e com/sem nono dígito; LID
      // (ID longo) só bate exato, pra não confundir pessoas.
      if (a.endsWith('@s.whatsapp.net') && b.endsWith('@s.whatsapp.net')
        && mesmoNumeroDigitos(da, db_)) return true;
    }
  }
  return false;
}

function achar(dados, ids) {
  for (const [chave, entrada] of Object.entries(dados.usuarios)) {
    if (mesmoUsuario(entrada.ids || [chave], ids)) return { chave, entrada };
  }
  return null;
}

// Letras pequenas (small caps) dos painéis que o dono pediu.
const PEQUENAS = { a:'ᴀ',b:'ʙ',c:'ᴄ',d:'ᴅ',e:'ᴇ',f:'ꜰ',g:'ɢ',h:'ʜ',i:'ɪ',j:'ᴊ',k:'ᴋ',l:'ʟ',m:'ᴍ',n:'ɴ',o:'ᴏ',p:'ᴘ',q:'ǫ',r:'ʀ',s:'ꜱ',t:'ᴛ',u:'ᴜ',v:'ᴠ',w:'ᴡ',x:'x',y:'ʏ',z:'ᴢ' };
function pequenas(texto) {
  return String(texto).toLowerCase().replace(/[a-z]/g, c => PEQUENAS[c] || c);
}

function formatarTempo(ms) {
  let seg = Math.max(0, Math.floor(ms / 1000));
  const dias = Math.floor(seg / 86400); seg %= 86400;
  const horas = Math.floor(seg / 3600); seg %= 3600;
  const minutos = Math.floor(seg / 60);
  const segundos = seg % 60;
  const partes = [];
  if (dias) partes.push(`${dias} ${pequenas(dias === 1 ? 'dia' : 'dias')}`);
  if (horas) partes.push(`${horas} ${pequenas(horas === 1 ? 'hora' : 'horas')}`);
  if (minutos) partes.push(`${minutos} ${pequenas(minutos === 1 ? 'minuto' : 'minutos')}`);
  if (segundos || !partes.length) partes.push(`${segundos} ${pequenas(segundos === 1 ? 'segundo' : 'segundos')}`);
  if (partes.length === 1) return partes[0];
  return partes.slice(0, -1).join(', ') + ' e ' + partes[partes.length - 1];
}

function painelCriado(motivo) {
  return '- ✅ `𝗔𝗨𝗦𝗘𝗡𝗧𝗘`\n'
    + `> *${pequenas('mensagem de ausencia criada com sucesso')} 🙅‍♂️*\n`
    + `> ${pequenas('motivo')}: ${motivo}`;
}

function painelAusente(entrada, jidMencionado, agora = Date.now()) {
  const digitos = digitosDe(jidMencionado) || digitosDe(entrada.jid);
  return '- 💤 `𝗨𝗦𝗨𝗔𝗥𝗜𝗢 𝗔𝗨𝗦𝗘𝗡𝗧𝗘`\n'
    + `> *👤 • ${pequenas('usuario')}: @${digitos}*\n`
    + `> *🕒 • ${pequenas('ausente ha')}: ${formatarTempo(agora - entrada.desde)}*\n`
    + `> *📝 • ${pequenas('motivo')}: ${entrada.motivo}*`;
}

function painelVoltou(entrada, jid, agora = Date.now()) {
  const digitos = digitosDe(jid) || digitosDe(entrada.jid);
  return '- ✅ `𝗕𝗘𝗠 𝗩𝗜𝗡𝗗𝗢 𝗗𝗘 𝗩𝗢𝗟𝗧𝗔`\n'
    + `> *👤 • @${digitos} ${pequenas('voltou depois de')} ${formatarTempo(agora - entrada.desde)} offline.*`;
}

function definir(msg, sock, motivo) {
  aprenderAlias(idsDoRemetente(msg, sock));
  const ids = expandirIds(idsDoRemetente(msg, sock));
  if (!ids.length) return null;
  const dados = carregar();
  const existente = achar(dados, ids);
  const todosIds = [...new Set([...(existente ? existente.entrada.ids || [] : []), ...ids])];
  if (existente) delete dados.usuarios[existente.chave];
  const entrada = {
    jid: ids.find(i => i.endsWith('@s.whatsapp.net')) || ids[0],
    ids: todosIds,
    nome: (msg && msg.pushName) || '',
    motivo: String(motivo || '').trim() || 'sem motivo',
    desde: Date.now(),
    // ID da mensagem do comando que criou a ausência: se ela for
    // reentregue pelo WhatsApp, não pode contar como volta.
    msgId: (msg && msg.key && msg.key.id) || null,
  };
  dados.usuarios[entrada.jid] = entrada;
  salvar(dados);
  return entrada;
}

// Só mensagem de verdade conta como volta. Evento interno do
// WhatsApp (protocolo, reação, sincronização) chega logo depois
// do $afk com a mesma identidade e disparava o painel de volta
// em 0-1 segundo, apagando a ausência recém-criada.
function ehMensagemDeVerdade(msg) {
  const m = desembrulhar(msg && msg.message);
  if (!m || typeof m !== 'object') return false;
  if (m.protocolMessage || m.reactionMessage || m.pollUpdateMessage
    || m.keepInChatMessage || m.senderKeyDistributionMessage) return false;
  return !!(m.conversation || m.extendedTextMessage || m.imageMessage
    || m.videoMessage || m.audioMessage || m.stickerMessage
    || m.documentMessage || m.contactMessage || m.locationMessage
    || m.liveLocationMessage || m.pollCreationMessage
    || m.buttonsResponseMessage || m.listResponseMessage
    || m.templateButtonReplyMessage);
}

// O comando que cria a ausência ($afk ou o alias $ausente, com
// qualquer prefixo) nunca conta como volta, nem reentregue.
function ehComandoAfk(msg) {
  let texto = '';
  try { texto = textoDaMensagem(msg && msg.message) || ''; } catch (e) {}
  return /^[^\w\s]+\s*(afk|ausente)(\s|$)/i.test(String(texto).trim());
}

// messageTimestamp do Baileys pode vir número, string ou Long.
function timestampMs(msg) {
  const ts = msg && msg.messageTimestamp;
  if (!ts) return 0;
  const seg = typeof ts === 'object'
    ? (typeof ts.toNumber === 'function' ? ts.toNumber() : Number(ts.low || 0))
    : Number(ts);
  return seg > 0 ? seg * 1000 : 0;
}

// Se quem mandou estava AFK, tira e devolve a entrada (pra
// avisar que voltou). NÃO dispara: no próprio $afk/$ausente, na
// reentrega dele (mesmo ID), em eco do bot (sentIds), em evento
// interno, em mensagem com timestamp anterior/igual à criação
// nem nos primeiros segundos (folga) — nesses casos a ausência
// continua valendo.
function registrarVolta(msg, sock, opcoes = {}) {
  const agora = opcoes.agora || Date.now();
  const key = (msg && msg.key) || {};
  if (opcoes.ecoBot) return null;
  if (opcoes.sentIds && key.id && opcoes.sentIds.has(key.id)) return null;
  if (!ehMensagemDeVerdade(msg)) return null;
  if (ehComandoAfk(msg)) return null;
  aprenderAlias(idsDoRemetente(msg, sock));
  // idsExtras: os dois números do dono (pessoal e do bot) são a
  // mesma pessoa — AFK criado num número sai quando ele fala
  // pelo outro, inclusive fromMe digitado no número do bot.
  const extras = (opcoes.idsExtras || []).map(normalizarJid).filter(Boolean);
  const ids = expandirIds([...idsDoRemetente(msg, sock), ...extras]);
  if (!ids.length) return null;
  const dados = carregar();
  const achado = achar(dados, ids);
  if (!achado) return null;
  const entrada = achado.entrada;
  if (key.id && entrada.msgId && key.id === entrada.msgId) return null;
  const ts = timestampMs(msg);
  if (ts && ts <= entrada.desde) return null;
  if (agora - entrada.desde < FOLGA_VOLTA_MS) return null;
  delete dados.usuarios[achado.chave];
  salvar(dados);
  return entrada;
}

function mencionadosDaMensagem(msg) {
  // Varre a mensagem inteira atrás de contextInfo: menção pode
  // vir em texto, foto, vídeo, figurinha, áudio, documento,
  // efêmera/visualização única desembrulhada etc. A lista fixa
  // antiga perdia tipos novos e o painel não disparava.
  const alvos = [];
  const vistos = new Set();
  const andar = (obj, prof) => {
    if (!obj || typeof obj !== 'object' || prof > 6 || vistos.has(obj)) return;
    vistos.add(obj);
    const ctx = obj.contextInfo;
    if (ctx && typeof ctx === 'object') {
      for (const j of ctx.mentionedJid || []) alvos.push(j);
      // Responder (quote) a pessoa ausente também dispara.
      if (ctx.quotedMessage && ctx.participant) alvos.push(ctx.participant);
      if (ctx.quotedMessage && ctx.participantAlt) alvos.push(ctx.participantAlt);
    }
    for (const v of Object.values(obj)) andar(v, prof + 1);
  };
  andar(desembrulhar(msg && msg.message) || (msg && msg.message), 0);
  return alvos;
}

// Painéis de ausente pra quem foi marcado nesta mensagem.
// Respeita anti-spam: 1 aviso por pessoa ausente a cada 60s
// por grupo. Quem marca a si mesmo não recebe painel.
function avisosDeMencao(msg, sock, grupoJid, agora = Date.now()) {
  const mencionados = mencionadosDaMensagem(msg)
    .map(normalizarJid).filter(Boolean);
  if (!mencionados.length) return [];
  aprenderAlias(idsDoRemetente(msg, sock));
  const idsRemetente = expandirIds(idsDoRemetente(msg, sock));
  const dados = carregar();
  const avisos = [];
  const jaAvisados = new Set();
  for (const mencionado of mencionados) {
    const achado = achar(dados, expandirIds([mencionado]));
    if (!achado || jaAvisados.has(achado.chave)) continue;
    if (mesmoUsuario(achado.entrada.ids || [achado.chave], idsRemetente)) continue;
    const chaveSpam = grupoJid + '|' + achado.chave;
    if (agora - (ultimosAvisos.get(chaveSpam) || 0) < ANTI_SPAM_MS) continue;
    ultimosAvisos.set(chaveSpam, agora);
    jaAvisados.add(achado.chave);
    avisos.push({
      texto: painelAusente(achado.entrada, mencionado, agora),
      mentions: [mencionado],
    });
  }
  return avisos;
}

// $afk off: a própria pessoa tira a ausência na mão.
function remover(msg, sock, opcoes = {}) {
  aprenderAlias(idsDoRemetente(msg, sock));
  // idsExtras: os dois números do dono (pessoal e do bot) são a
  // mesma pessoa — AFK criado num número sai quando ele fala
  // pelo outro, inclusive fromMe digitado no número do bot.
  const extras = (opcoes.idsExtras || []).map(normalizarJid).filter(Boolean);
  const ids = expandirIds([...idsDoRemetente(msg, sock), ...extras]);
  if (!ids.length) return null;
  const dados = carregar();
  const achado = achar(dados, ids);
  if (!achado) return null;
  delete dados.usuarios[achado.chave];
  salvar(dados);
  return achado.entrada;
}

module.exports = {
  definir, registrarVolta, avisosDeMencao, remover, registrarIdentidade,
  painelCriado, painelAusente, painelVoltou, formatarTempo,
  idsDoRemetente, ANTI_SPAM_MS, FOLGA_VOLTA_MS, EXPIRA_MS,
};
