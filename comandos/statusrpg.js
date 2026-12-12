// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const nv=require('../utils/nivel');
module.exports={name:'statusrpg',aliases:['perfilrpg'],description:'Seu status completo do RPG',
 async run(sock,msg){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const max=r.vidaMax(u);
  const barra='█'.repeat(Math.round(u.vida/max*10))+'░'.repeat(10-Math.round(u.vida/max*10));
  const nomeItem=(slot)=>{ const i=r.itemPorId(u.equipado&&u.equipado[slot]); return i?`${i.emoji} ${i.nome}`:'— nenhum —'; };
  const chat=nv.get(id);
  await responder(sock,msg.key.remoteJid,msg,
`⚔️ *STATUS RPG* — ${u.nome||msg.pushName||'Jogador'}
${vida.SEP}
🏅 Nível RPG: ${u.level} (XP ${u.xp}/${u.level*100})
${chat.rank.emoji} Patente: ${chat.rank.nome} Lv.${chat.level}
💰 Moedas: ${u.moedas}${u.banco?` • 🏦 Banco: ${u.banco}`:''}
❤️ HP: ${u.vida}/${max} [${barra}]
${vida.SEP}
🗡️ Arma: ${nomeItem('arma')}
🥋 Armadura: ${nomeItem('armadura')}
🛡️ Escudo: ${nomeItem('escudo')}
💍 Anel: ${nomeItem('anel')} • 📿 Amuleto: ${nomeItem('amuleto')}
🦇 Capa: ${nomeItem('capa')} • 👢 Botas: ${nomeItem('botas')} • ⛑️ Elmo: ${nomeItem('elmo')}
⚔️ Dano total: ${r.danoTotal(u)} • 🛡️ Defesa total: ${r.defesaTotal(u)} • 💥 Crítico: ${r.criticoTotal(u)}% • 💨 Esquiva: ${r.esquivaTotal(u)}%${r.buffsAtivos(u).length?`\n${vida.SEP}\n✨ *EFEITOS ATIVOS*\n${r.buffsAtivos(u).join('\n')}`:''}
${vida.SEP}
👹 Chefões: ${u.vitorias} vitória(s) • ${u.derrotas} derrota(s)
Loja: $loja • Lutar: $boss • Curar: $curar`);
 } };
