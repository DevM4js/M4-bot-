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

module.exports = { name: 'rgbhex', aliases: [], description: 'Converte cor HEX, RGB e HSL',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const bruto=args.join(' ').trim();
const hexMatch=bruto.match(/^#?([0-9a-f]{6})$/i);
if(hexMatch){
 const n=parseInt(hexMatch[1],16), r=(n>>16)&255, g=(n>>8)&255, b=n&255;
 await R('🎨 *#'+hexMatch[1].toUpperCase()+'*\n━━━━━━━━━━━━━━━\n• RGB: *rgb('+r+', '+g+', '+b+')*\n• CSS: color: #'+hexMatch[1].toUpperCase()+';'); return; }
const v=args.map(num);
if(v.length<3||v.slice(0,3).some(isNaN)||v.slice(0,3).some(x=>x<0||x>255)){ await R('🎨 *COR HEX/RGB*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $rgbhex 255 87 51\n• $rgbhex #FF5733'); return; }
const [r,g,b]=v.map(Math.round);
const hex='#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
await R('🎨 *rgb('+r+', '+g+', '+b+')*\n━━━━━━━━━━━━━━━\n• HEX: *'+hex+'*\n• CSS: color: '+hex+';');
 } };
