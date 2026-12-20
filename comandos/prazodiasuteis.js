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

module.exports = { name: 'prazodiasuteis', aliases: [], description: 'Prazo em dias úteis a partir de uma data',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const inicio=dataBR(args[0]); const uteis=parseInt(args[1]);
if(!inicio||isNaN(uteis)||uteis<0){ await R('📅 *PRAZO EM DIAS ÚTEIS*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$prazodiasuteis 20/12/2026 10\n(10 dias úteis a partir de 20/12/2026)'); return; }
let d=new Date(inicio), restantes=uteis;
while(restantes>0){ d=new Date(d.getTime()+86400000); if(d.getDay()!==0&&d.getDay()!==6) restantes--; }
const nomes=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
await R('📅 *PRAZO DE '+uteis+' DIAS ÚTEIS*\n━━━━━━━━━━━━━━━\n• Começa: '+fmtData(inicio)+'\n• Vence: *'+fmtData(d)+'* ('+nomes[d.getDay()]+')\n\n💡 Não contei feriados — confira o calendário local.');
 } };
