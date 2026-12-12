// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
const { baixarMidia }=require('../utils/midia');
const FormData=require('form-data');
module.exports={name:'lerqr',aliases:['lerqrcode'],description:'Le o texto de um QR Code da foto (gratis, sem chave)',
 async run(sock,msg){ const jid=msg.key.remoteJid;
  const direct=msg.message?.imageMessage; const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const media=direct||q?.imageMessage; if(!media){ await responder(sock,jid,msg,'Responda uma foto com QR Code com $lerqr, ou mande a foto com a legenda $lerqr'); return; }
  await responder(sock,jid,msg,vida.espera('a leitura do QR Code'));
  try{ const buf=await baixarMidia(sock,msg,{imageMessage:media});
   const fd=new FormData(); fd.append('file',buf,{filename:'qr.jpg'});
   const r=await axios.post(apis.get('qrcode')+'/v1/read-qr-code/',fd,{headers:fd.getHeaders(),timeout:20000});
   const txt=r.data?.[0]?.symbol?.[0]?.data;
   if(!txt) throw new Error('vazio');
   await responder(sock,jid,msg,`📷 *QR Code lido:*\n\n${txt}`);
  }catch(e){ await responder(sock,jid,msg,vida.erro('ler o QR Code dessa foto.')); } } };
