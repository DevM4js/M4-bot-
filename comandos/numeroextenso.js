// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

const num=s=>{ if(s==null) return NaN; s=String(s).trim().replace(/r\$/i,'').replace(/%$/,'').trim();
 if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s=s.replace(/\./g,'').replace(',','.');
 else if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.');
 return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const dataBR=s=>{ if(!s) return null; s=String(s).trim(); let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
 let d,mo,y; if(m){d=+m[1];mo=+m[2];y=+m[3];} else { m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if(!m) return null; y=+m[1];mo=+m[2];d=+m[3]; }
 const dt=new Date(y,mo-1,d); return (dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d)?dt:null; };
const fmtData=dt=>String(dt.getDate()).padStart(2,'0')+'/'+String(dt.getMonth()+1).padStart(2,'0')+'/'+dt.getFullYear();
const horaMin=s=>{ const m=String(s||'').match(/^(\d{1,2})[:h](\d{2})?$/i); if(!m) return NaN; const h=+m[1],mi=+(m[2]||0); return (h<24&&mi<60)?h*60+mi:NaN; };
const fmtHora=min=>{ min=((Math.round(min)%1440)+1440)%1440; return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0'); };

module.exports = { name: 'numeroextenso', aliases: [], description: 'Valor em reais por extenso pra cheque/contrato',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const valor=num(args[0]);
if(isNaN(valor)||valor<0||valor>999999999){ await R('✍️ *VALOR POR EXTENSO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$numeroextenso 1234,56'); return; }
const U=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
const D=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
const C=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
const ate999=n=>{ if(n===0) return ''; if(n===100) return 'cem';
 const c=Math.floor(n/100), r=n%100;
 const partes=[]; if(c) partes.push(C[c]);
 if(r){ if(r<20) partes.push(U[r]); else { partes.push(D[Math.floor(r/10)]); if(r%10) partes.push(U[r%10]); } }
 return partes.join(' e '); };
const extenso=n=>{ if(n===0) return 'zero';
 const milhoes=Math.floor(n/1000000), mil=Math.floor(n%1000000/1000), resto=n%1000;
 const partes=[];
 if(milhoes) partes.push(ate999(milhoes)+(milhoes===1?' milhão':' milhões'));
 if(mil) partes.push((mil===1?'mil':ate999(mil)+' mil'));
 if(resto) partes.push(ate999(resto));
 if(partes.length===1) return partes[0];
 const ultimo=partes.pop();
 const liga=(resto&&(resto<100||resto%100===0))?' e ':' ';
 return partes.join(' ')+liga+ultimo; };
const reais=Math.floor(valor), centavos=Math.round((valor-reais)*100);
let txt=extenso(reais)+(reais===1?' real':' reais');
if(centavos) txt+=' e '+extenso(centavos)+(centavos===1?' centavo':' centavos');
await R('✍️ *'+brl(valor)+' POR EXTENSO*\n━━━━━━━━━━━━━━━\n*'+txt+'*');
 } };
