// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'probabilidade',aliases:[],description:'Calcula probabilidade em % e chances',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const fav=num(args[0]), tot=num(args[1]);
  if(isNaN(fav)||isNaN(tot)||tot<=0||fav<0||fav>tot){ await responder(sock,jid,msg,'🎯 *PROBABILIDADE*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$probabilidade 1 6\n(chance de tirar 6 num dado)'); return; }
  const p=fav/tot*100;
  const mdc=(a,b)=>b?mdc(b,a%b):a; const g=Number.isInteger(fav)&&Number.isInteger(tot)?mdc(fav,tot):1;
  await responder(sock,jid,msg,'🎯 *PROBABILIDADE*\n━━━━━━━━━━━━━━━\n✅ Chance de acontecer: *'+fmt(p,2)+'%*\n❌ Chance de NÃO acontecer: '+fmt(100-p,2)+'%\n🔢 Fração: '+(fav/g)+'/'+(tot/g)+'\n🎲 É como 1 em cada '+(fav?fmt(tot/fav,1):'∞')+' tentativas'); } };
