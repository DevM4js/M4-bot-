// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"e": "🐱🚀🌕", "r": "gato na lua"}, {"e": "🐶🏖️☀️", "r": "cachorro na praia"}, {"e": "🚗💨🏁", "r": "corrida de carro"}, {"e": "🍕👨‍🍳🔥", "r": "pizzaiolo"}, {"e": "🐟🌊🏊", "r": "peixe nadando"}, {"e": "👑🏰🐉", "r": "princesa e dragão"}, {"e": "⚽🏆🎉", "r": "campeão de futebol"}, {"e": "🌧️☂️🚶", "r": "passeio na chuva"}, {"e": "🎂🕯️🎁", "r": "festa de aniversário"}, {"e": "🚀👨‍🚀⭐", "r": "astronauta no espaço"}, {"e": "🐝🍯🌻", "r": "abelha fazendo mel"}, {"e": "🏴‍☠️🚢💰", "r": "pirata do tesouro"}, {"e": "🎸🎤🎶", "r": "show de rock"}, {"e": "🦁🌅🌿", "r": "leão na savana"}, {"e": "⛄❄️🧣", "r": "boneco de neve"}];const ativo={};const ultimo={};
module.exports={name:'desenhoemoji',aliases:[],description:'Adivinhe a cena desenhada com emojis',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];const palavras=norm(a.r).split(' ').filter(p=>p.length>2);
   const acertos=palavras.filter(p=>chute.includes(p)).length;
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.r+'*! Manda *$desenhoemoji* pra outra cena.');return;}
   if(acertos>=Math.ceil(palavras.length/2)){delete ativo[jid];await responder(sock,jid,msg,'🎉 *ACERTOU!* A cena era: *'+a.r+'*\n━━━━━━━━━━━━━━━\n👉 Manda *$desenhoemoji* pra outra!');}
   else await responder(sock,jid,msg,'🤔 Quase! Olha os emojis de novo: '+a.e+'\n✍️ *$desenhoemoji <o que é a cena>*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'🎨 *DESENHO EM EMOJI*\n━━━━━━━━━━━━━━━\n\n'+q.e+'\n\n✍️ Que cena é essa? *$desenhoemoji <resposta>*');
 }};
