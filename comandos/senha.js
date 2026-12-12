// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'senha',aliases:['password','gerarsenha'],description:'Gera senha forte',
 async run(sock,msg,args){ const n=Math.min(32,Math.max(8,parseInt(args[0])||12)); const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*'; let s=''; for(let i=0;i<n;i++) s+=chars[Math.floor(Math.random()*chars.length)]; await responder(sock,msg.key.remoteJid,msg,`🔐 Sua senha (${n} caracteres):\n*${s}*\nNao compartilhe com ninguem.`); } };
