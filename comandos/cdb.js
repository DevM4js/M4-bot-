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

module.exports = { name: 'cdb', aliases: [], description: 'Rendimento de CDB com IR regressivo, vs poupança',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const valor=num(args[0]); let pctCdi=num(args[1]); const meses=Math.max(1,parseInt(args[2])||12);
if(isNaN(valor)||valor<=0){ await R('📈 *CDB x POUPANÇA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$cdb 10000 110 12\n(R$10 mil a 110% do CDI por 12 meses)'); return; }
if(isNaN(pctCdi)) pctCdi=100;
const cdiAno=0.1465, selicAno=0.15; // referencia aprox, avisar
const taxaCdb=Math.pow(1+cdiAno*pctCdi/100,meses/12)-1;
const brutoCdb=valor*taxaCdb;
const dias=meses*30;
const aliqIR=dias<=180?0.225:dias<=360?0.20:dias<=720?0.175:0.15;
const liqCdb=valor+brutoCdb*(1-aliqIR);
const taxaPoup=selicAno>0.085?0.005:selicAno*0.7/12;
const liqPoup=valor*Math.pow(1+taxaPoup,meses);
await R('📈 *CDB '+fmt(pctCdi,0)+'% DO CDI — '+meses+' MESES*\n━━━━━━━━━━━━━━━\n• Investido: '+brl(valor)+'\n• CDB líquido (IR '+fmt(aliqIR*100,1)+'%): *'+brl(liqCdb)+'*\n• Poupança no mesmo prazo: *'+brl(liqPoup)+'*\n• Diferença: *'+brl(liqCdb-liqPoup)+'*\n\n💡 CDI/Selic de referência ('+fmt(cdiAno*100)+'%/'+fmt(selicAno*100)+'% a.a.) — confira a taxa do dia. CDB tem FGC até R$250 mil.');
 } };
