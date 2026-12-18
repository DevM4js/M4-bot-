// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"festa",aliases:["festacalculo"],description:"Calcula salgados, doces e bebidas por convidado",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const pessoas=num(args[0]);
 if(isNaN(pessoas)||pessoas<=0){ await responder(sock,jid,msg,`🎉 *CALCULADORA DE FESTA*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$festa 30\n\nCalculo salgados, doces, bolo e bebidas pra 30 convidados (festa de ~4h, sem jantar).`); return; }
 const ceil=Math.ceil;
 await responder(sock,jid,msg,`🎉 *FESTA PRA ${fmt(pessoas,0)} CONVIDADOS*\n━━━━━━━━━━━━━━━\n🥟 *Salgados:* ${ceil(pessoas*12)} unidades (12/pessoa)\n🍬 *Docinhos:* ${ceil(pessoas*6)} unidades (6/pessoa)\n🎂 *Bolo:* ${fmt(pessoas*0.1,1)} kg (100g/pessoa)\n🥤 *Refrigerante:* ${fmt(pessoas*0.6,1)} litros\n🧃 *Suco:* ${fmt(pessoas*0.3,1)} litros\n💧 *Água:* ${fmt(pessoas*0.4,1)} litros\n🍺 *Cerveja:* ~${ceil(pessoas*3)} latas (se for festa de adulto)\n🧊 *Gelo:* ${fmt(pessoas*0.7,1)} kg\n🍽️ *Descartáveis:* ${ceil(pessoas*1.3)} copos/pratos/garfos\n🎈 *Balões:* ${ceil(pessoas*1.5)} unidades pra decorar\n\n💡 Se tiver jantar/almoço servido, corta os salgados pela metade (6/pessoa). Compra 10% a mais de bebida: é o que acaba primeiro!`);
 } };
