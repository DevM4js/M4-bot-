// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

module.exports={name:'seno',aliases:[],description:'Seno, cosseno e tangente de um ângulo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const graus=num(args[0]);
  if(isNaN(graus)){ await responder(sock,jid,msg,'📐 *TRIGONOMETRIA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$seno 30\n(mostra seno, cosseno, tangente e radianos)'); return; }
  const rad=graus*Math.PI/180; const s=Math.sin(rad),c=Math.cos(rad);
  const tan=Math.abs(c)<1e-10?'indefinida ∞':fmt(Math.tan(rad),6);
  const notavel={0:'0',30:'1/2',45:'√2/2',60:'√3/2',90:'1',180:'0',270:'-1',360:'0'}[((graus%360)+360)%360];
  await responder(sock,jid,msg,'📐 *ÂNGULO DE '+fmt(graus,1)+'°*\n━━━━━━━━━━━━━━━\n🔺 seno = *'+fmt(s,6)+'*\n🔻 cosseno = *'+fmt(c,6)+'*\n📈 tangente = *'+tan+'*\n🌀 Radianos: '+fmt(rad,6)+' rad'+(notavel?'\n⭐ Ângulo notável! seno exato = '+notavel:'')+'\n\n✔️ Prova: sen²+cos² = '+fmt(s*s+c*c,6)); } };
