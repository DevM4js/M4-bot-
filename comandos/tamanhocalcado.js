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

module.exports = { name: 'tamanhocalcado', aliases: [], description: 'Converte numeração de calçado BR, US e EU',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const v=num(args[0]);
if(isNaN(v)||v<15||v>50){ await R('👟 *TAMANHO DE CALÇADO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$tamanhocalcado 40\n(numeração brasileira)'); return; }
const cm=(v+34)*2/3; // aprox: BR40 ~ 26,7cm de forma
await R('👟 *BR '+fmt(v,0)+'*\n━━━━━━━━━━━━━━━\n• US masculino: ≈ *'+fmt(v-33,1)+'*\n• US feminino: ≈ *'+fmt(v-31.5,1)+'*\n• EU (Europa): ≈ *'+fmt(v+2,0)+'*\n• Pé de ≈ '+fmt(cm-1.5,1)+' cm (forma ≈ '+fmt(cm,1)+' cm)\n\n💡 Varia por marca: tênis de corrida costuma pedir 1 número a mais.');
 } };
