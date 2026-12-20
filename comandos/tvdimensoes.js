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

module.exports = { name: 'tvdimensoes', aliases: [], description: 'Largura e altura da TV/monitor pelas polegadas (16:9)',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const v=num(args[0]); const prop=(args[1]||'16:9').split(':').map(num);
if(isNaN(v)||v<=0){ await R('📺 *DIMENSÕES DA TV*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $tvdimensoes 55 — TV de 55"\n• $tvdimensoes 24 16:9 — monitor'); return; }
const pw=isNaN(prop[0])?16:prop[0], ph=isNaN(prop[1])?9:prop[1];
const diagCm=v*2.54, k=diagCm/Math.hypot(pw,ph);
await R('📺 *Tela de '+fmt(v,0)+'" ('+pw+':'+ph+')*\n━━━━━━━━━━━━━━━\n• Largura: *'+fmt(pw*k,1)+' cm*\n• Altura: *'+fmt(ph*k,1)+' cm*\n• Diagonal: '+fmt(diagCm,1)+' cm\n• Área de tela: '+fmt(pw*k*ph*k/100,1)+' dm²\n\n💡 Meça o móvel/rack com folga pras bordas da TV.');
 } };
