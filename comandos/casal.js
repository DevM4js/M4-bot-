// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'casal', aliases:['couple'], description:'Casal do dia',
 async run(sock,msg){ await responder(sock,msg.key.remoteJid,msg,'💑 Casal do dia: Voce + o bot 🤖❤️\nBrincadeira! Use $ship @pessoa1 @pessoa2'); } };
