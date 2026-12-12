// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'verificar',aliases:['checklink','verificarlink'],description:'Verifica se um link ja foi denunciado como perigoso (urlscan, gratis)',
 async run(sock,msg,args){ const url=args[0]||''; if(!/^https?:\/\//.test(url)){ await responder(sock,msg.key.remoteJid,msg,'Use: $verificar <link>\nEx: $verificar https://site-suspeito.com'); return; }
  try{ const host=new URL(url).hostname;
   const r=await axios.get('https://urlscan.io/api/v1/search/',{params:{q:'domain:'+host},timeout:15000});
   const total=r.data.total||0; const mal=(r.data.results||[]).filter(x=>(x.verdicts&&x.verdicts.overall&&x.verdicts.overall.malicious)).length;
   let aviso='✅ Nenhum registro de perigo encontrado para esse dominio.';
   if(mal>0) aviso=`⛔ CUIDADO: ${mal} analise(s) marcaram esse dominio como malicioso! Nao clique.`;
   else if(total>0) aviso=`⚠️ Esse dominio ja foi analisado ${total} vez(es) e nao foi marcado como malicioso. Mesmo assim, desconfie de links estranhos.`;
   await responder(sock,msg.key.remoteJid,msg,`🔒 *Verificacao de link*\n\n🌐 ${host}\n${aviso}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('verificar esse link agora.')); } } };
