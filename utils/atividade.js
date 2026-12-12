// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Rastreio leve de atividade por grupo (quem falou por ultimo) e
// configuracao do anti-fake-foto. Runtime: database/atividade.json
const db = require('./db');
function ler(){ return db.read('atividade.json', { grupos:{}, antifake:{} }); }
function registrar(jid, sender){
  if(!jid || !sender || !jid.endsWith('@g.us')) return;
  const all = ler();
  if(!all.grupos[jid]) all.grupos[jid] = {};
  const antes = all.grupos[jid][sender] || 0;
  if(Date.now() - antes < 60000) return; // grava no maximo 1x/min por pessoa
  all.grupos[jid][sender] = Date.now();
  db.write('atividade.json', all);
}
function ultimoVisto(jid, sender){
  const all = ler();
  return (all.grupos[jid] && all.grupos[jid][sender]) || 0;
}
function antifakeLigado(jid){ return !!ler().antifake[jid]; }
function setAntifake(jid, on){
  const all = ler();
  if(on) all.antifake[jid] = true; else delete all.antifake[jid];
  db.write('atividade.json', all);
}
module.exports = { registrar, ultimoVisto, antifakeLigado, setAntifake };
