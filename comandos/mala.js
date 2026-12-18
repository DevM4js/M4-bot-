// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"mala",aliases:["fazermala"],description:"O que levar na mala por dias e clima",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const dias=num(args[0]); const clima=(args[1]||'ameno').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 if(isNaN(dias)||dias<=0){ await responder(sock,jid,msg,`🧳 *MONTADOR DE MALA*\n━━━━━━━━━━━━━━━\n📌 Exemplos:\n$mala 5 quente\n$mala 7 frio\n$mala 3 ameno\n\nCalculo as peças pelos dias e pelo clima.`); return; }
 const d=Math.min(Math.round(dias),30);
 const tops=Math.min(d+1,8), bottoms=Math.max(2,Math.ceil(d/2.5));
 let extra='';
 if(clima==='quente') extra=`☀️ *Clima quente:*\n☐ ${Math.max(2,Math.ceil(d/2))} roupas de banho/bermudas leves\n☐ Protetor solar, óculos e boné\n☐ Tecidos leves (algodão/linho)\n☐ Chinelo + sandália`;
 else if(clima==='frio') extra=`❄️ *Clima frio:*\n☐ Casaco pesado (vai vestido no corpo, economiza espaço)\n☐ ${Math.ceil(d/2)} blusas de manga longa / segunda pele\n☐ Gorro, cachecol e luvas\n☐ Bota impermeável\n☐ Hidratante labial e corporal`;
 else extra=`🌤️ *Clima ameno:*\n☐ 1 casaco médio (camadas resolvem tudo)\n☐ Guarda-chuva compacto\n☐ Mistura de manga curta e longa`;
 await responder(sock,jid,msg,`🧳 *MALA PRA ${d} ${d===1?'DIA':'DIAS'}* (${clima})\n━━━━━━━━━━━━━━━\n👕 ${tops} camisetas/blusas\n👖 ${bottoms} calças/bermudas/saias (revezam)\n🩲 ${d+1} roupas íntimas\n🧦 ${d+1} pares de meia\n🛌 1 pijama\n👟 2 calçados (1 vai no pé)\n🧴 Kit higiene em frascos pequenos\n💊 Remédios + receita, se usa\n🔌 Carregadores e power bank\n\n${extra}\n\n💡 Enrola as roupas em vez de dobrar: cabe 30% a mais e amassa menos. Roupa suja volta num saco separado!`);
 } };
