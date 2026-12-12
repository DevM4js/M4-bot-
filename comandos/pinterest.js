// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
const vida=require('../utils/vida');
// O endpoint do Popcat morreu (404). Agora usa o Openverse (API aberta,
// sem chave, testada com 200) e cai pro link do Pinterest se falhar.
module.exports={name:'pinterest',aliases:['pin'],description:'Busca imagem (Openverse, gratis)',
 async run(sock,msg,args){
  const q=args.join(' ');
  if(!q){ await responder(sock,msg.key.remoteJid,msg,'O que você quer ver? 📌\nUse: $pinterest desenho de gato'); return; }
  const link=`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`;
  await responder(sock,msg.key.remoteJid,msg,vida.espera('sua imagem'));
  try{
    const r=await axios.get('https://api.openverse.org/v1/images/',{params:{q:q,page_size:5},timeout:15000});
    const imgs=(r.data.results||[]).filter(x=>x.url&&/\.(jpg|jpeg|png|webp)(\?|$)/i.test(x.url));
    if(imgs.length){ const img=imgs[Math.floor(Math.random()*imgs.length)];
      await sock.sendMessage(msg.key.remoteJid,{image:{url:img.url},caption:`📌 ${q}\n📷 ${img.title||''}\nVer mais: ${link}`},{quoted:msg}); return; }
  }catch(e){}
  await responder(sock,msg.key.remoteJid,msg,`📌 Não achei uma imagem de "${q}" agora, mas vê aqui:\n${link}`);
 } };
