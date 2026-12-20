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

module.exports={name:'numeroporextenso',aliases:[],description:'Número por extenso (0 a bilhões)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$numeroporextenso 1234');
const n=Number(t.replace(/\./g,''));
if(!Number.isInteger(n)||n<0||n>999999999999) return responder(sock,jid,msg,'📌 Manda um número inteiro de 0 a 999.999.999.999. Ex.: $numeroporextenso 1234');
return responder(sock,jid,msg,'🔢 *'+n.toLocaleString('pt-BR')+'*\n\n'+extenso(n));
 } };
