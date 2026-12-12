// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const axios=require('axios');
// MyMemory primeiro; se ele limitar (429), tenta o endpoint gratuito
// do Google Tradutor (gtx, sem chave). Se os dois falharem, avisa.
module.exports={name:'tradutor',aliases:['translate','traduzir'],description:'Traduz texto (gratis, sem chave)',
 async run(sock,msg,args){ const txt=args.join(' '); if(!txt){ await responder(sock,msg.key.remoteJid,msg,'O que você quer traduzir? 🌐\nUse: $tradutor hello world\n(Padrão: inglês -> português. Use $tradutor pt-en <texto> pra inverter)'); return; }
  let de='en', para='pt', texto=txt;
  const m=txt.match(/^([a-z]{2})-([a-z]{2})\s+(.+)$/);
  if(m){ de=m[1]; para=m[2]; texto=m[3]; }
  try{ const r=await axios.get(apis.get('tradutor')+'/get',{params:{q:texto,langpair:de+'|'+para},timeout:15000});
   const out=r.data?.responseData?.translatedText; if(out){ await responder(sock,msg.key.remoteJid,msg,`🌐 *Tradução (${de} -> ${para})*\n\n${out}`); return; }
  }catch(e){}
  try{ const r=await axios.get('https://translate.googleapis.com/translate_a/single',{params:{client:'gtx',sl:de,tl:para,dt:'t',q:texto},timeout:15000});
   const out=(r.data?.[0]||[]).map(x=>x[0]).join(''); if(out){ await responder(sock,msg.key.remoteJid,msg,`🌐 *Tradução (${de} -> ${para})*\n\n${out}`); return; }
  }catch(e){}
  await responder(sock,msg.key.remoteJid,msg,'Não consegui traduzir agora 😅\nOs tradutores gratuitos têm limite por hora, tenta de novo daqui a pouco.'); } };
