// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'conselho',aliases:['advice'],description:'Conselho (API gratis)',
 async run(sock,msg){ try{ const r=await axios.get('https://api.adviceslip.com/advice',{timeout:8000}); await responder(sock,msg.key.remoteJid,msg,`💡 Conselho: ${r.data.slip.advice}`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,'💡 Conselho: beba agua e descanse.'); } } };
