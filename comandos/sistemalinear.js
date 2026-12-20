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

module.exports = { name: 'sistemalinear', aliases: [], description: 'Resolve sistema de 2 equações (x e y)',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const v=args.map(num);
if(v.length<6||v.slice(0,6).some(isNaN)){ await R('🧮 *SISTEMA LINEAR*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$sistemalinear 2 1 7 1 -1 2\n(2x + 1y = 7 e 1x − 1y = 2)'); return; }
const [a,b,c,d,e,f]=v; const det=a*e-b*d;
if(det===0){ await R('🧮 Sistema sem solução única (retas paralelas/coincidentes). Confira os coeficientes.'); return; }
const x=(c*e-b*f)/det, y=(a*f-c*d)/det;
await R('🧮 *SISTEMA*\n━━━━━━━━━━━━━━━\n'+fmt(a,0)+'x '+(b>=0?'+ ':'− ')+fmt(Math.abs(b),0)+'y = '+fmt(c,0)+'\n'+fmt(d,0)+'x '+(e>=0?'+ ':'− ')+fmt(Math.abs(e),0)+'y = '+fmt(f,0)+'\n━━━━━━━━━━━━━━━\n🎯 x = *'+fmt(x,4)+'*\n🎯 y = *'+fmt(y,4)+'*');
 } };
