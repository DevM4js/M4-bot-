// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'fato',aliases:['curiosidade','fact'],description:'Fato curioso (API gratis)',
 async run(sock,msg){ try{ const r=await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en',{timeout:8000}); await responder(sock,msg.key.remoteJid,msg,`🤓 Fato: ${r.data.text}`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,'🤓 Fato: o mel nunca estraga.'); } } };
