// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'fatogato',aliases:['fatodegato','catfact'],description:'Fato curioso sobre gatos (catfact.ninja, gratis)',
 async run(sock,msg){ try{ const r=await axios.get('https://catfact.ninja/fact',{timeout:10000});
   await responder(sock,msg.key.remoteJid,msg,`🐱 *FATO DE GATO*\n\n${r.data.fact}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'🐱 Você sabia? Gatos passam 70% da vida dormindo! 😴'); } } };
