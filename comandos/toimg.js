// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { baixarMidia }=require('../utils/midia');
module.exports = { name:'toimg', aliases:['toimage'], description:'Figurinha vira foto',
 async run(sock,msg){ const jid=msg.key.remoteJid; const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage; if(!q?.stickerMessage){ await responder(sock,jid,msg,'Responda uma figurinha com $toimg'); return; } await responder(sock,jid,msg,vida.espera('sua foto')); try{ const buf=await baixarMidia(sock,msg,{stickerMessage:q.stickerMessage}); await sock.sendMessage(jid,{image:buf,caption:'Aqui esta 👍'},{quoted:msg}); }catch(e){ await responder(sock,jid,msg,vida.erro('converter.')); } } };
