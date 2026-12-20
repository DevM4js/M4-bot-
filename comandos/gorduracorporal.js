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

module.exports = { name: 'gorduracorporal', aliases: [], description: 'Percentual de gordura corporal pelo método da Marinha',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const sexo=norm(args[0]||''); const altura=num(args[1]), cintura=num(args[2]), pescoco=num(args[3]), quadril=num(args[4]);
if(!/^[mf]/.test(sexo)||[altura,cintura,pescoco].some(isNaN)||(sexo.startsWith('f')&&isNaN(quadril))){
 await R('📏 *GORDURA CORPORAL (MARINHA)*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $gorduracorporal m 175 85 38\n(homem, altura/cintura/pescoço em cm)\n• $gorduracorporal f 165 75 32 95\n(mulher: + quadril)'); return; }
let bf;
if(sexo.startsWith('m')) bf=495/(1.0324-0.19077*Math.log10(cintura-pescoco)+0.15456*Math.log10(altura))-450;
else bf=495/(1.29579-0.35004*Math.log10(cintura+quadril-pescoco)+0.22100*Math.log10(altura))-450;
const faixa=bf<14?'atlético 🏃':bf<20?'em forma 💪':bf<25?'aceitável 🙂':'acima do ideal ⚠️';
await R('📏 *GORDURA CORPORAL*\n━━━━━━━━━━━━━━━\n• Estimativa: *'+fmt(bf,1)+'%*\n• Leitura: '+faixa+'\n\n💡 Método da fita métrica (Marinha dos EUA): estimativa, não exame.');
 } };
