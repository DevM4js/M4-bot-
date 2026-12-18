// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual é o maior país do mundo em área?",["Canadá","China","Rússia","Estados Unidos"],2,"A Rússia tem mais de 17 milhões de km²."],["Qual é a capital da França?",["Londres","Paris","Roma","Madri"],1,"Paris é a capital e maior cidade da França."],["Qual é o deserto quente mais famoso e um dos maiores do mundo?",["Gobi","Atacama","Saara","Kalahari"],2,"O Saara, no norte da África, tem cerca de 9 milhões de km²."],["Em qual continente fica o Egito?",["Ásia","África","Europa","Oceania"],1,"O Egito fica no nordeste da África."],["Qual é a montanha mais alta do mundo?",["K2","Monte Everest","Aconcágua","Kilimanjaro"],1,"O Everest tem 8.849 metros de altitude."],["Qual oceano é o maior do planeta?",["Atlântico","Índico","Ártico","Pacífico"],3,"O Pacífico cobre cerca de um terço da superfície da Terra."],["Qual é a capital do Japão?",["Seul","Pequim","Tóquio","Bangcoc"],2,"Tóquio é uma das maiores metrópoles do mundo."],["Quantos continentes são reconhecidos na divisão mais comum?",["5","6","7","8"],2,"África, América do Norte, América do Sul, Antártida, Ásia, Europa e Oceania."],["Qual país tem a maior população do mundo atualmente?",["China","Índia","Estados Unidos","Indonésia"],1,"A Índia superou a China em população em 2023."],["Onde fica a Torre Eiffel?",["Itália","Espanha","França","Bélgica"],2,"Foi inaugurada em Paris em 1889."],["Qual é o rio mais longo do mundo, disputando com o Amazonas?",["Nilo","Mississippi","Yangtzé","Volga"],0,"O Nilo tem cerca de 6.650 km, atravessando o nordeste da África."],["Qual país é formado por ilhas e conhecido como Terra do Sol Nascente?",["Coreia do Sul","Japão","Filipinas","Indonésia"],1,"O Japão é um arquipélago com mais de 14 mil ilhas."]];
const TITULO="QUIZ MUNDO";
const EMOJI="🌍";
const COMANDO="quizmundo";
const estado=new Map();
module.exports={name:'quizmundo',aliases:[],description:"Quiz de geografia e curiosidades do mundo",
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
