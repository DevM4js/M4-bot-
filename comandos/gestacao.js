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

module.exports = { name: 'gestacao', aliases: [], description: 'Semanas de gestação e data provável do parto pela DUM',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const dum=dataBR(args[0]);
if(!dum){ await R('🤰 *GESTAÇÃO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$gestacao 01/09/2026\n(data da última menstruação — DUM)'); return; }
const hoje=new Date(); hoje.setHours(0,0,0,0);
const dias=Math.floor((hoje-dum)/86400000);
if(dias<0||dias>320){ await R('🤰 Confira a data: a DUM precisa ser nos últimos ~9 meses. Ex.: $gestacao 01/09/2026'); return; }
const dpp=new Date(dum.getTime()+280*86400000);
const semanas=Math.floor(dias/7), resto=dias%7;
const trimestre=semanas<14?'1º trimestre 🌱':semanas<28?'2º trimestre 🌸':'3º trimestre 🎀';
await R('🤰 *GESTAÇÃO*\n━━━━━━━━━━━━━━━\n• DUM: '+fmtData(dum)+'\n• Hoje: *'+semanas+' semanas e '+resto+' dia(s)* ('+trimestre+')\n• Data provável do parto: *'+fmtData(dpp)+'*\n• Faltam ≈ '+Math.max(0,280-dias)+' dias\n\n💡 Estimativa pela DUM; o ultrassom do 1º trimestre é mais preciso. Pré-natal em dia!');
 } };
