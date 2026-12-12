// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'gerarlid',aliases:['lid','gerarid'],description:'Gera um ID unico (LID)',
 async run(sock,msg){ const id='M4-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,8).toUpperCase(); await responder(sock,msg.key.remoteJid,msg,`🆔 Seu LID gerado:\n*${id}*\nGuarde esse codigo.`); } };
