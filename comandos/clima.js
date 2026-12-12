// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'clima',aliases:['tempo','weather'],description:'Clima (API gratis wttr.in)',
 async run(sock,msg,args){ const c=args.join(' ')||'Sao Paulo'; try{ const r=await axios.get(`${apis.get('previsao')}/${encodeURIComponent(c)}?format=j1`,{timeout:10000}); const cur=r.data.current_condition[0]; await responder(sock,msg.key.remoteJid,msg,`🌤️ Clima em ${c}:\nTemperatura: ${cur.temp_C}°C\nSensacao: ${cur.FeelsLikeC}°C\nDescricao: ${cur.weatherDesc[0].value}\nUmidade: ${cur.humidity}%`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('ver o clima agora.')); } } };
