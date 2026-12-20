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

module.exports = { name: 'sonociclos', aliases: [], description: 'Melhor hora de dormir/acordar pelos ciclos de 90 min',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const base=horaMin(args[0]);
if(isNaN(base)){ await R('😴 *CICLOS DE SONO (90 MIN)*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $sonociclos 23:00 — vou dormir às 23h, acordo que horas?\n• $sonociclos 07:00 acordar — preciso acordar às 7h'); return; }
const modo=norm(args[1]||'');
if(modo.startsWith('acordar')||modo.startsWith('levantar')){
 const opcoes=[6,5,4].map(c=>fmtHora(base-c*90-15)+' ('+c+' ciclos, '+fmt(c*1.5,1)+'h)');
 await R('😴 *PRA ACORDAR ÀS '+fmtHora(base)+'*\n━━━━━━━━━━━━━━━\nDeite nestes horários:\n• '+opcoes.join('\n• ')+'\n\n💡 Já contei 15 min pra pegar no sono.'); return; }
const opcoes=[4,5,6].map(c=>fmtHora(base+15+c*90)+' ('+c+' ciclos, '+fmt(c*1.5,1)+'h)');
await R('😴 *DORMINDO ÀS '+fmtHora(base)+'*\n━━━━━━━━━━━━━━━\nAcorde nestes horários pra não quebrar o ciclo:\n• '+opcoes.join('\n• ')+'\n\n💡 5–6 ciclos (7,5–9h) é o ideal pra maioria.');
 } };
