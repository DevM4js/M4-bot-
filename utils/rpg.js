// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const db = require('./db');
function get(id) {
  const all = db.read('rpg.json', {});
  return all[id] || null;
}
function save(id, user) {
  const all = db.read('rpg.json', {});
  all[id] = user; db.write('rpg.json', all);
}
function criar(id, nome) {
  const u = { nome, level:1, xp:0, moedas:100, vida:100, energia:100, inventario:[], ultimoTrabalho:0 };
  save(id,u); return u;
}
function addXP(id, xp) {
  const u = get(id); if(!u) return null;
  u.xp += xp;
  const need = u.level*100;
  if (u.xp >= need) { u.level++; u.xp-=need; u.moedas+=50; }
  save(id,u); return u;
}
function rank() {
  const all = db.read('rpg.json', {});
  return Object.entries(all).sort((a,b)=>b[1].level-a[1].level || b[1].xp-a[1].xp).slice(0,10);
}
// Top 10 mais RICOS por moedas (rpg.json). Usado pelo $rankgold.
function rankOuro() {
  const all = db.read('rpg.json', {});
  return Object.entries(all).map(([id,u])=>({id, nome:u.nome||id.replace(/[^0-9]/g,''), moedas:u.moedas||0, level:u.level||1, xp:u.xp||0})).sort((a,b)=>b.moedas-a.moedas).slice(0,10);
}
// Marca uma missao diaria como feita (missoes: trabalhar, minerar, lutar).
// Zera sozinho quando muda o dia. Usado por $trabalhar, $minerar e $lutar.
function marcarMissao(id, chave){
  const u=get(id); if(!u) return;
  const hoje=new Date().toDateString();
  if(!u.missoes || u.missoes.data!==hoje) u.missoes={data:hoje, trabalhar:false, minerar:false, lutar:false, resgatado:false};
  u.missoes[chave]=true;
  save(id,u);
}
module.exports = { get, save, criar, addXP, rank, rankOuro, marcarMissao };
