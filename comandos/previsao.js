// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'previsao',aliases:['forecast','previsaotempo'],description:'Previsao do tempo em tal cidade (3 dias)',
 async run(sock,msg,args){
  const c=args.join(' ')||'Sao Paulo';
  try{
    const r=await axios.get(`${apis.get('previsao')}/${encodeURIComponent(c)}?format=j1`,{timeout:10000});
    const dias=r.data.weather.slice(0,3).map(d=>`${d.date}: ${d.hourly[4]?.weatherDesc?.[0]?.value||''} - Max ${d.maxtempC}C / Min ${d.mintempC}C, chuva ${d.hourly[4]?.chanceofrain||0}%`).join('\n');
    const cur=r.data.current_condition[0];
    await responder(sock,msg.key.remoteJid,msg,`🌤️ Previsao em ${c}:\nAgora: ${cur.temp_C}C, ${cur.weatherDesc[0].value}\n\n${dias}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('ver a previsao agora.')); }
 } };
