// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'morse',aliases:[],description:'Texto para codigo Morse',
 async run(sock,msg,args){ const t=args.join(' ').toUpperCase(); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $morse ola'); return; } const map={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',' ':'/'}; await responder(sock,msg.key.remoteJid,msg,`📻 ${t.split('').map(ch=>map[ch]||ch).join(' ')}`); } };
