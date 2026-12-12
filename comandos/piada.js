// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const axios=require('axios');
// JokeAPI em portugues so tem piada em duas partes (setup + delivery);
// pedir type=single em PT devolve 400 "No matching joke found".
// Por isso busca sem o type e aceita os dois formatos.
module.exports={name:'piada',aliases:['joke'],description:'Piada (API gratis)',
 async run(sock,msg){
  try{
   const r=await axios.get(apis.get('piada')+'/joke/Any?lang=pt',{timeout:8000});
   const d=r.data||{};
   const texto=d.joke||(d.setup&&d.delivery?`${d.setup}\n${d.delivery}`:null);
   if(texto){ await responder(sock,msg.key.remoteJid,msg,`😂 ${texto}`); return; }
   throw new Error('vazio');
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'😂 Por que o programador confunde Halloween com Natal? Porque OCT 31 == DEC 25.'); }
 } };
