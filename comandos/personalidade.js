// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config=require('../config'); const db=require('../utils/db');
const MODOS=['ignorante','normal','feliz'];
module.exports={name:'personalidade',aliases:['modo'],description:'Muda a personalidade do bot (so dono): ignorante, normal ou feliz',
 async run(sock,msg,args){ const isOwner=require('../utils/grupo').ehDono(msg,sock); if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode usar.'); return; }
  const atual=db.read('personalidade.json',{modo:'normal'}).modo||'normal';
  const modo=(args[0]||'').toLowerCase();
  if(!modo){ await responder(sock,msg.key.remoteJid,msg,`🤖 Personalidade atual: *${atual}*\n\nOpcoes: ignorante, normal, feliz\nUse: $personalidade <modo>\nEx: $personalidade feliz`); return; }
  if(!MODOS.includes(modo)){ await responder(sock,msg.key.remoteJid,msg,`Modo invalido 😅\nOpcoes: ignorante, normal, feliz\nAtual: ${atual}`); return; }
  db.write('personalidade.json',{modo});
  const texto=modo==='feliz'?'Ebaaa! Agora to super feliz! 😄✨':modo==='ignorante'?'Ta. Agora to ignorante. Nao enche.':'Beleza, voltei ao normal. 😎';
  await responder(sock,msg.key.remoteJid,msg,`🤖 Personalidade mudada para: *${modo}*\n\n${texto}`); } };
