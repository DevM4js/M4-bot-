// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Sistema de NIVEL por mensagem (estilo Mee6): cada mensagem da XP e
// sobe de nivel. Patentes: Bronze (Lv.1-5), Prata (6-10), Ouro
// (11-15), Platina (16-20), Diamante (21-25), Mestre (26-35) e
// Desafiante (36+). Salvo em database/xp.json (sem banco pago).
const db=require('./db');
const XP_POR_MSG=3;         // XP ganho por mensagem (com cooldown)
const COOLDOWN_MS=90000;    // 1 XP a cada 90s por pessoa (anti-spam)
const XP_POR_NIVEL=100;     // 100 XP = 1 nivel
const RANKS=[
  {min:36, nome:'Desafiante', emoji:'🔥'},
  {min:26, nome:'Mestre', emoji:'👑'},
  {min:21, nome:'Diamante', emoji:'💎'},
  {min:16, nome:'Platina', emoji:'💠'},
  {min:11, nome:'Ouro', emoji:'🥇'},
  {min:6, nome:'Prata', emoji:'🥈'},
  {min:1, nome:'Bronze', emoji:'🥉'},
];
function levelDe(xp){ return Math.floor(xp/XP_POR_NIVEL)+1; }
function rankDe(level){ for(const r of RANKS) if(level>=r.min) return r; return RANKS[RANKS.length-1]; }
function xpParaProximo(xp){ const level=levelDe(xp); return {level, atual:xp-(level-1)*XP_POR_NIVEL, falta:XP_POR_NIVEL}; }
function idValido(id){ return !!id && typeof id==='string' && !id.endsWith('@g.us') && !id.endsWith('@broadcast'); }
function get(id){
  if(!idValido(id)) return {xp:0, msgs:0, nome:'', level:1, rank:rankDe(1)};
  const d=db.read('xp.json',{});
  const u=d[id]||{xp:0,msgs:0,nome:''};
  const level=levelDe(u.xp);
  return {xp:u.xp, msgs:u.msgs||0, nome:u.nome||'', level, rank:rankDe(level)};
}
function award(id,nome){
  if(!idValido(id)) return null; // XP nunca cai no JID do grupo
  const d=db.read('xp.json',{});
  const agora=Date.now();
  const u=d[id]||{xp:0,msgs:0,nome:'',ultimo:0};
  u.msgs=(u.msgs||0)+1;
  if(nome) u.nome=nome;
  const nivelAntes=levelDe(u.xp);
  if(agora-(u.ultimo||0) >= COOLDOWN_MS){
    u.xp+=XP_POR_MSG;
    u.ultimo=agora;
  }
  d[id]=u;
  db.write('xp.json',d);
  const level=levelDe(u.xp);
  return {xp:u.xp, msgs:u.msgs, level, rank:rankDe(level), subiu:level>nivelAntes};
}
function top(n){
  n=n||10;
  const d=db.read('xp.json',{});
  return Object.entries(d).map(([id,u])=>{
    const level=levelDe(u.xp);
    return {id, nome:u.nome||id.replace(/[^0-9]/g,''), xp:u.xp, msgs:u.msgs||0, level, rank:rankDe(level)};
  }).sort((a,b)=>b.xp-a.xp).slice(0,n);
}
// Top 10 mais ATIVOS por numero de mensagens (campo msgs do xp.json).
function topAtivos(n){
  n=n||10;
  const d=db.read('xp.json',{});
  return Object.entries(d).map(([id,u])=>{
    const level=levelDe(u.xp);
    return {id, nome:u.nome||id.replace(/[^0-9]/g,''), xp:u.xp, msgs:u.msgs||0, level, rank:rankDe(level)};
  }).sort((a,b)=>b.msgs-a.msgs).slice(0,n);
}
// Soma (ou tira, delta negativo) XP direto, sem cooldown: usado
// pelo $boss (recompensa) e pelo dono ($addnivel/$tirarnivel).
// Nunca fica negativo. Devolve o estado novo da pessoa.
function addXP(id,delta,nome){
  if(!idValido(id)) return null;
  const d=db.read('xp.json',{});
  const u=d[id]||{xp:0,msgs:0,nome:'',ultimo:0};
  const nivelAntes=levelDe(u.xp);
  u.xp=Math.max(0,(u.xp||0)+Math.floor(delta||0));
  if(nome) u.nome=nome;
  d[id]=u;
  db.write('xp.json',d);
  const level=levelDe(u.xp);
  return {xp:u.xp, msgs:u.msgs||0, nome:u.nome||'', level, rank:rankDe(level), subiu:level>nivelAntes};
}
module.exports={get,award,addXP,top,topAtivos,levelDe,rankDe,xpParaProximo,XP_POR_MSG,XP_POR_NIVEL,COOLDOWN_MS};
