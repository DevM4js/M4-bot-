// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
module.exports={name:'qrcode',aliases:['qr'],description:'Gera QR Code de um texto/link',
 async run(sock,msg,args){ const t=args.join(' '); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $qrcode seu texto ou link'); return; } const url=`${apis.get('qrcode')}/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(t)}`; await sock.sendMessage(msg.key.remoteJid,{image:{url},caption:`QR Code de: ${t}`},{quoted:msg}); } };
