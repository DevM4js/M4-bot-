// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"e": "🗼❤️", "r": "paris", "d": "Cidade Luz, Torre Eiffel"}, {"e": "🗽🌆", "r": "nova york", "d": "Big Apple"}, {"e": "🏖️✝️", "r": "rio de janeiro", "d": "Cristo Redentor e Copacabana"}, {"e": "🌉🚋", "r": "lisboa", "d": "Bondinhos e pastéis de nata"}, {"e": "🍕🏛️", "r": "roma", "d": "Coliseu e pizza"}, {"e": "🚲🌷", "r": "amsterdã", "d": "Bicicletas e canais"}, {"e": "🏯🌸", "r": "tóquio", "d": "Capital do Japão, cerejeiras"}, {"e": "🎭⚽", "r": "são paulo", "d": "Maior cidade do Brasil"}, {"e": "🌉🌁", "r": "são francisco", "d": "Ponte Golden Gate"}, {"e": "🏰🍺", "r": "munique", "d": "Oktoberfest"}, {"e": "🕌🌙", "r": "istambul", "d": "Entre Europa e Ásia"}, {"e": "🏖️🎶", "r": "salvador", "d": "Pelourinho e axé"}, {"e": "🌴🎡", "r": "fortaleza", "d": "Praia do Futuro"}, {"e": "🏔️🍷", "r": "santiago", "d": "Capital do Chile, Andes"}, {"e": "🎰🌃", "r": "las vegas", "d": "Cassinos no deserto"}];
const ativo={};const ultimo={};
module.exports={name:'adivinhecidade',aliases:[],description:'Adivinhe A Cidade pelos emojis',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.r+'*! Manda *$adivinhecidade* pra tentar outra.');return;}
   if(chute===norm(a.r)||norm(a.r).includes(chute)&&chute.length>=4){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* Era *'+a.r+'*!\n━━━━━━━━━━━━━━━\n💡 '+a.d+'\n\n👉 Manda *$adivinhecidade* pra outra!');}
   else await responder(sock,jid,msg,'❌ Não é *'+args.join(' ')+'*!\n💡 Dica: '+a.d+'\n✍️ Tenta de novo: *$adivinhecidade <resposta>* ou *$adivinhecidade desistir*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'🏙️ *ADIVINHE A CIDADE*\n━━━━━━━━━━━━━━━\n\n'+q.e+'\n\n✍️ Responda: *$adivinhecidade <resposta>*');
 }};
