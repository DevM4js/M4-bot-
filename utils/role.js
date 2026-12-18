// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Rolê do grupo: cria com dia/lugar/horário, gera código curto,
// a pessoa entra pelo código e o bot confirma marcando ela.
// Persistido em database/roles.json (runtime, fora do zip).
const db = require('./db');
const config = require('../config');
const { idDoRemetente, digitosDe } = require('./identidade');
const { resolverJidPessoa } = require('./mencao');

const SEP = '━━━━━━━━━━━━━━━';
const DIAS = {
  domingo: 0, segunda: 1, terca: 2, quarta: 3, quinta: 4, sexta: 5, sabado: 6,
};
const NOME_DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function semAcento(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function carregar() {
  const d = db.read('roles.json', { roles: [] });
  return { roles: Array.isArray(d && d.roles) ? d.roles : [] };
}
function salvar(d) { db.write('roles.json', d); }

function gerarCodigo(existentes) {
  const letras = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sem O/0/I/1/L pra não confundir
  for (let t = 0; t < 200; t++) {
    let c = '';
    for (let i = 0; i < 5; i++) c += letras[Math.floor(Math.random() * letras.length)];
    if (!existentes.has(c)) return c;
  }
  return 'R' + Date.now().toString(36).toUpperCase().slice(-5);
}

// Próxima data (AAAA-MM-DD) a partir do dia falado: hoje, amanhã,
// dia da semana ou dd/mm. Sem dia reconhecido: null.
function dataDoDia(diaTexto, agora) {
  const base = agora ? new Date(agora) : new Date();
  const t = semAcento(diaTexto).replace(/-feira$/, '');
  const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (t === 'hoje') return fmt(base);
  if (t === 'amanha') { const d = new Date(base); d.setDate(d.getDate() + 1); return fmt(d); }
  const m = t.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);
  if (m) {
    let ano = m[3] ? Number(m[3]) : base.getFullYear();
    if (ano < 100) ano += 2000;
    const d = new Date(ano, Number(m[2]) - 1, Number(m[1]));
    if (!m[3] && d < new Date(base.getFullYear(), base.getMonth(), base.getDate())) d.setFullYear(ano + 1);
    return fmt(d);
  }
  if (t in DIAS) {
    const d = new Date(base);
    let falta = (DIAS[t] - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + falta);
    return fmt(d);
  }
  return null;
}

// Interpreta: $role sábado barzinho 20h [vagas 10] [- descrição]
// Aceita em qualquer ordem o horário e as vagas; o resto é o lugar.
function interpretar(args) {
  let texto = (args || []).join(' ').trim();
  let descricao = '';
  const corte = texto.split(/\s+-\s+/);
  if (corte.length > 1) { texto = corte[0]; descricao = corte.slice(1).join(' - ').trim(); }

  let vagas = 0;
  texto = texto.replace(/\b(?:vagas?|limite)\s*:?\s*(\d{1,3})\b/i, (_, n) => { vagas = Number(n); return ' '; });
  texto = texto.replace(/\b(\d{1,3})\s*vagas?\b/i, (_, n) => { vagas = Number(n); return ' '; });

  let horario = '';
  // 20h, 19h30, 20:30, às 20h — qualquer um vira HH:MM
  texto = texto.replace(/\b(?:as|às)\s+(\d{1,2})(?:[:h](\d{2}))?\s*h?\b/i, (_, h, min) => {
    horario = String(Number(h)).padStart(2, '0') + ':' + (min || '00'); return ' ';
  });
  if (!horario) texto = texto.replace(/\b(\d{1,2})h(\d{2})?\b/i, (_, h, min) => {
    horario = String(Number(h)).padStart(2, '0') + ':' + (min || '00'); return ' ';
  });
  if (!horario) texto = texto.replace(/\b(\d{1,2}):(\d{2})\b/, (_, h, min) => {
    horario = String(Number(h)).padStart(2, '0') + ':' + min; return ' ';
  });

  const tokens = texto.split(/\s+/).filter(Boolean);
  let dia = '', data = null;
  for (let i = 0; i < tokens.length; i++) {
    const t = semAcento(tokens[i]).replace(/-feira$/, '');
    if (t in DIAS || t === 'hoje' || t === 'amanha' || /^\d{1,2}\/\d{1,2}(\/\d{2,4})?$/.test(t)) {
      dia = t in DIAS ? NOME_DIA[DIAS[t]] : tokens[i].toLowerCase();
      data = dataDoDia(tokens[i]);
      tokens.splice(i, 1);
      break;
    }
  }
  const lugar = tokens.join(' ').replace(/\s+/g, ' ').trim();
  return { dia: dia || 'a combinar', data, lugar, horario, descricao, vagas };
}

function resumo(r) {
  const p = config.prefix || '$';
  const quando = r.dia + (r.horario ? ' às ' + r.horario : '');
  let t = '🎉 *ROLÊ MARCADO!*\n' + SEP + '\n'
    + '📅 Dia: *' + quando + '*\n'
    + '📍 Lugar: *' + (r.lugar || 'a combinar') + '*\n';
  if (r.descricao) t += '📝 ' + r.descricao + '\n';
  t += '🎟️ Código: *' + r.codigo + '*\n'
    + '👥 Confirmados: ' + r.confirmados.length + (r.vagas ? '/' + r.vagas : '') + '\n'
    + SEP + '\nPra entrar, manda: *' + p + 'entrarrole ' + r.codigo + '*';
  return t;
}

function listaConfirmados(r) {
  if (!r.confirmados.length) return 'ninguém ainda — seja o primeiro! 👀';
  return r.confirmados.map((c, i) => (i + 1) + '. ' + c.nome).join('\n');
}

function achar(d, codigo, grupoJid) {
  const cod = String(codigo || '').trim().toUpperCase();
  if (!cod) return null;
  return d.roles.find(r => r.codigo === cod && !r.cancelado && (!grupoJid || r.grupoJid === grupoJid))
    || d.roles.find(r => r.codigo === cod && !r.cancelado) || null;
}

async function pessoa(sock, msg) {
  const id = idDoRemetente(msg, sock);
  if (!id) return null;
  const jid = await resolverJidPessoa(sock, msg, id).catch(() => id);
  return { id, jid: jid || id, nome: (msg.pushName || 'Membro').trim() };
}
function mesmaPessoa(a, b) { return a && b && digitosDe(a) === digitosDe(b); }

async function enviar(sock, jid, msg, texto, mentions) {
  const content = { text: texto };
  if (mentions && mentions.length) content.mentions = mentions;
  return sock.sendMessage(jid, content, msg ? { quoted: msg } : {});
}

async function criar(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const p = config.prefix || '$';
  const info = interpretar(args);
  if (!info.lugar && !info.data) {
    await enviar(sock, jid, msg, '🎉 *MARCAR ROLÊ*\n' + SEP + '\nManda assim:\n*' + p + 'role sábado barzinho 20h*\n\nDá pra pôr vagas e descrição:\n*' + p + 'role sexta churrasco 19h vagas 15 - levar bebida*');
    return null;
  }
  const quem = await pessoa(sock, msg);
  const d = carregar();
  const ativos = new Set(d.roles.filter(r => !r.cancelado).map(r => r.codigo));
  const role = {
    codigo: gerarCodigo(ativos), grupoJid: jid,
    dia: info.dia, data: info.data, lugar: info.lugar || 'a combinar',
    horario: info.horario, descricao: info.descricao, vagas: info.vagas || 0,
    criadorId: quem ? quem.id : '', criadorNome: quem ? quem.nome : '',
    confirmados: quem ? [{ id: quem.id, nome: quem.nome, em: Date.now() }] : [],
    espera: [], cancelado: false, lembreteEm: '', criadoEm: Date.now(),
  };
  d.roles.push(role);
  salvar(d);
  await enviar(sock, jid, msg, resumo(role) + '\n\nQuem criou já tá confirmado ✅');
  return role;
}

async function entrar(sock, msg, codigo) {
  const jid = msg.key.remoteJid;
  const p = config.prefix || '$';
  if (!codigo) {
    await enviar(sock, jid, msg, '🎟️ Manda o código do rolê: *' + p + 'entrarrole CÓDIGO*\nVê os rolês do grupo com *' + p + 'roles*');
    return null;
  }
  const d = carregar();
  const r = achar(d, codigo, jid);
  if (!r) {
    await enviar(sock, jid, msg, '😅 Não achei rolê com o código *' + String(codigo).toUpperCase() + '*.\nConfere o código ou vê os rolês com *' + p + 'roles*');
    return null;
  }
  const quem = await pessoa(sock, msg);
  if (!quem) { await enviar(sock, jid, msg, 'Eita, não consegui te identificar 😅 Tenta de novo.'); return null; }
  const quando = r.dia + (r.horario ? ' às ' + r.horario : '');
  if (r.confirmados.some(c => mesmaPessoa(c.id, quem.id))) {
    await enviar(sock, jid, msg, '✅ @' + digitosDe(quem.jid) + ' você já tá confirmado no rolê de ' + quando + ' no ' + r.lugar + '! 🎉', [quem.jid]);
    return r;
  }
  if (r.vagas && r.confirmados.length >= r.vagas) {
    if (!r.espera.some(c => mesmaPessoa(c.id, quem.id))) {
      r.espera.push({ id: quem.id, nome: quem.nome, em: Date.now() });
      salvar(d);
    }
    await enviar(sock, jid, msg, '😬 @' + digitosDe(quem.jid) + ' o rolê de ' + quando + ' no ' + r.lugar + ' lotou (' + r.vagas + ' vagas)!\nTe coloquei na fila de espera — se alguém sair, você entra e eu aviso aqui.', [quem.jid]);
    return r;
  }
  r.espera = r.espera.filter(c => !mesmaPessoa(c.id, quem.id));
  r.confirmados.push({ id: quem.id, nome: quem.nome, em: Date.now() });
  salvar(d);
  await enviar(sock, jid, msg,
    '✅ @' + digitosDe(quem.jid) + ' (' + quem.nome + ') confirmado no rolê de ' + quando + ' no ' + r.lugar + '! 🎉\n'
    + SEP + '\n👥 Confirmados (' + r.confirmados.length + (r.vagas ? '/' + r.vagas : '') + '):\n' + listaConfirmados(r),
    [quem.jid]);
  return r;
}

async function sair(sock, msg, codigo) {
  const jid = msg.key.remoteJid;
  const quem = await pessoa(sock, msg);
  if (!quem) return null;
  const d = carregar();
  let r = codigo ? achar(d, codigo, jid) : null;
  if (!r) {
    const meus = d.roles.filter(x => !x.cancelado && x.grupoJid === jid
      && (x.confirmados.some(c => mesmaPessoa(c.id, quem.id)) || x.espera.some(c => mesmaPessoa(c.id, quem.id))));
    r = meus[meus.length - 1] || null;
  }
  if (!r) { await enviar(sock, jid, msg, 'Você não tá em nenhum rolê daqui 😅 Vê os rolês com *' + (config.prefix || '$') + 'roles*'); return null; }
  const estava = r.confirmados.some(c => mesmaPessoa(c.id, quem.id));
  r.confirmados = r.confirmados.filter(c => !mesmaPessoa(c.id, quem.id));
  r.espera = r.espera.filter(c => !mesmaPessoa(c.id, quem.id));
  let promovido = null;
  if (estava && r.espera.length && (!r.vagas || r.confirmados.length < r.vagas)) {
    promovido = r.espera.shift();
    r.confirmados.push(promovido);
  }
  salvar(d);
  let texto = '👋 @' + digitosDe(quem.jid) + ' saiu do rolê de ' + r.dia + ' no ' + r.lugar + ' (código ' + r.codigo + ').';
  const mentions = [quem.jid];
  if (promovido) {
    const pj = await resolverJidPessoa(sock, msg, promovido.id).catch(() => promovido.id);
    texto += '\n🎉 @' + digitosDe(pj) + ' (' + promovido.nome + ') saiu da fila e tá confirmado!';
    mentions.push(pj);
  }
  await enviar(sock, jid, msg, texto, mentions);
  return r;
}

async function cancelar(sock, msg, codigo) {
  const jid = msg.key.remoteJid;
  const d = carregar();
  const r = achar(d, codigo, jid);
  if (!r) { await enviar(sock, jid, msg, '😅 Não achei esse rolê. Vê os códigos com *' + (config.prefix || '$') + 'roles*'); return null; }
  const quem = await pessoa(sock, msg);
  const { podeAdmin } = require('./grupo');
  const ehCriador = quem && mesmaPessoa(r.criadorId, quem.id);
  if (!ehCriador && !(await podeAdmin(sock, msg).catch(() => false))) {
    await enviar(sock, jid, msg, '🚫 Só quem criou o rolê ou ADM pode cancelar.');
    return null;
  }
  r.cancelado = true;
  salvar(d);
  const mentions = [];
  for (const c of r.confirmados) {
    const pj = await resolverJidPessoa(sock, msg, c.id).catch(() => c.id);
    if (pj) mentions.push(pj);
  }
  await enviar(sock, jid, msg, '❌ Rolê cancelado: ' + r.dia + (r.horario ? ' às ' + r.horario : '') + ' no ' + r.lugar + ' (código ' + r.codigo + ').\n' + (r.confirmados.length ? 'Avisando os confirmados: ' + r.confirmados.map(c => c.nome).join(', ') : ''), mentions);
  return r;
}

async function listar(sock, msg, codigo) {
  const jid = msg.key.remoteJid;
  const p = config.prefix || '$';
  const d = carregar();
  if (codigo) {
    const r = achar(d, codigo, jid);
    if (!r) { await enviar(sock, jid, msg, '😅 Não achei rolê com esse código.'); return null; }
    await enviar(sock, jid, msg, resumo(r) + '\n' + SEP + '\n👥 *Confirmados:*\n' + listaConfirmados(r)
      + (r.espera.length ? '\n⏳ Fila de espera: ' + r.espera.map(c => c.nome).join(', ') : ''));
    return r;
  }
  const doGrupo = d.roles.filter(r => !r.cancelado && r.grupoJid === jid);
  if (!doGrupo.length) {
    await enviar(sock, jid, msg, '🎉 Nenhum rolê marcado aqui ainda.\nMarca um: *' + p + 'role sábado barzinho 20h*');
    return null;
  }
  let texto = '🎉 *ROLÊS DO GRUPO*\n' + SEP + '\n';
  for (const r of doGrupo.slice(-10)) {
    texto += '\n📅 *' + r.dia + (r.horario ? ' às ' + r.horario : '') + '* — ' + r.lugar
      + '\n🎟️ Código *' + r.codigo + '* • 👥 ' + r.confirmados.length + (r.vagas ? '/' + r.vagas : '') + ' confirmados'
      + '\nEntrar: *' + p + 'entrarrole ' + r.codigo + '*\n';
  }
  await enviar(sock, jid, msg, texto.trim());
  return doGrupo;
}

// Lembrete no dia do rolê: confere a cada 10 min e avisa o grupo
// uma vez, marcando os confirmados.
let lembreteTimer = null;
function iniciarLembretes(sock) {
  if (lembreteTimer) clearInterval(lembreteTimer);
  const conferir = async () => {
    try {
      const hoje = dataDoDia('hoje');
      const d = carregar();
      let mudou = false;
      for (const r of d.roles) {
        if (r.cancelado || r.data !== hoje || r.lembreteEm === hoje) continue;
        r.lembreteEm = hoje; mudou = true;
        const mentions = r.confirmados.map(c => c.id).filter(Boolean);
        await enviar(sock, r.grupoJid, null,
          '⏰ *HOJE TEM ROLÊ!* 🎉\n' + SEP + '\n📍 ' + r.lugar + (r.horario ? ' às ' + r.horario : '')
          + '\n👥 Confirmados: ' + (r.confirmados.map(c => c.nome).join(', ') || 'ninguém ainda')
          + '\n🎟️ Código: ' + r.codigo + ' — ainda dá pra entrar com *' + (config.prefix || '$') + 'entrarrole ' + r.codigo + '*',
          mentions).catch(() => {});
      }
      if (mudou) salvar(d);
    } catch (e) { /* lembrete nunca derruba o bot */ }
  };
  lembreteTimer = setInterval(conferir, 10 * 60 * 1000);
  if (lembreteTimer.unref) lembreteTimer.unref();
  conferir();
}

module.exports = { criar, entrar, sair, cancelar, listar, interpretar, dataDoDia, iniciarLembretes, carregar };
