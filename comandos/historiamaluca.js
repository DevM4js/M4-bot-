// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const prompts=["O dragão acordou com fome e decidiu comer ___", "A vovó pegou a bicicleta e foi até ___", "O robô aprendeu a dançar quando ouviu ___", "Na lua, o astronauta encontrou ___", "O gato do vizinho escondeu ___ debaixo do sofá", "A princesa trocou a coroa por ___", "O pirata abriu o baú e achou ___", "Choveu tanto que a rua virou ___", "O cachorro aprendeu a falar e pediu ___", "A bruxa fez uma poção com ___"];const ativo={};const ultimo={};
module.exports={name:'historiamaluca',aliases:[],description:'Complete a frase maluca e veja a história',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const texto=args.join(' ').trim();
  if(ativo[jid]&&texto){const a=ativo[jid];delete ativo[jid];
   const finais=['E todo mundo caiu na gargalhada! 😂','E assim nasceu uma lenda no bairro! 🏆','Ninguém acreditou, mas foi verdade! 🤯','E o final foi mais maluco que o começo! 🌀'];
   const fim=finais[Math.floor(Math.random()*finais.length)];
   await responder(sock,jid,msg,'📖 *HISTÓRIA MALUCA*\n━━━━━━━━━━━━━━━\n\n'+a.replace('___','*'+texto+'*')+'\n\n'+fim+'\n\n👉 Manda *$historiamaluca* pra outra frase!');return;}
  let i;do{i=Math.floor(Math.random()*prompts.length);}while(i===ultimo[jid]);ultimo[jid]=i;ativo[jid]=prompts[i];
  await responder(sock,jid,msg,'🤪 *HISTÓRIA MALUCA*\n━━━━━━━━━━━━━━━\n\nComplete a frase do jeito mais maluco:\n\n📝 "'+prompts[i]+'"\n\n✍️ *$historiamaluca <seu final>*');
 }};
