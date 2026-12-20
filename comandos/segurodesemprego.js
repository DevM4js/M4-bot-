// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"segurodesemprego",aliases:["seguro"],description:"Estima parcelas e valor do seguro-desemprego",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const meses=num(args[0]); const salario=num(args[1]);
 if(isNaN(meses)||meses<=0){ await responder(sock,jid,msg,`🛟 *SEGURO-DESEMPREGO*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$segurodesemprego 14\n$segurodesemprego 14 2800   (meses trabalhados + salário médio)\n\nVale pra demissão sem justa causa. Estimo parcelas e valor.`); return; }
 let parcelas,regra;
 if(meses>=24){ parcelas=5; regra='24+ meses nos últimos 36: 5 parcelas'; }
 else if(meses>=12){ parcelas=4; regra='12–23 meses: 4 parcelas'; }
 else if(meses>=6){ parcelas=3; regra='6–11 meses: 3 parcelas'; }
 else { parcelas=0; regra='menos de 6 meses: ainda não tem direito na 1ª solicitação'; }
 let valor='';
 if(!isNaN(salario)&&salario>0&&parcelas>0){
  let v; if(salario<=2222.17) v=salario*0.8;
  else if(salario<=3703.99) v=1777.74+(salario-2222.17)*0.5;
  else v=2518.65;
  v=Math.max(v,1621);
  valor=`\n💰 Parcela estimada: *${brl(v)}*\n🏆 Total (${parcelas} parcelas): *${brl(v*parcelas)}*`; }
 await responder(sock,jid,msg,`🛟 *SEGURO-DESEMPREGO*\n━━━━━━━━━━━━━━━\n🗓️ Meses trabalhados: ${fmt(meses,0)}\n📋 ${regra}\n🎫 Parcelas: *${parcelas}*${valor}\n\n📌 *Regras principais:*\n• Só demissão sem justa causa (ou rescisão indireta)\n• Pedir entre 7 e 120 dias após a demissão\n• Não pode ter outra renda formal nem CNPJ ativo faturando\n• 2ª solicitação pede 9 meses; da 3ª em diante, 6 meses\n\n💡 Pede pelo app Carteira de Trabalho Digital. Valores de referência 2026 (tabela MTE).`);
 } };
