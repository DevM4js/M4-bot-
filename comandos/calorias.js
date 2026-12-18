// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'calorias',aliases:[],description:'Taxa metabólica e calorias diárias (TMB/TDEE)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const sexo=(args[0]||'').toLowerCase(); const idade=num(args[1]),peso=num(args[2]); let altura=num(args[3]);
  if(!/^[mfh]/.test(sexo)||[idade,peso,altura].some(isNaN)){ await responder(sock,jid,msg,'🔥 *CALORIAS DO DIA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$calorias m 25 80 175\n(sexo m/f, idade, peso kg, altura cm)\n\n$calorias f 30 65 165'); return; }
  if(altura<3) altura*=100;
  const tmb=10*peso+6.25*altura-5*idade+(/^[mh]/.test(sexo)?5:-161);
  await responder(sock,jid,msg,'🔥 *SUAS CALORIAS*\n━━━━━━━━━━━━━━━\n😴 Metabolismo basal (TMB): *'+fmt(tmb,0)+' kcal/dia*\n\n📊 Gasto total conforme rotina:\n🛋️ Sedentário: '+fmt(tmb*1.2,0)+' kcal\n🚶 Leve (1-3 treinos/sem): '+fmt(tmb*1.375,0)+' kcal\n🏃 Moderado (3-5/sem): '+fmt(tmb*1.55,0)+' kcal\n🏋️ Intenso (6-7/sem): '+fmt(tmb*1.725,0)+' kcal\n\n🎯 Pra emagrecer: coma ~500 kcal abaixo do seu gasto.\n💪 Pra ganhar massa: ~300 kcal acima.\n⚠️ Estimativa (Mifflin-St Jeor), não substitui nutricionista.'); } };
