// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Quantos jogadores de cada time ficam em quadra no basquete?",["4","5","6","7"],1,"São 5 contra 5 em quadra."],["Quantos pontos vale uma cesta de dentro do arco?",["1","2","3","4"],1,"Dentro do arco vale 2; de fora, 3 pontos."],["Quem é considerado um dos maiores jogadores da história, astro do Chicago Bulls?",["LeBron James","Michael Jordan","Kobe Bryant","Shaquille O’Neal"],1,"Jordan venceu 6 títulos da NBA com o Bulls."],["Quantos pontos vale um lance livre convertido?",["1","2","3","Depende"],0,"Cada lance livre vale 1 ponto."],["Qual país inventou o basquete?",["Brasil","Estados Unidos","Canadá","Espanha"],1,"James Naismith criou o esporte em 1891, nos EUA (ele era canadense)."],["Como se chama a jogada em que o jogador enterra a bola na cesta?",["Alley-oop","Enterrada (dunk)","Bandeja","Fadeaway"],1,"A enterrada é uma das jogadas mais espetaculares do basquete."],["Qual brasileiro fez história na NBA pelo Phoenix Suns?",["Nenê","Leandrinho Barbosa","Anderson Varejão","Tiago Splitter"],1,"Leandrinho foi campeão da NBA em 2015 pelo Golden State Warriors."],["Quantos segundos um time tem para atacar na NBA?",["14","24","30","35"],1,"O relógio de posse é de 24 segundos."],["Qual é a altura oficial da cesta?",["2,80 m","3,05 m","3,20 m","2,50 m"],1,"O aro fica a 3,05 metros do chão."],["Qual time da NBA tem mais títulos, empatado no topo histórico?",["Celtics","Bulls e Warriors","Spurs e Heat","Knicks e Nets"],0,"Os Celtics lideram com 18 títulos, seguidos pelos Lakers com 17."],["O que é um “triple-double”?",["3 cestas de 3 seguidas","Dois dígitos em 3 estatísticas no jogo","3 enterradas","3 faltas"],1,"Ex.: 10+ pontos, 10+ rebotes e 10+ assistências."],["Quem é o maior pontuador da história da NBA?",["Kareem Abdul-Jabbar","LeBron James","Karl Malone","Kobe Bryant"],1,"LeBron superou Kareem em 2023."]];
const TITULO="QUIZ BASQUETE";
const EMOJI="🏀";
const COMANDO="quizbasquete";
const estado=new Map();
module.exports={name:'quizbasquete',aliases:[],description:"Quiz sobre basquete",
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
