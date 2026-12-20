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

module.exports = { name: 'fioeletrico', aliases: [], description: 'Bitola do fio pela corrente e queda de tensão',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const corrente=num(args[0]), distancia=num(args[1])||10;
if(isNaN(corrente)||corrente<=0){ await R('🔌 *BITOLA DO FIO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$fioeletrico 20 30\n(circuito de 20A, fio com 30 m até o quadro)'); return; }
const tabela=[[10,1.5],[16,2.5],[25,4],[32,6],[41,10],[57,16],[76,25]];
const rec=tabela.find(([max])=>corrente<=max);
if(!rec){ await R('⚠️ Corrente acima de 76A: chame um eletricista pra dimensionar (25 mm² pra cima).'); return; }
const secao=rec[1];
const queda=2*distancia*corrente*0.0172/secao;
await R('🔌 *FIO PRA '+fmt(corrente,0)+'A*\n━━━━━━━━━━━━━━━\n• Bitola recomendada: *'+fmt(secao,1)+' mm²*\n• Queda de tensão em '+fmt(distancia,0)+' m: ≈ '+fmt(queda,1)+'V ('+fmt(queda/220*100,1)+'% em 220V)\n'+(queda/220>0.04?'⚠️ Queda acima de 4%: suba uma bitola.':'✅ Queda dentro do limite de 4%.')+'\n\n⚠️ Referência NBR 5410 simplificada — instalação exige profissional.');
 } };
