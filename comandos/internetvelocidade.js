// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"internetvelocidade",aliases:["velocidadeinternet"],description:"Quanta internet você precisa por uso",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const pessoas=num(args[0]);
 if(isNaN(pessoas)||pessoas<=0){ await responder(sock,jid,msg,`📶 *QUANTA INTERNET EU PRECISO?*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$internetvelocidade 4   (4 pessoas usando ao mesmo tempo)\n\nCalculo a velocidade ideal pra casa.`); return; }
 const leve=pessoas*10, media=pessoas*25, pesada=pessoas*50;
 await responder(sock,jid,msg,`📶 *INTERNET PRA ${fmt(pessoas,0)} PESSOAS*\n━━━━━━━━━━━━━━━\n📱 Uso leve (redes sociais, WhatsApp, YouTube HD): *${fmt(leve,0)} Mbps*\n🎬 Uso médio (+ streaming Full HD, videochamada, home office): *${fmt(media,0)} Mbps*\n🎮 Uso pesado (+ 4K, jogos online, download grande): *${fmt(pesada,0)} Mbps*\n\n📊 *Por atividade (por aparelho):*\n• WhatsApp/redes: 2–5 Mbps\n• YouTube/Netflix HD: 5 Mbps • Full HD: 10 • 4K: 25\n• Videochamada HD: 3–5 Mbps (upload conta!)\n• Jogo online: 10–25 Mbps + ping baixo importa mais\n\n💡 Fibra > cabo > rádio. Roteador no meio da casa, longe do chão: $wifi`);
 } };
