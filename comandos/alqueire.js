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

module.exports = { name: 'alqueire', aliases: [], description: 'Converte alqueire paulista/mineiro em hectares e m²',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const v=num(args[0]); const tipo=norm(args[1]||'paulista');
if(isNaN(v)||v<=0){ await R('🌾 *ALQUEIRE*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $alqueire 2 — 2 alqueires paulistas\n• $alqueire 2 mineiro\n• $alqueire 10 ha — hectares pra alqueire'); return; }
if(tipo==='ha'||tipo==='hectare'||tipo==='hectares'){ await R('🌾 *'+fmt(v)+' hectares*\n━━━━━━━━━━━━━━━\n• Alqueire paulista (2,42 ha): *'+fmt(v/2.42)+'*\n• Alqueire mineiro (4,84 ha): *'+fmt(v/4.84)+'*\n• m²: *'+fmt(v*10000,0)+'*'); return; }
const haPorAlq=tipo.startsWith('mineir')||tipo.startsWith('goian')?4.84:2.42;
const rotulo=haPorAlq===4.84?'mineiro/goiano':'paulista';
await R('🌾 *'+fmt(v)+' alqueire(s) '+rotulo+'*\n━━━━━━━━━━━━━━━\n• Hectares: *'+fmt(v*haPorAlq)+' ha*\n• m²: *'+fmt(v*haPorAlq*10000,0)+' m²*\n• Acres: *'+fmt(v*haPorAlq*2.47105)+'*\n\n💡 1 alqueire paulista = 2,42 ha | mineiro = 4,84 ha');
 } };
