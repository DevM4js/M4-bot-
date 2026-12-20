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

module.exports = { name: 'cartaocreditojuros', aliases: [], description: 'Juros do rotativo do cartão se pagar o mínimo',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const fatura=num(args[0]); let taxa=num(args[1]);
if(isNaN(fatura)||fatura<=0){ await R('💳 *ROTATIVO DO CARTÃO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$cartaocreditojuros 2000 15\n(fatura de R$2.000, juros de 15% ao mês)'); return; }
if(isNaN(taxa)) taxa=15;
const minimo=fatura*0.15; const resto=fatura-minimo;
const mes1=resto*(1+taxa/100);
await R('💳 *PAGANDO SÓ O MÍNIMO*\n━━━━━━━━━━━━━━━\n• Fatura: '+brl(fatura)+' | Mínimo (15%): '+brl(minimo)+'\n• Fica devendo: '+brl(resto)+'\n• Mês que vem vira: *'+brl(mes1)+'*\n• Em 6 meses sem pagar: *'+brl(resto*Math.pow(1+taxa/100,6))+'*\n\n⚠️ Rotativo é o juro mais caro do Brasil. Parcele a fatura ou quite.');
 } };
