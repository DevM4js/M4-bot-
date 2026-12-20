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

module.exports = { name: 'emprestimobanco', aliases: [], description: 'Simula empréstimo bancário: parcela e custo total',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const valor=num(args[0]), meses=parseInt(args[1]); let taxa=num(args[2]);
if(isNaN(valor)||isNaN(meses)||valor<=0||meses<1){ await R('🏦 *EMPRÉSTIMO BANCÁRIO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$emprestimobanco 10000 24 2,5\n(R$10 mil em 24x a 2,5% ao mês)'); return; }
if(isNaN(taxa)) taxa=2.5; const i=taxa/100;
const parcela=i>0?valor*i/(1-Math.pow(1+i,-meses)):valor/meses;
await R('🏦 *EMPRÉSTIMO DE '+brl(valor)+'*\n━━━━━━━━━━━━━━━\n• '+meses+'x de *'+brl(parcela)+'*\n• Taxa: '+fmt(taxa)+'% ao mês ('+fmt((Math.pow(1+i,12)-1)*100,1)+'% ao ano)\n• Total pago: *'+brl(parcela*meses)+'*\n• Só de juros: *'+brl(parcela*meses-valor)+'*\n\n⚠️ Compare o CET entre bancos antes de assinar.');
 } };
