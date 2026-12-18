// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'financiamento',aliases:[],description:'Simula financiamento PRICE x SAC',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const valor=num(args[0]), anos=num(args[1]), taxaAno=num(args[2]); let entrada=num(args[3]);
  if([valor,anos,taxaAno].some(isNaN)||valor<=0||anos<=0){ await responder(sock,jid,msg,'🏠 *FINANCIAMENTO*\n━━━━━━━━━━━━━━━\nCompara PRICE (parcela fixa) x SAC (parcela cai).\n\n📌 Exemplo:\n$financiamento 300000 30 10,5 60000\n(imóvel R$300 mil, 30 anos, 10,5% ao ano, entrada R$60 mil)'); return; }
  if(isNaN(entrada)) entrada=0;
  const principal=valor-entrada, n=Math.round(anos*12), i=Math.pow(1+taxaAno/100,1/12)-1;
  const pPrice=principal*i/(1-Math.pow(1+i,-n)); const totPrice=pPrice*n;
  const amort=principal/n; const primeiraSAC=amort+principal*i; const ultimaSAC=amort+amort*i;
  const jurosSAC=i*principal*(n+1)/2; const totSAC=principal+jurosSAC;
  await responder(sock,jid,msg,'🏠 *SIMULAÇÃO DE FINANCIAMENTO*\n━━━━━━━━━━━━━━━\n🏷️ Imóvel: R$ '+fmt(valor,0)+'\n💵 Entrada: R$ '+fmt(entrada,0)+'\n🏦 Financiado: R$ '+fmt(principal,0)+' em '+n+' meses\n📈 Taxa: '+fmt(taxaAno)+'% ao ano\n\n📌 *PRICE* (parcela fixa)\nParcela: R$ '+fmt(pPrice)+'\nTotal pago: R$ '+fmt(totPrice,0)+'\n\n📌 *SAC* (parcela diminui)\n1ª parcela: R$ '+fmt(primeiraSAC)+'\nÚltima: R$ '+fmt(ultimaSAC)+'\nTotal pago: R$ '+fmt(totSAC,0)+'\n\n🏆 SAC economiza R$ '+fmt(totPrice-totSAC,0)+' em juros!\n⚠️ Sem seguros/taxas do banco.'); } };
