// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'aguaideal',aliases:[],description:'Quanta água beber por dia pelo seu peso',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const peso=num(args[0]);
  const ativo=/ativo|treino|esporte|academia/i.test(args.join(' '));
  if(isNaN(peso)||peso<20||peso>300){ await responder(sock,jid,msg,'💧 *ÁGUA IDEAL*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$aguaideal 70\n(seu peso em kg)\n\n🏃 Treina pesado? $aguaideal 70 ativo'); return; }
  const ml=peso*(ativo?45:35);
  await responder(sock,jid,msg,'💧 *SUA ÁGUA DO DIA*\n━━━━━━━━━━━━━━━\n⚖️ Peso: '+fmt(peso,0)+' kg'+(ativo?' (rotina ativa 🏃)':'')+'\n🎯 Meta: *'+fmt(ml/1000,2)+' litros/dia*\n🥤 Isso é ~'+Math.round(ml/250)+' copos de 250ml\n🍼 Ou '+fmt(ml/500,1)+' garrafinhas de 500ml\n\n💡 Espalha ao longo do dia, não vira tudo de uma vez!'); } };
