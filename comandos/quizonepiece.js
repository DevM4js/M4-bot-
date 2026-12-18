// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual é o sonho de Monkey D. Luffy?",["Ser o mais rico","Ser o Rei dos Piratas","Ser almirante","Encontrar o All Blue"],1,"Luffy quer encontrar o One Piece e virar Rei dos Piratas."],["Qual fruta Luffy comeu?",["Mera Mera","Gomu Gomu (Hito Hito modelo Nika)","Ope Ope","Yami Yami"],1,"A fruta deu corpo de borracha a Luffy."],["Quem é o espadachim dos Chapéus de Palha?",["Sanji","Roronoa Zoro","Usopp","Franky"],1,"Zoro luta com três espadas, o Santoryu."],["Qual é o nome do navio atual da tripulação?",["Going Merry","Thousand Sunny","Red Force","Oro Jackson"],1,"O Thousand Sunny foi construído por Franky."],["Quem é o cozinheiro da tripulação?",["Chopper","Brook","Sanji","Jinbe"],2,"Sanji sonha encontrar o All Blue."],["Qual é a recompensa inicial de Luffy?",["10 milhões","30 milhões de berries","100 milhões","300 milhões"],1,"Após Arlong Park, Luffy ganhou 30 milhões de berries."],["Quem deu o chapéu de palha para Luffy?",["Gol D. Roger","Shanks","Garp","Ace"],1,"Shanks entregou o chapéu com a promessa de devolução."],["Qual personagem é uma rena médica?",["Nami","Robin","Tony Tony Chopper","Carrot"],2,"Chopper comeu a Hito Hito no Mi."],["Quem é o irmão de Luffy que tinha poderes de fogo?",["Sabo","Portgas D. Ace","Law","Kid"],1,"Ace comeu a Mera Mera no Mi."],["Qual é o nome da navegadora?",["Nico Robin","Nami","Boa Hancock","Vivi"],1,"Nami sonha desenhar o mapa do mundo inteiro."],["Quem foi o Rei dos Piratas anterior?",["Barba Branca","Gol D. Roger","Kaido","Shanks"],1,"Roger foi o único a chegar à última ilha, Laugh Tale."],["Qual técnica deixa o corpo de Luffy gigante com ar nos ossos?",["Gear Second","Gear Third","Gear Fourth","Gear Fifth"],1,"O Gear Third infla os ossos de Luffy."]];
const TITULO="QUIZ ONE PIECE";
const EMOJI="🏴‍☠️";
const COMANDO="quizonepiece";
const estado=new Map();
module.exports={name:'quizonepiece',aliases:[],description:"Quiz sobre One Piece",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,SEP='━━━━━━━━━━━━━━━';
 const letra=(args[0]||'').toUpperCase();
 if(['A','B','C','D'].includes(letra)&&estado.has(jid)){
  const q=estado.get(jid);estado.delete(jid);
  const certa='ABCD'[q[2]],nome=msg.pushName||'jogador(a)';
  if(letra===certa)return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n✅ *ACERTOU, '+nome+'!*\n\n❓ '+q[0]+'\n🎯 Resposta: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Jogue de novo: $'+COMANDO);
  return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❌ *Errou, '+nome+'!* Você marcou *'+letra+'*.\n\n❓ '+q[0]+'\n🎯 Certa: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Tente outra: $'+COMANDO);
 }
 let q;do{q=DADOS[Math.floor(Math.random()*DADOS.length)];}while(estado.get(jid)===q);
 estado.set(jid,q);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❓ '+q[0]+'\n\n🅰️ '+q[1][0]+'\n🅱️ '+q[1][1]+'\n©️ '+q[1][2]+'\n🇩 '+q[1][3]+'\n'+SEP+'\n👉 Responda: *$'+COMANDO+' a* (ou b, c, d)');
} };
