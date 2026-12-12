// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'cep',aliases:[],description:'Consulta CEP (ViaCEP gratis)',
 async run(sock,msg,args){ const cep=(args[0]||'').replace(/[^0-9]/g,''); if(cep.length!==8){ await responder(sock,msg.key.remoteJid,msg,'Use: $cep 01001000'); return; } try{ const r=await axios.get(`${apis.get('cep')}/ws/${cep}/json/`,{timeout:8000}); if(r.data.erro){ await responder(sock,msg.key.remoteJid,msg,'CEP nao encontrado.'); return; } await responder(sock,msg.key.remoteJid,msg,`📮 CEP ${r.data.cep}\n${r.data.logradouro||''} - ${r.data.bairro||''}\n${r.data.localidade} - ${r.data.uf}`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('consultar o CEP.')); } } };
