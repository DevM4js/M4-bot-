// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const axios=require('axios');
module.exports={name:'letra',aliases:['lyrics'],description:'Letra da musica (lyrics.ovh gratis)',
 async run(sock,msg,args){ const txt=args.join(' '); const [artista,...rest]=txt.split('-'); const titulo=rest.join('-').trim(); if(!artista||!titulo){ await responder(sock,msg.key.remoteJid,msg,'Use: $letra artista - titulo'); return; } try{ const r=await axios.get(`${apis.get('letra')}/v1/${encodeURIComponent(artista.trim())}/${encodeURIComponent(titulo)}`,{timeout:10000}); await responder(sock,msg.key.remoteJid,msg,`${artista.trim()} - ${titulo}\n\n${(r.data.lyrics||'Letra nao encontrada').slice(0,3000)}`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Letra nao encontrada.'); } } };
