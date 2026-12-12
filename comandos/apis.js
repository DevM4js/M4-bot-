// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Testa as APIs principais do bot (as URLs ATUAIS do registro,
// com as trocas do $mudarapi aplicadas) e mostra quais estao online.
// Todas em paralelo, timeout de 4s cada.
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const apis=require('../utils/apis');
const UA='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
module.exports={name:'apis',aliases:['api','statusapi'],description:'Testa as APIs do bot e mostra quais estao online',
 async run(sock,msg){
  await responder(sock,msg.key.remoteJid,msg,vida.espera('o teste das APIs'));
  const lista=apis.listar();
  const resultados=await Promise.all(lista.map(async a=>{
    try{
      const r=await axios.get(a.url+a.teste,{timeout:4000,validateStatus:()=>true,headers:{'User-Agent':UA}});
      return {...a,online:(r.status>=200&&r.status<400)||r.status===429};
    }catch(e){ return {...a,online:false}; }
  }));
  const online=resultados.filter(r=>r.online).length;
  const linhas=resultados.map(r=>`${r.online?'✅':'❌'} ${r.nome} — ${r.desc}${r.trocada?' (URL trocada)':''}`);
  await responder(sock,msg.key.remoteJid,msg,`🌐 *STATUS DAS APIS*\n\n${linhas.join('\n')}\n\n${online} de ${resultados.length} APIs online`);
 } };
