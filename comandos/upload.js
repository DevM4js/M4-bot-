// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const { baixarMidia, midiaMarcadaInfo, MSG_VISUALIZACAO_UNICA }=require('../utils/midia');
const FormData=require('form-data');
module.exports={name:'upload',aliases:['up','upar'],description:'Manda uma foto e devolve o link dela (Catbox, gratis)',
 async run(sock,msg){ const jid=msg.key.remoteJid;
  const achada=midiaMarcadaInfo(msg.message,['imageMessage'],msg);
  if(achada&&achada.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!achada){ await responder(sock,jid,msg,'Responda uma foto com $upload, ou mande a foto com a legenda $upload'); return; }
  await responder(sock,jid,msg,vida.espera('o upload da sua foto'));
  try{ const buf=await baixarMidia(sock,msg,achada.container,{chaveMensagem:achada.chaveMensagem});
   const fd=new FormData(); fd.append('reqtype','fileupload'); fd.append('fileToUpload',buf,{filename:'foto.jpg'});
   const r=await axios.post('https://catbox.moe/user/api.php',fd,{headers:fd.getHeaders(),timeout:30000});
   const link=String(r.data||'').trim(); if(!link.startsWith('http')) throw new Error('falhou');
   await responder(sock,jid,msg,`📤 *Upload feito!*\n\n🔗 ${link}`);
  }catch(e){ await responder(sock,jid,msg,vida.erro('subir essa foto agora.')); } } };
