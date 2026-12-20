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

module.exports = { name: 'chmod', aliases: [], description: 'Permissões Linux: número octal vira rwx e vice-versa',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const bruto=(args[0]||'').trim().toLowerCase();
if(!bruto){ await R('🐧 *CHMOD*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $chmod 755\n• $chmod rwxr-xr-x'); return; }
const nome=['dono','grupo','outros'];
if(/^[0-7]{3}$/.test(bruto)){
 const linhas=[...bruto].map((d,i)=>{ const v=+d;
  return '• '+nome[i]+': '+((v&4)?'r':'-')+((v&2)?'w':'-')+((v&1)?'x':'-')+' ('+v+')'; });
 await R('🐧 *chmod '+bruto+'*\n━━━━━━━━━━━━━━━\n'+linhas.join('\n')+'\n• Representação: '+[...bruto].map(d=>{const v=+d;return ((v&4)?'r':'-')+((v&2)?'w':'-')+((v&1)?'x':'-');}).join('')); return; }
if(/^[rwx-]{9}$/.test(bruto)){
 const vals=[0,1,2].map(i=>{ const t=bruto.slice(i*3,i*3+3);
  return (t[0]==='r'?4:0)+(t[1]==='w'?2:0)+(t[2]==='x'?1:0); });
 await R('🐧 *'+bruto+'* = *chmod '+vals.join('')+'*'); return; }
await R('🐧 Use 3 dígitos (0–7) ou 9 letras rwx. Ex.: $chmod 755');
 } };
