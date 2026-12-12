// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'missoes',aliases:['missao','quest'],description:'Missoes diarias do RPG: $missoes | $missoes resgatar',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const hoje=new Date().toDateString();
  if(!u.missoes || u.missoes.data!==hoje){ u.missoes={data:hoje, trabalhar:false, minerar:false, lutar:false, resgatado:false}; r.save(id,u); }
  const m=u.missoes;
  if((args[0]||'').toLowerCase()==='resgatar'){
    if(!m.trabalhar||!m.minerar||!m.lutar){ await responder(sock,msg.key.remoteJid,msg,'🎯 Complete as 3 missoes de hoje para resgatar a recompensa!'); return; }
    if(m.resgatado){ await responder(sock,msg.key.remoteJid,msg,'🎁 Voce ja resgatou a recompensa de hoje. Volta amanha!'); return; }
    m.resgatado=true; u.moedas+=150; r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`🎁 *RECOMPENSA RESGATADA!*\n\nVoce completou as 3 missoes de hoje e ganhou *+150 moedas*!\n💰 Saldo: ${u.moedas} moedas.`); return;
  }
  const ok=v=>v?'✅':'❌';
  await responder(sock,msg.key.remoteJid,msg,
`🎯 *MISSOES DIARIAS — ${hoje}*

${ok(m.trabalhar)} Trabalhar 1x — $trabalhar
${ok(m.minerar)} Minerar 1x — $minerar
${ok(m.lutar)} Lutar 1x — $lutar

🎁 Recompensa: +150 moedas
${m.trabalhar&&m.minerar&&m.lutar ? (m.resgatado?'✅ Recompensa ja resgatada hoje.':'Use: $missoes resgatar') : 'Complete as 3 para resgatar!'}`); } };
