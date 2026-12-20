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

module.exports = { name: 'contrastecor', aliases: [], description: 'Contraste WCAG entre texto e fundo (acessibilidade)',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const parse=s=>{ const m=String(s||'').match(/^#?([0-9a-f]{6})$/i); if(!m) return null;
 const n=parseInt(m[1],16); return [(n>>16)&255,(n>>8)&255,n&255]; };
const c1=parse(args[0]), c2=parse(args[1]);
if(!c1||!c2){ await R('👁️ *CONTRASTE DE CORES*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$contrastecor #000000 #FFFFFF\n(cor do texto e cor do fundo)'); return; }
const lum=c=>{ const f=v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); };
 return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]); };
const l1=lum(c1), l2=lum(c2);
const ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
await R('👁️ *CONTRASTE '+args[0]+' x '+args[1]+'*\n━━━━━━━━━━━━━━━\n• Razão: *'+fmt(ratio,2)+':1*\n• Texto normal (AA ≥ 4,5): '+(ratio>=4.5?'✅ passa':'❌ reprova')+'\n• Texto grande (AA ≥ 3): '+(ratio>=3?'✅ passa':'❌ reprova')+'\n• AAA (≥ 7): '+(ratio>=7?'✅ passa':'❌ reprova'));
 } };
