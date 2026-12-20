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

module.exports = { name: 'deficitcalorico', aliases: [], description: 'Em quanto tempo perde X kg com déficit calórico',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const atual=num(args[0]), meta=num(args[1]); const deficit=num(args[2])||500;
if(isNaN(atual)||isNaN(meta)||atual<=meta){ await R('📉 *DÉFICIT CALÓRICO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$deficitcalorico 80 75 500\n(de 80 pra 75 kg, déficit de 500 kcal/dia)'); return; }
const kg=atual-meta; const dias=kg*7700/deficit;
await R('📉 *DE '+fmt(atual,1)+' PRA '+fmt(meta,1)+' KG*\n━━━━━━━━━━━━━━━\n• Faltam: '+fmt(kg,1)+' kg\n• Com déficit de '+fmt(deficit,0)+' kcal/dia: *≈ '+fmt(dias,0)+' dias* ('+fmt(dias/30,1)+' meses)\n• Ritmo: ≈ '+fmt(deficit*7/7700,2)+' kg/semana\n\n💡 1 kg de gordura ≈ 7.700 kcal. Ritmo saudável: 0,5–1 kg/semana.');
 } };
