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

module.exports = { name: 'xicara', aliases: [], description: 'Medidas de cozinha: xícara, colher, ml e gramas',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const item=norm(args[0]||''); const qtd=num(args[1])||1;
const T={farinha:[120,'g'],acucar:[180,'g'],arroz:[185,'g'],leite:[240,'ml'],agua:[240,'ml'],oleo:[220,'ml'],manteiga:[200,'g'],cacau:[100,'g'],aveia:[90,'g'],feijao:[170,'g']};
if(!T[item]){ await R('🥄 *MEDIDAS DE COZINHA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$xicara farinha 2\n(2 xícaras de farinha em gramas)\n\nTenho: farinha, acucar, arroz, leite, agua, oleo, manteiga, cacau, aveia, feijao'); return; }
const [porXicara,un]=T[item];
await R('🥄 *'+fmt(qtd,1)+' XÍCARA(S) DE '+item.toUpperCase()+'*\n━━━━━━━━━━━━━━━\n• ≈ *'+fmt(porXicara*qtd,0)+' '+un+'*\n• Colheres de sopa: '+fmt(qtd*16,0)+' (1 xícara = 16 colheres = 240 ml)\n• Colher de chá: 5 ml | Colher de sopa: 15 ml');
 } };
