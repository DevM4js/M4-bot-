// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"ipva",aliases:["ipvacalculo"],description:"Estima o IPVA pelo valor do veículo",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const valor=num(args[0]); let aliq=num(args[1]);
 if(isNaN(valor)||valor<=0){ await responder(sock,jid,msg,`🚗 *CALCULADORA DE IPVA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$ipva 60000        (carro de R$ 60 mil, alíquota padrão 4%)\n$ipva 60000 2      (alíquota de 2%, comum pra moto em vários estados)\n\nA alíquota varia por estado e veículo: carro costuma ser 2%–4%, moto 1%–3,5%.`); return; }
 if(isNaN(aliq)||aliq<=0||aliq>10) aliq=4;
 const ipva=valor*aliq/100;
 await responder(sock,jid,msg,`🚗 *IPVA ESTIMADO*\n━━━━━━━━━━━━━━━\n💰 Valor do veículo (FIPE): ${brl(valor)}\n📊 Alíquota: ${fmt(aliq,1)}%\n🧾 *IPVA do ano: ${brl(ipva)}*\n\n💳 À vista com ~3% de desconto: *${brl(ipva*0.97)}*\n📅 Parcelado em 5x: ${brl(ipva/5)}/mês\n📅 Parcelado em 3x: ${brl(ipva/3)}/mês\n\n💡 Não esquece do licenciamento anual e do seguro obrigatório quando cobrado. Veículo com +15–20 anos costuma ser isento (varia por estado).`);
 } };
