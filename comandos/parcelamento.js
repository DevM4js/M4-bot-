// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'parcelamento',aliases:[],description:'Calcula parcela com juros (mostra o custo real)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const valor=num(args[0]), n=parseInt(args[1]); let juros=num(args[2]);
  if(isNaN(valor)||isNaN(n)||valor<=0||n<1){ await responder(sock,jid,msg,'💳 *PARCELAMENTO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$parcelamento 1200 12 2\n(R$1.200 em 12x com 2% ao mês)\n\n💡 Sem juros: $parcelamento 1200 12'); return; }
  if(isNaN(juros)) juros=0; const i=juros/100;
  const parcela=i>0?valor*i/(1-Math.pow(1+i,-n)):valor/n;
  const total=parcela*n;
  await responder(sock,jid,msg,'💳 *PARCELAMENTO*\n━━━━━━━━━━━━━━━\n🏷️ Preço à vista: R$ '+fmt(valor)+'\n📆 '+n+'x de *R$ '+fmt(parcela)+'*\n💰 Total pago: *R$ '+fmt(total)+'*'+(juros>0?'\n🔥 Juros pagos: R$ '+fmt(total-valor)+' ('+fmt((total/valor-1)*100,1)+'% a mais!)\n\n⚠️ Parcelar com juros sai caro — compara com o desconto à vista!':'\n✅ Sem juros: mesmo preço à vista. Aproveita!')); } };
