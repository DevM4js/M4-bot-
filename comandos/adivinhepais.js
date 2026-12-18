// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"e": "🗼🥐", "r": "frança", "d": "Torre Eiffel e croissant"}, {"e": "🍕🍝", "r": "itália", "d": "Pizza, massa e Coliseu"}, {"e": "🗽🍔", "r": "estados unidos", "d": "Estátua da Liberdade"}, {"e": "🏯🍣", "r": "japão", "d": "Templos e sushi"}, {"e": "⚽🏖️🌴", "r": "brasil", "d": "Futebol, praia e Amazônia"}, {"e": "🦘🏄", "r": "austrália", "d": "Canguru e surfe"}, {"e": "🐂💃", "r": "espanha", "d": "Touradas e flamenco"}, {"e": "🏺🐪", "r": "egito", "d": "Pirâmides e camelos"}, {"e": "🍁🏒", "r": "canadá", "d": "Folha de bordo e hóquei"}, {"e": "🌮🌵", "r": "méxico", "d": "Tacos e cactos"}, {"e": "🍺🏰", "r": "alemanha", "d": "Cerveja e castelos"}, {"e": "💂☂️", "r": "inglaterra", "d": "Guardas e chuva em Londres"}, {"e": "🐼🥢", "r": "china", "d": "Panda e palitinhos"}, {"e": "🪆❄️", "r": "rússia", "d": "Matrioskas e neve"}, {"e": "🦙⛰️", "r": "peru", "d": "Lhamas e Machu Picchu"}];
const ativo={};const ultimo={};
module.exports={name:'adivinhepais',aliases:[],description:'Adivinhe O País pelos emojis',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.r+'*! Manda *$adivinhepais* pra tentar outra.');return;}
   if(chute===norm(a.r)||norm(a.r).includes(chute)&&chute.length>=4){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* Era *'+a.r+'*!\n━━━━━━━━━━━━━━━\n💡 '+a.d+'\n\n👉 Manda *$adivinhepais* pra outra!');}
   else await responder(sock,jid,msg,'❌ Não é *'+args.join(' ')+'*!\n💡 Dica: '+a.d+'\n✍️ Tenta de novo: *$adivinhepais <resposta>* ou *$adivinhepais desistir*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'🌍 *ADIVINHE O PAÍS*\n━━━━━━━━━━━━━━━\n\n'+q.e+'\n\n✍️ Responda: *$adivinhepais <resposta>*');
 }};
