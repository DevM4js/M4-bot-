// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'sol',aliases:['nascer','pordosol'],description:'Horario do nascer e do por do sol (Open-Meteo, gratis)',
 async run(sock,msg,args){ const cidade=args.join(' ')||'Sao Paulo';
  try{ const g=await axios.get('https://geocoding-api.open-meteo.com/v1/search',{params:{name:cidade,count:1,language:'pt',format:'json'},timeout:10000});
   const c=(g.data.results||[])[0]; if(!c) throw new Error('cidade');
   const r=await axios.get('https://api.open-meteo.com/v1/forecast',{params:{latitude:c.latitude,longitude:c.longitude,daily:'sunrise,sunset',timezone:'America/Sao_Paulo',forecast_days:1},timeout:10000});
   const nascer=r.data?.daily?.sunrise?.[0], por=r.data?.daily?.sunset?.[0];
   if(!nascer||!por) throw new Error('vazio');
   await responder(sock,msg.key.remoteJid,msg,`🌅 *Sol em ${c.name}*\n\nNasce às: ${nascer.slice(11)}\nSe põe às: ${por.slice(11)}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Não consegui ver o sol agora. Tenta $previsao com o nome da cidade.'); } } };
