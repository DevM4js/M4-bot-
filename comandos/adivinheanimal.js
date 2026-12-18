// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const banco=[{"e": "🦁👑", "r": "leão", "d": "Rei da selva, tem juba"}, {"e": "🐘👂💨", "r": "elefante", "d": "Maior animal terrestre, tromba longa"}, {"e": "🦒🌳", "r": "girafa", "d": "Pescoço mais longo do reino animal"}, {"e": "🐧❄️", "r": "pinguim", "d": "Ave que nada e vive no gelo"}, {"e": "🦉🌙", "r": "coruja", "d": "Enxerga bem à noite"}, {"e": "🐬🌊", "r": "golfinho", "d": "Mamífero marinho inteligente"}, {"e": "🦋🌸", "r": "borboleta", "d": "Começou como lagarta"}, {"e": "🐢🏝️", "r": "tartaruga", "d": "Casco duro e vida longa"}, {"e": "🦘🇦🇺", "r": "canguru", "d": "Pula e carrega filhote na bolsa"}, {"e": "🐙🦑", "r": "polvo", "d": "Oito braços e três corações"}, {"e": "🦓⚫⚪", "r": "zebra", "d": "Listras pretas e brancas"}, {"e": "🐺🌕", "r": "lobo", "d": "Uiva e vive em alcateia"}, {"e": "🦩💗", "r": "flamingo", "d": "Ave rosa de uma perna só"}, {"e": "🐊🌿", "r": "jacaré", "d": "Réptil dos rios brasileiros"}, {"e": "🦔🌵", "r": "ouriço", "d": "Cheio de espinhos"}];
const ativo={};const ultimo={};
module.exports={name:'adivinheanimal',aliases:[],description:'Adivinhe O Animal pelos emojis',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const chute=norm(args.join(' '));
  if(ativo[jid]&&chute){const a=ativo[jid];
   if(chute==='desistir'){delete ativo[jid];await responder(sock,jid,msg,'🏳️ Era *'+a.r+'*! Manda *$adivinheanimal* pra tentar outra.');return;}
   if(chute===norm(a.r)||norm(a.r).includes(chute)&&chute.length>=4){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* Era *'+a.r+'*!\n━━━━━━━━━━━━━━━\n💡 '+a.d+'\n\n👉 Manda *$adivinheanimal* pra outra!');}
   else await responder(sock,jid,msg,'❌ Não é *'+args.join(' ')+'*!\n💡 Dica: '+a.d+'\n✍️ Tenta de novo: *$adivinheanimal <resposta>* ou *$adivinheanimal desistir*');
   return;}
  let i;do{i=Math.floor(Math.random()*banco.length);}while(i===ultimo[jid]);ultimo[jid]=i;const q=banco[i];ativo[jid]=q;
  await responder(sock,jid,msg,'🦁 *ADIVINHE O ANIMAL*\n━━━━━━━━━━━━━━━\n\n'+q.e+'\n\n✍️ Responda: *$adivinheanimal <resposta>*');
 }};
