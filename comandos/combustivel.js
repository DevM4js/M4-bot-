// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'combustivel',aliases:[],description:'Consumo do carro: km/l e custo por km',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const km=num(args[0]), litros=num(args[1]), preco=num(args[2]);
  if([km,litros].some(isNaN)||km<=0||litros<=0){ await responder(sock,jid,msg,'⛽ *CONSUMO DE COMBUSTÍVEL*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$combustivel 420 35 5,89\n(rodou 420 km com 35 litros, gasolina a R$5,89)'); return; }
  const consumo=km/litros;
  const nota=consumo>=15?'excelente! 🏆':consumo>=12?'muito bom 😊':consumo>=9?'normal 🙂':consumo>=7?'alto 😬':'bebendo demais! 🔥';
  let custo='';
  if(!isNaN(preco)&&preco>0) custo='\n💸 Gasto: R$ '+fmt(litros*preco)+'\n🛣️ Custo por km: R$ '+fmt(litros*preco/km)+'\n📅 1.000 km/mês ≈ R$ '+fmt(1000/consumo*preco,0)+'/mês';
  await responder(sock,jid,msg,'⛽ *CONSUMO*\n━━━━━━━━━━━━━━━\n🚗 '+fmt(km,0)+' km com '+fmt(litros,1)+' litros\n🎯 Consumo: *'+fmt(consumo,1)+' km/l* — '+nota+custo); } };
