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

module.exports = { name: 'funcaolinear', aliases: [], description: 'Função do 1º grau: raiz, f(x) e gráfico descrito',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const a=num(args[0]), b=num(args[1]); const x=num(args[2]);
if(isNaN(a)||isNaN(b)||a===0){ await R('📈 *FUNÇÃO DO 1º GRAU*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$funcaolinear 2 4 3\n(f(x) = 2x + 4, calculo f(3) e a raiz)'); return; }
await R('📈 *f(x) = '+fmt(a,0)+'x '+(b>=0?'+ ':'− ')+fmt(Math.abs(b),0)+'*\n━━━━━━━━━━━━━━━\n• Raiz (f(x)=0): x = *'+fmt(-b/a,4)+'*\n• Corta o eixo y em: '+fmt(b,0)+'\n• '+(a>0?'Crescente 📈':'Decrescente 📉')+(!isNaN(x)?'\n• f('+fmt(x,0)+') = *'+fmt(a*x+b,2)+'*':''));
 } };
