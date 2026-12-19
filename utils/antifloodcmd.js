// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-flood de COMANDOS por pessoa (não trava o grupo inteiro
// por causa de um): rajada rápida de comandos bloqueia só quem
// floodou. Padrão: 2 comandos em até 8 segundos passam; o 3º
// dentro dessa janela bloqueia a pessoa por 2 minutos, com um
// aviso só — depois silêncio até liberar sozinho. Uso normal
// espaçado (esperar a resposta do bot) nunca bloqueia.
// Config por grupo em database/antifloodcmd.json ($antifloodcmd);
// dono no PV mexe no padrão global. Contagem só na memória.
// Nível 2 (grupo): no máximo 5 pessoas distintas usando comando
// na mesma janela de 10s; a 6ª em diante é segurada até a janela
// virar (aviso único, SEM bloqueio de 2min — quem só chegou
// depois não é punido). ADM/dono não contam pras 5 vagas.
const db = require('./db');
const JANELA = 8000; // janela da rajada individual: 8 segundos
const JANELA_GRUPO = 10000; // janela coletiva: 10 segundos
const MAX_PESSOAS = 5; // pessoas distintas por janela no grupo
const PADRAO = { on: true, limite: 2, minutos: 2 };
function config(jid) {
  const d = db.read('antifloodcmd.json', {}) || {};
  const base = { ...PADRAO, ...(d.global || {}) };
  if (jid && d[jid]) return { ...base, ...d[jid] };
  return base;
}
function setConfig(jid, patch) {
  const d = db.read('antifloodcmd.json', {}) || {};
  const chave = jid || 'global';
  d[chave] = { ...(d[chave] || {}), ...patch };
  db.write('antifloodcmd.json', d);
  return config(jid);
}
const estado = new Map(); // "jid|pessoa" -> {tempos:[], bloqueadoAte:0}
const grupos = new Map(); // jid -> {pessoas:Map(pessoa->ultimo), avisados:Map(pessoa->quando)}
// Registra 1 comando da pessoa. Retorna:
//  {bloqueado:false}                 -> pode executar
//  {bloqueado:true, avisar:true}     -> acabou de bloquear (avisa 1x)
//  {bloqueado:true, avisar:false}    -> já estava bloqueado (silêncio)
//  {bloqueado:true, grupo:true}      -> segurado pela trava coletiva
//                                       (5 pessoas na janela), sem
//                                       punição: libera quando virar
function registrar(jid, pessoa, agora) {
  agora = agora || Date.now();
  const cfg = config(jid);
  if (!cfg.on) return { bloqueado: false, cfg };
  const chave = jid + '|' + pessoa;
  let e = estado.get(chave);
  if (!e) { e = { tempos: [], bloqueadoAte: 0 }; estado.set(chave, e); }
  if (agora < e.bloqueadoAte) {
    return { bloqueado: true, avisar: false, cfg, restanteSeg: Math.ceil((e.bloqueadoAte - agora) / 1000) };
  }
  // Trava coletiva: só em grupo, só pra quem ainda não está na janela.
  if (String(jid).endsWith('@g.us')) {
    let g = grupos.get(jid);
    if (!g) { g = { pessoas: new Map(), avisados: new Map() }; grupos.set(jid, g); }
    for (const [p, ultimo] of g.pessoas) if (agora - ultimo >= JANELA_GRUPO) g.pessoas.delete(p);
    if (!g.pessoas.has(pessoa) && g.pessoas.size >= MAX_PESSOAS) {
      const jaAvisou = agora - (g.avisados.get(pessoa) || 0) < JANELA_GRUPO;
      if (!jaAvisou) g.avisados.set(pessoa, agora);
      const maisAntigo = Math.min(...g.pessoas.values());
      return { bloqueado: true, grupo: true, avisar: !jaAvisou, cfg,
        restanteSeg: Math.max(1, Math.ceil((maisAntigo + JANELA_GRUPO - agora) / 1000)) };
    }
    g.pessoas.set(pessoa, agora);
    g.avisados.delete(pessoa);
  }
  e.tempos = e.tempos.filter(t => agora - t < JANELA);
  e.tempos.push(agora);
  if (e.tempos.length > cfg.limite) {
    e.bloqueadoAte = agora + cfg.minutos * 60000;
    e.tempos = [];
    return { bloqueado: true, avisar: true, cfg, restanteSeg: cfg.minutos * 60 };
  }
  return { bloqueado: false, cfg };
}
function _limpar() { estado.clear(); grupos.clear(); }
module.exports = { config, setConfig, registrar, _limpar, JANELA, JANELA_GRUPO, MAX_PESSOAS, PADRAO };
