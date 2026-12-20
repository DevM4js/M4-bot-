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

module.exports = { name: 'papelparedecalc', aliases: [], description: 'Rolos de papel de parede pra uma parede',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const larg=num(args[0]), alt=num(args[1])||2.7;
if(isNaN(larg)||larg<=0){ await R('🌸 *PAPEL DE PAREDE*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$papelparedecalc 4 2,7\n(parede de 4 m x 2,7 m)'); return; }
const area=larg*alt; const rolo=5; // rolo padrao 0,53x10m rende ~5m2
await R('🌸 *PAPEL DE PAREDE*\n━━━━━━━━━━━━━━━\n• Parede: '+fmt(larg,1)+' x '+fmt(alt,1)+' m = '+fmt(area,1)+' m²\n• Rolos padrão (0,53 x 10 m): *'+Math.ceil(area/rolo*1.1)+' rolos* (com 10% de sobra)\n\n💡 Estampa com repetição de desenho pede mais sobra.');
 } };
