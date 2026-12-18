// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { fotos18Candidatas, baixarFoto18, registrarHistorico18, destinoPV, responderPV, avisarFalhaPV }=require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
module.exports={name:'pack',aliases:['pack18'],description:'+18 Pack com 5 fotos adultas',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'pack')) return; const d=await destinoPV(sock,msg);
  const pvOk=await responderPV(sock,msg,'🔞 *+18 — so para maiores de 18 anos.*\n\n📦 Preparando seu pack com 5 fotos...',d);
  if(!pvOk){ if(d.grupo) await avisarFalhaPV(sock,msg,d); return; }
  const candidatas=await fotos18Candidatas(null,16,'foto18');
  let enviadas=0;
  for(const foto of candidatas){
   if(enviadas>=5) break;
   const img=await baixarFoto18(foto.url); if(!img) continue;
   try{ await sock.sendMessage(d.pv,{image:img}, d.grupo?{}:{quoted:msg}); registrarHistorico18('foto18',foto.url); enviadas++; }catch(e){ console.log('❌ +18: falha ao entregar foto do pack no PV: '+(e&&e.message||e)); }
  }
  if(enviadas>0) await responderPV(sock,msg,'🔞 *Pack +18 entregue!* ✅ ('+enviadas+' foto'+(enviadas>1?'s':'')+')\n\nQuer outro? Manda $pack de novo.');
  else await responder(sock,msg.key.remoteJid,msg,'🔞 *+18*\n\nAs APIs de foto estão fora do ar agora 😅 Tenta o $pack de novo daqui a pouco!');
  if(d.grupo) await responder(sock,msg.key.remoteJid,msg,d.aviso); } };
