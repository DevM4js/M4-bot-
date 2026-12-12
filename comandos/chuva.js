// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
async function coords(cidade){
  const r=await axios.get('https://geocoding-api.open-meteo.com/v1/search',{params:{name:cidade,count:1,language:'pt',format:'json'},timeout:10000});
  const g=(r.data.results||[])[0]; if(!g) return null;
  return {nome:g.name,lat:g.latitude,lon:g.longitude};
}
module.exports={name:'chuva',aliases:['vaichover','rain'],description:'Vai chover hoje? (Open-Meteo, gratis)',
 async run(sock,msg,args){ const cidade=args.join(' ')||'Sao Paulo';
  try{ const c=await coords(cidade); if(!c) throw new Error('cidade');
   const r=await axios.get('https://api.open-meteo.com/v1/forecast',{params:{latitude:c.lat,longitude:c.lon,daily:'precipitation_probability_max',timezone:'America/Sao_Paulo',forecast_days:1},timeout:10000});
   const p=r.data?.daily?.precipitation_probability_max?.[0];
   if(p===undefined||p===null) throw new Error('vazio');
   const txt=p>=70?'Vai chover sim! Leva guarda-chuva ☔':p>=40?'Pode chover, fica esperto 🌦️':'Não deve chover hoje ☀️';
   await responder(sock,msg.key.remoteJid,msg,`🌧️ *Vai chover em ${c.nome}?*\n\nChance de chuva hoje: ${p}%\n${txt}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Não consegui ver a chuva agora. Tenta $previsao com o nome da cidade.'); } } };
