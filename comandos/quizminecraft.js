// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual material é necessário para minerar diamante?",["Picareta de madeira","Picareta de pedra","Picareta de ferro ou melhor","Qualquer picareta"],2,"Diamante só quebra com picareta de ferro, diamante ou netherite."],["Como se chama o monstro verde que explode?",["Zumbi","Creeper","Esqueleto","Enderman"],1,"O Creeper explode ao chegar perto do jogador."],["Qual é a dimensão final, onde fica o Ender Dragon?",["Nether","The End","Overworld","Aether"],1,"O Ender Dragon vive na dimensão The End."],["Quantos blocos de obsidiana são necessários no mínimo para um portal do Nether?",["8","10","12","14"],1,"O portal mínimo usa 10 obsidianas (sem os cantos)."],["Qual mob solta pérolas que teleportam o jogador?",["Blaze","Enderman","Ghast","Wither Skeleton"],1,"A Pérola do End vem do Enderman."],["O que acontece se você dormir em uma cama no Nether?",["Nada","Ela explode","Você acorda no Overworld","Ganha vida"],1,"Camas explodem no Nether e no The End."],["Qual é o minério mais forte para equipamentos no jogo base?",["Diamante","Netherite","Esmeralda","Ouro"],1,"Netherite supera o diamante e não queima na lava."],["Como se faz uma tocha?",["Carvão + graveto","Madeira + pedra","Ferro + graveto","Carvão + tábua"],0,"Um carvão sobre um graveto faz 4 tochas."],["Qual animal pode ser montado com sela e cenoura no palito?",["Cavalo","Porco","Vaca","Ovelha"],1,"O porco anda seguindo a cenoura no palito."],["Qual estrutura guarda o portal do End?",["Templo do deserto","Fortaleza (Stronghold)","Mansão","Monumento oceânico"],1,"O portal fica na sala do portal da fortaleza subterrânea."],["Qual comida restaura mais fome entre estas?",["Maçã","Pão","Bife cozido","Cenoura"],2,"O bife cozido restaura 8 pontos de fome."],["Quem criou o Minecraft originalmente?",["Notch (Markus Persson)","Jeb","Steve","Herobrine"],0,"Markus “Notch” Persson lançou o jogo em 2009."]];
const TITULO="QUIZ MINECRAFT";
const EMOJI="⛏️";
const COMANDO="quizminecraft";
const estado=new Map();
module.exports={name:'quizminecraft',aliases:[],description:"Quiz sobre Minecraft",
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
