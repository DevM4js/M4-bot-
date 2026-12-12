// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $meme: meme aleatório. Fonte principal meme-api.com; se ela cair
// (já respondeu 530 na auditoria), cai pra reserva do Popcat.
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'meme',aliases:[],description:'Meme aleatório',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  try{
    const r=await axios.get(apis.get('meme')+'/gimme',{timeout:10000});
    if(r.data&&r.data.url){
      await sock.sendMessage(jid,{image:{url:r.data.url},caption:`😂 ${r.data.title||'Meme'}`},{quoted:msg});
      return;
    }
    throw new Error('meme vazio');
  }catch(e){}
  try{
    const r=await axios.get('https://api.popcat.xyz/meme',{timeout:10000});
    const img=r.data&&r.data.content&&(r.data.content.image||r.data.content.imageHigh);
    if(img){
      await sock.sendMessage(jid,{image:{url:img},caption:`😂 ${r.data.title||'Meme'}`},{quoted:msg});
      return;
    }
    throw new Error('meme reserva vazio');
  }catch(e){
    await responder(sock,jid,msg,vida.erro('buscar um meme agora, as fontes estão fora do ar. Tenta de novo daqui a pouco.'));
  }
 } };
