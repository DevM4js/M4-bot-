// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'cachorro',aliases:['dog','cao'],description:'Foto de cachorro aleatoria',
 async run(sock,msg){ try{ const r=await axios.get(apis.get('cachorro')+'/api/breeds/image/random',{timeout:8000}); await sock.sendMessage(msg.key.remoteJid,{image:{url:r.data.message},caption:'🐶 Au au!'},{quoted:msg}); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('buscar um cachorro agora.')); } } };
