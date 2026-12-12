// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const axios=require('axios');
module.exports={name:'pokemon',aliases:['poke'],description:'Info de Pokemon (PokeAPI gratis)',
 async run(sock,msg,args){ const n=(args[0]||'').toLowerCase(); if(!n){ await responder(sock,msg.key.remoteJid,msg,'Use: $pokemon pikachu'); return; } try{ const r=await axios.get(`${apis.get('pokemon')}/api/v2/pokemon/${n}`,{timeout:10000}); const p=r.data; await responder(sock,msg.key.remoteJid,msg,`⚡ ${p.name.toUpperCase()} (#${p.id})\nTipo: ${p.types.map(t=>t.type.name).join(', ')}\nAltura: ${p.height/10}m | Peso: ${p.weight/10}kg`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Pokemon nao encontrado.'); } } };
