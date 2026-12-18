// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Em qual série os personagens moram no prédio e tomam café no Central Perk?",["The Office","Friends","How I Met Your Mother","Brooklyn Nine-Nine"],1,"Friends se passa em Nova York, com Rachel, Monica, Phoebe, Joey, Chandler e Ross."],["Qual série mostra um professor de química que vira fabricante de drogas?",["Narcos","Breaking Bad","Ozark","Peaky Blinders"],1,"Walter White é o protagonista de Breaking Bad."],["Em Stranger Things, qual é o nome da dimensão sombria?",["Mundo Invertido","Terra Média","Nárnia","Além"],0,"O Mundo Invertido é uma cópia sombria e perigosa da cidade de Hawkins."],["Qual série de época acompanha a família Shelby em Birmingham?",["Vikings","Peaky Blinders","The Crown","Outlander"],1,"Thomas Shelby lidera a gangue Peaky Blinders."],["Em Game of Thrones, qual família tem o lema “O inverno está chegando”?",["Lannister","Targaryen","Stark","Baratheon"],2,"É o lema da Casa Stark, de Winterfell."],["Qual série brasileira da Netflix mostra jovens em uma favela do Rio?",["Sintonia","Cidade Invisível","Bom Dia, Verônica","Coisa Mais Linda"],0,"Sintonia acompanha Doni, Nando e Rita na periferia de São Paulo."],["Em The Office (versão americana), quem é o gerente regional de Scranton?",["Jim Halpert","Dwight Schrute","Michael Scott","Stanley Hudson"],2,"Michael Scott comanda a filial da Dunder Mifflin."],["Qual série acompanha ladrões com máscaras de Dalí assaltando a Casa da Moeda?",["Elite","La Casa de Papel","Vis a Vis","Valeria"],1,"O Professor comanda o assalto em La Casa de Papel."],["Em Wandinha, a protagonista estuda em qual escola?",["Hogwarts","Nevermore","Xavier","Ravenwood"],1,"A Escola Nunca Mais (Nevermore) recebe alunos com habilidades especiais."],["Qual série de zumbis acompanha Rick Grimes?",["The Last of Us","The Walking Dead","Z Nation","Fear the Dead"],1,"Rick acorda do coma em um mundo tomado por zumbis."],["Em Round 6, qual é o primeiro jogo mortal da competição?",["Cabo de guerra","Batatinha frita 1, 2, 3","Bolinha de gude","Ponte de vidro"],1,"Quem se mexia após a boneca virar era eliminado."],["Qual série mostra a vida da rainha Elizabeth II?",["The Crown","Reign","Victoria","Downton Abbey"],0,"The Crown acompanha o reinado de Elizabeth II."]];
const TITULO="QUIZ SÉRIES";
const EMOJI="📺";
const COMANDO="quizseries";
const estado=new Map();
module.exports={name:'quizseries',aliases:[],description:"Quiz sobre séries famosas",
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
