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

module.exports = { name: 'bagagemmedidas', aliases: [], description: 'Soma das medidas da mala vs limite da companhia',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const c=num(args[0]), l=num(args[1]), a=num(args[2]);
if([c,l,a].some(isNaN)||c<=0||l<=0||a<=0){ await R('🧳 *MEDIDAS DA MALA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$bagagemmedidas 55 35 25\n(comprimento, largura e altura em cm)'); return; }
const soma=c+l+a;
await R('🧳 *MALA '+fmt(c,0)+'x'+fmt(l,0)+'x'+fmt(a,0)+' cm*\n━━━━━━━━━━━━━━━\n• Soma das medidas: *'+fmt(soma,0)+' cm*\n• Bagagem de mão (limite 115 cm / 55x35x25): '+(c<=55&&l<=35&&a<=25?'✅ cabe':'❌ passa do padrão')+'\n• Despachada (limite 158 cm): '+(soma<=158?'✅ dentro':'❌ excesso de '+fmt(soma-158,0)+' cm')+'\n\n💡 Confira a regra da sua companhia antes de ir.');
 } };
