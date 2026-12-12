// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const axios=require('axios');
module.exports={name:'pesquisa',aliases:['google','buscar','search'],description:'Pesquisa na internet (API gratis)',
 async run(sock,msg,args){
  const q=args.join(' ');
  if(!q){ await responder(sock,msg.key.remoteJid,msg,'Use: $pesquisa quem inventou o aviao?'); return; }
  try{
    const r=await axios.get(apis.get('pesquisa')+'/',{params:{q,format:'json',no_html:1},timeout:10000});
    const txt=r.data.AbstractText||r.data.RelatedTopics?.[0]?.Text||'';
    if(txt) await responder(sock,msg.key.remoteJid,msg,`🔎 *Pesquisa: ${q}*\n\n${txt}\n\nFonte: ${r.data.AbstractURL||'https://duckduckgo.com/?q='+encodeURIComponent(q)}`);
    else await responder(sock,msg.key.remoteJid,msg,`🔎 Nao achei um resumo direto. Pesquisa aqui:\nhttps://www.google.com/search?q=${encodeURIComponent(q)}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,`🔎 Pesquisa aqui:\nhttps://www.google.com/search?q=${encodeURIComponent(q)}`); }
 } };
