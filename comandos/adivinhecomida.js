// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"e": "🍕🧀", "r": "pizza", "d": "Massa redonda com queijo"}, {"e": "🍔🍟", "r": "hambúrguer", "d": "Sanduíche com batata frita"}, {"e": "🍣🐟", "r": "sushi", "d": "Peixe cru com arroz"}, {"e": "🌮🌶️", "r": "taco", "d": "Comida mexicana dobrada"}, {"e": "🍝🍅", "r": "macarrão", "d": "Massa com molho de tomate"}, {"e": "🥘🦐", "r": "paella", "d": "Arroz espanhol com frutos do mar"}, {"e": "🍦🍓", "r": "sorvete", "d": "Gelado e doce"}, {"e": "🥞🍯", "r": "panqueca", "d": "Massa frita com mel"}, {"e": "🍗🔥", "r": "churrasco", "d": "Carne na brasa, domingo brasileiro"}, {"e": "🥗🥑", "r": "salada", "d": "Folhas verdes e legumes"}, {"e": "🍰🎂", "r": "bolo", "d": "Aniversário tem!"}, {"e": "🌭🥖", "r": "cachorro-quente", "d": "Salsicha no pão"}, {"e": "🍜🥢", "r": "lámen", "d": "Sopa japonesa de macarrão"}, {"e": "🧀🍞", "r": "pão de queijo", "d": "Mineirinho, com polvilho"}, {"e": "🍮🥄", "r": "pudim", "d": "Doce com calda de caramelo"}];
const ativo={};const ultimo={};
module.exports={name:'adivinhecomida',aliases:[],description:'Adivinhe A Comida pelos emojis',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.r+'*! Manda *$adivinhecomida* pra tentar outra.');return;}
   if(chute===norm(a.r)||norm(a.r).includes(chute)&&chute.length>=4){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* Era *'+a.r+'*!\n━━━━━━━━━━━━━━━\n💡 '+a.d+'\n\n👉 Manda *$adivinhecomida* pra outra!');}
   else await responder(sock,jid,msg,'❌ Não é *'+args.join(' ')+'*!\n💡 Dica: '+a.d+'\n✍️ Tenta de novo: *$adivinhecomida <resposta>* ou *$adivinhecomida desistir*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'🍽️ *ADIVINHE A COMIDA*\n━━━━━━━━━━━━━━━\n\n'+q.e+'\n\n✍️ Responda: *$adivinhecomida <resposta>*');
 }};
