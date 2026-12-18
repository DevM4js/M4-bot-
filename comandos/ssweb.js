// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
const vida=require('../utils/vida');
// thum.io (testado com 200) como principal; mshots como reserva.
module.exports={name:'ssweb',aliases:['print','screenshot','printsite'],description:'Tira print de um site (gratis, sem chave)',
 async run(sock,msg,args){ let url=args[0]||''; if(!url){ await responder(sock,msg.key.remoteJid,msg,'Qual site você quer ver? 📸\nUse: $ssweb google.com'); return; }
  if(!/^https?:\/\//.test(url)) url='https://'+url;
  const fontes=[
    'https://image.thum.io/get/width/720/'+url,
    'https://s.wordpress.com/mshots/v1/'+encodeURIComponent(url)+'?w=720',
  ];
  await responder(sock,msg.key.remoteJid,msg,vida.espera('o print do site'));
  for(const shot of fontes){
    try{ const r=await axios.get(shot,{responseType:'arraybuffer',timeout:20000}); if(r.data&&r.data.length>1000){
     await sock.sendMessage(msg.key.remoteJid,{image:Buffer.from(r.data),caption:`📸 Print de: ${url}`},{quoted:msg}); return; }
    }catch(e){}
  }
  await responder(sock,msg.key.remoteJid,msg,'Não consegui tirar o print desse site agora 😅\nConfere se o link tá certo e tenta de novo.'); } };
