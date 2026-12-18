// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"gasdecozinha",aliases:["botijao"],description:"Quanto dura o botijão de gás por pessoas",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const pessoas=num(args[0])||2;
 if(isNaN(pessoas)||pessoas<=0){ await responder(sock,jid,msg,`🔥 *DURAÇÃO DO BOTIJÃO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$gasdecozinha 4   (casa com 4 pessoas)\n\nEstimo quantos dias dura o botijão de 13 kg.`); return; }
 const dias=Math.round(75/Math.pow(pessoas,0.7));
 await responder(sock,jid,msg,`🔥 *BOTIJÃO DE 13 KG — ${fmt(pessoas,0)} PESSOAS*\n━━━━━━━━━━━━━━━\n🗓️ Duração estimada: *${dias} dias* (~${fmt(dias/30,1)} meses)\n📦 Botijões por ano: ~${fmt(365/dias,1)}\n\n📊 *Referência (cozinhando todo dia):*\n• 1–2 pessoas: 60–90 dias\n• 3–4 pessoas: 40–60 dias\n• 5+ pessoas: 25–40 dias\n\n💡 *Pra durar mais:* panela de pressão, tampa nas panelas, chama azul (amarela = sujeira/desregulagem) e desligar o forno um pouco antes — o calor residual termina o serviço.\n⚠️ Cheiro de gás? Não acende nada, ventila o local e liga *193*.`);
 } };
