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

module.exports = { name: 'validadealimento', aliases: [], description: 'Quanto tempo o alimento dura na geladeira depois de aberto',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const item=norm(args.join(' '));
const T=[['frango','1–2 dias cru; 3–4 dias cozido'],['carne','3–5 dias crua (moída 1–2); 3–4 cozida'],['peixe','1–2 dias cru; 3–4 cozido'],['leite','5–7 dias após abrir'],['ovo','3–5 semanas na casca; 1 semana cozido'],['arroz','3–4 dias cozido'],['feijao','3–4 dias cozido'],['queijo','2–4 semanas (fatiado 1 semana)'],['presunto','3–5 dias após abrir'],['maionese','2 meses após abrir (geladeira)'],['sopa','3–4 dias'],['pizza','3–4 dias']];
const achado=T.find(([k])=>item.includes(k));
if(!achado){ await R('🧊 *VALIDADE NA GELADEIRA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$validadealimento frango\n\nTenho: frango, carne, peixe, leite, ovo, arroz, feijao, queijo, presunto, maionese, sopa, pizza'); return; }
await R('🧊 *'+achado[0].toUpperCase()+' NA GELADEIRA*\n━━━━━━━━━━━━━━━\n• Dura: *'+achado[1]+'*\n\n💡 Na dúvida, cheiro e aparência mandam: azedo, gosmento ou com mofo = lixo, sem provar.');
 } };
