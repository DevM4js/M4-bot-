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

module.exports = { name: 'vacina', aliases: [], description: 'Calendário de vacinação do SUS por idade (resumo)',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const meses=num(args[0]);
if(isNaN(meses)||meses<0){ await R('💉 *CALENDÁRIO DE VACINA (SUS)*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$vacina 6\n(idade do bebê em meses)'); return; }
const C=[[0,'Ao nascer: BCG + Hepatite B'],[2,'2 meses: Penta, VIP, Pneumocócica 10, Rotavírus'],[3,'3 meses: Meningocócica C'],[4,'4 meses: Penta, VIP, Pneumo 10, Rotavírus (2ª dose)'],[5,'5 meses: Meningocócica C (2ª dose)'],[6,'6 meses: Penta, VIP, Influenza (anual)'],[9,'9 meses: Febre amarela'],[12,'12 meses: Tríplice viral, Pneumo 10 reforço, Meningo C reforço'],[15,'15 meses: DTP, VOP, Hepatite A, Tetra viral'],[48,'4 anos: DTP, VOP, Febre amarela, Varicela']];
const devidas=C.filter(([m])=>meses>=m).slice(-2);
const proximas=C.filter(([m])=>meses<m).slice(0,1);
await R('💉 *VACINAS — '+fmt(meses,0)+' MESES*\n━━━━━━━━━━━━━━━\n'+devidas.map(([,t])=>'✅ '+t).join('\n')+(proximas.length?'\n⏭️ Próxima: '+proximas[0][1]:'')+'\n\n💡 Resumo do calendário do SUS — a caderneta e o posto mandam.');
 } };
