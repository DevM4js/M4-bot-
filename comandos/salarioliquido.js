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

module.exports = { name: 'salarioliquido', aliases: [], description: 'Salário líquido com INSS e IRRF detalhados',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const bruto=num(args[0]); const dep=Math.max(0,parseInt(args[1])||0);
if(isNaN(bruto)||bruto<=0){ await R('💵 *SALÁRIO LÍQUIDO*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n• $salarioliquido 3000\n• $salarioliquido 5000 2 — com 2 dependentes\n\nCalculo INSS + IRRF (tabela 2026).'); return; }
const faixas=[[1621,0.075],[2902.84,0.09],[4354.27,0.12],[8475.55,0.14]];
let inss=0,ant=0; for(const [teto,aliq] of faixas){ if(bruto>ant) inss+=(Math.min(bruto,teto)-ant)*aliq; ant=teto; }
const baseLegal=bruto-inss-dep*189.59;
const baseSimpl=bruto-607.20;
const irrfDe=base=>{ const tab=[[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
 for(const [teto,aliq,ded] of tab) if(base<=teto) return Math.max(0,base*aliq-ded); return 0; };
let irrf=Math.min(irrfDe(baseLegal),irrfDe(baseSimpl));
const reducao=bruto<=5000?312.89:(bruto<=7350?Math.max(0,978.62-0.133145*bruto):0); irrf=Math.max(0,irrf-reducao);
const fgts=bruto*0.08;
await R('💵 *SALÁRIO LÍQUIDO*\n━━━━━━━━━━━━━━━\n• Bruto: '+brl(bruto)+'\n• INSS: −'+brl(inss)+' ('+fmt(inss/bruto*100,1)+'%)\n• IRRF: −'+brl(irrf)+(dep?' ('+dep+' dependente(s))':'')+'\n━━━━━━━━━━━━━━━\n💰 Cai na conta: *'+brl(bruto-inss-irrf)+'*\n🏦 FGTS (empresa deposita): '+brl(fgts)+'/mês\n\n💡 Tabela 2026 (com redução Lei 15.270/2025), sem outros descontos (VT, plano etc.). Confira o holerite.');
 } };
