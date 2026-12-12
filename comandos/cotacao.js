// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'cotacao',aliases:['dolar','euro','cambio'],description:'Cotacao do dolar e euro em reais (AwesomeAPI, gratis)',
 async run(sock,msg){ try{ const r=await axios.get(apis.get('cotacao')+'/json/last/USD-BRL,EUR-BRL,GBP-BRL',{timeout:12000});
   const u=r.data.USDBRL, e=r.data.EURBRL, g=r.data.GBPBRL;
   await responder(sock,msg.key.remoteJid,msg,`💵 *COTACAO (em R$)*\n\n🇺🇸 Dolar: R$ ${u.bid} (${u.pctChange>0?'▲':'▼'} ${u.pctChange}%)\n🇪🇺 Euro: R$ ${e.bid} (${e.pctChange>0?'▲':'▼'} ${e.pctChange}%)\n🇬🇧 Libra: R$ ${g.bid} (${g.pctChange>0?'▲':'▼'} ${g.pctChange}%)`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('ver a cotacao agora.')); } } };
