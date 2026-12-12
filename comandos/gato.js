// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
module.exports={name:'gato',aliases:['cat'],description:'Foto de gato aleatoria',
 async run(sock,msg){ await sock.sendMessage(msg.key.remoteJid,{image:{url:apis.get('gato')+'/cat'},caption:'🐱 Miau!'},{quoted:msg}); } };
