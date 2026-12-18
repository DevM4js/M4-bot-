// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"churrasco",aliases:["churras"],description:"Calcula carne, bebida e carvão por pessoa",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const pessoas=num(args[0]); const horas=num(args[1])||4;
 if(isNaN(pessoas)||pessoas<=0){ await responder(sock,jid,msg,`🔥 *CALCULADORA DE CHURRASCO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$churrasco 10\n$churrasco 10 6  (10 pessoas, 6 horas de festa)\n\nCalculo carne, acompanhamentos, bebida e carvão pra ninguém ficar com fome!`); return; }
 const fator=horas>5?1.25:horas<3?0.85:1;
 const carne=pessoas*0.45*fator;
 const kg=n=>fmt(n,1)+' kg';
 await responder(sock,jid,msg,`🔥 *CHURRASCO PRA ${fmt(pessoas,0)} PESSOAS* (${fmt(horas,0)}h)\n━━━━━━━━━━━━━━━\n🥩 *Carnes — total ${kg(carne)}* (450g/pessoa)\n• Bovina (picanha/alcatra/contra): ${kg(carne*0.5)}\n• Frango (coxa, asa, coração): ${kg(carne*0.3)}\n• Linguiça: ${kg(carne*0.2)}\n\n🧀 *Acompanhamentos*\n• Pão de alho: ${Math.ceil(pessoas*1.5)} unidades\n• Queijo coalho: ${Math.ceil(pessoas)} espetos\n• Farofa: ${fmt(pessoas*50,0)} g\n• Vinagrete: ${fmt(pessoas*80,0)} g\n• Arroz branco: ${fmt(pessoas*70,0)} g (cru)\n• Salada de maionese: ${fmt(pessoas*120,0)} g\n\n🥤 *Bebidas*\n• Refrigerante/suco: ${fmt(pessoas*0.6*fator,1)} litros\n• Água: ${fmt(pessoas*0.5,1)} litros\n• Cerveja (quem bebe): ~${Math.ceil(pessoas*4*fator)} latas de 350ml\n\n🪵 *Estrutura*\n• Carvão: ${kg(Math.max(3,carne*0.7))}\n• Gelo: ${kg(pessoas*0.8)}\n• Sal grosso: 1 pacote\n\n💡 Tira a carne da geladeira 30 min antes e só salga na hora de ir pra grelha. Bom churrasco! 🍖`);
 } };
