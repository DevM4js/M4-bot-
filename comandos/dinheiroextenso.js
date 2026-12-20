// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

function extenso(n){
 const u=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
 const d=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
 const c=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
 function ate999(x){ if(x===0)return ''; if(x===100)return 'cem';
  const partes=[]; const cen=Math.floor(x/100), resto=x%100;
  if(cen)partes.push(c[cen]);
  if(resto){ if(resto<20)partes.push(u[resto]); else { const dez=Math.floor(resto/10), un=resto%10; partes.push(d[dez]+(un?' e '+u[un]:'')); } }
  return partes.join(' e '); }
 if(n===0)return 'zero';
 const escalas=[[1000000000,'bilhão','bilhões'],[1000000,'milhão','milhões'],[1000,'mil','mil']];
 let resto=n; const partes=[]; let ultimaQtd=0;
 for(const [valor,sing,plur] of escalas){ const q=Math.floor(resto/valor);
  if(q){ partes.push(valor===1000&&q===1?'mil':ate999(q)+' '+(q===1?sing:plur)); ultimaQtd=q; resto%=valor; } }
 if(resto){ partes.push(ate999(resto)); ultimaQtd=resto; }
 if(partes.length===1)return partes[0];
 const usaE=ultimaQtd<100||ultimaQtd%100===0;
 return partes.slice(0,-1).join(' ')+(usaE?' e ':' ')+partes[partes.length-1];
}

module.exports={name:'dinheiroextenso',aliases:[],description:'Valor em reais por extenso (pra cheque/recibo)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dinheiroextenso 1234,56');
const m=t.replace(/r\$/i,'').trim().replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');
const v=Number(m);
if(!isFinite(v)||v<0||v>999999999) return responder(sock,jid,msg,'📌 Ex.: $dinheiroextenso 1234,56');
const reais=Math.floor(v); const cent=Math.round((v-reais)*100);
let out=extenso(reais)+(reais===1?' real':' reais');
if(cent)out+=' e '+extenso(cent)+(cent===1?' centavo':' centavos');
return responder(sock,jid,msg,'💵 *R$ '+v.toFixed(2).replace('.',',')+'*\n\n'+out);
 } };
