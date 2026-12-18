// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'anosluz',aliases:[],description:'Converte anos-luz em km e vice-versa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const bruto=(args[0]||'').toLowerCase();
  const emKm=/km$/.test(bruto); const v=num(bruto.replace(/km$/,''));
  if(isNaN(v)||v<=0){ await responder(sock,jid,msg,'🌌 *ANOS-LUZ*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $anosluz 4,24 — distância da estrela mais perto (Proxima Centauri)\n• $anosluz 384400km — distância da Lua em anos-luz'); return; }
  const KM_AL=9460730472580.8;
  if(emKm){ await responder(sock,jid,msg,'🌌 *DISTÂNCIA ESPACIAL*\n━━━━━━━━━━━━━━━\n🚀 '+fmt(v,0)+' km = *'+(v/KM_AL).toExponential(3).replace('.',',')+' anos-luz*\n💡 A luz leva '+fmt(v/299792.458,2)+' segundos pra percorrer isso.\n✈️ De avião (900 km/h): '+fmt(v/900/24/365,1)+' anos!'); return; }
  const km=v*KM_AL;
  await responder(sock,jid,msg,'🌌 *DISTÂNCIA ESPACIAL*\n━━━━━━━━━━━━━━━\n✨ '+fmt(v)+' anos-luz = *'+km.toExponential(3).replace('.',',')+' km*\n('+fmt(km/1e12)+' trilhões de km)\n\n✈️ De avião (900 km/h) levaria '+fmt(km/900/24/365,0)+' anos\n🚗 De carro (100 km/h): '+fmt(km/100/24/365,0)+' anos'); } };
