// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const ITENS=['pocao','espada','escudo','ferro','peixe','carne','fruta','erva'];
module.exports={name:'bau',aliases:['bauzinho'],description:'Abre um bau: moedas ou item (espera 6h)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoBau||0)<6*60*60*1000){ const s=Math.ceil((6*60*60*1000-(agora-u.ultimoBau))/60000); await responder(sock,msg.key.remoteJid,msg,`📦 Voce ja abriu um bau! Espere ${Math.ceil(s/60)}h para abrir outro.`); return; }
  u.ultimoBau=agora;
  if(Math.random()<0.6){ const g=50+Math.floor(Math.random()*151); u.moedas+=g; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`📦 Voce abriu o bau e achou *${g} moedas*! 💰\nSaldo: ${u.moedas} moedas.`); }
  else { const item=ITENS[Math.floor(Math.random()*ITENS.length)]; (u.inventario=u.inventario||[]).push(item); r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`📦 Voce abriu o bau e achou *1x ${item}*! ✨\nOlha seu inventario com $inventario.`); } } };
