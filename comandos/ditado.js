// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"p": "borboleta", "d": "inseto colorido"}, {"p": "computador", "d": "máquina que você usa"}, {"p": "biblioteca", "d": "lugar cheio de livros"}, {"p": "chocolate", "d": "doce de cacau"}, {"p": "elefante", "d": "animal de tromba"}, {"p": "girassol", "d": "flor que segue o sol"}, {"p": "helicóptero", "d": "voa com hélices"}, {"p": "jacaré", "d": "réptil do rio"}, {"p": "laranja", "d": "fruta cítrica"}, {"p": "montanha", "d": "bem alta, de pedra"}, {"p": "navio", "d": "anda no mar"}, {"p": "oceano", "d": "mar gigante"}, {"p": "pipoca", "d": "milho estourado"}, {"p": "queijo", "d": "feito de leite"}, {"p": "relógio", "d": "marca as horas"}, {"p": "sapato", "d": "vai no pé"}, {"p": "tubarão", "d": "peixe temido"}, {"p": "violão", "d": "instrumento de cordas"}, {"p": "xícara", "d": "pra tomar café"}, {"p": "zebra", "d": "animal listrado"}];
const ativo={};const ultimo={};
const mostra=p=>p.split('').map((c,i)=>i%2===0?c:'_').join(' ');
module.exports={name:'ditado',aliases:[],description:'Complete a palavra com letras faltando',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.p+'*! Manda *$ditado* pra outra.');return;}
   if(chute===norm(a.p)){delete ativo[jid];await responder(sock,jid,msg,'🎉 *ACERTOU!* Era *'+a.p+'*!\n━━━━━━━━━━━━━━━\n👉 Manda *$ditado* pra próxima!');}
   else await responder(sock,jid,msg,'❌ Não é essa! 💡 Dica: '+a.d+' ('+a.p.length+' letras)\n✍️ *$ditado <palavra>*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'✏️ *DITADO — COMPLETE A PALAVRA*\n━━━━━━━━━━━━━━━\n\n🔤 *'+mostra(q.p)+'*\n💡 Dica: '+q.d+'\n\n✍️ Responda: *$ditado <palavra completa>*');
 }};
