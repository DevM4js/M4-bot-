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

module.exports = { name: 'consumoaparelho', aliases: [], description: 'Custo mensal de um aparelho elétrico ligado',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const watts=num(args[0]), horas=num(args[1]); let tarifa=num(args[2]);
if(isNaN(watts)||isNaN(horas)||watts<=0||horas<=0){ await R('🔌 *CONSUMO DE APARELHO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$consumoaparelho 1500 2 0,92\n(chuveiro 1500W? use a potência real, 2h/dia, tarifa R$0,92/kWh)'); return; }
if(isNaN(tarifa)) tarifa=0.92;
const kwhDia=watts/1000*horas;
await R('🔌 *APARELHO DE '+fmt(watts,0)+'W — '+fmt(horas,1)+'h/DIA*\n━━━━━━━━━━━━━━━\n• Consumo: '+fmt(kwhDia,2)+' kWh/dia\n• No mês: '+fmt(kwhDia*30,1)+' kWh\n• Custo mensal: *'+brl(kwhDia*30*tarifa)+'*\n• Por ano: '+brl(kwhDia*365*tarifa));
 } };
