// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Quantos títulos mundiais Ayrton Senna conquistou?",["2","3","4","5"],1,"Senna foi tricampeão: 1988, 1990 e 1991."],["Qual piloto tem mais títulos da F1, empatado com Schumacher?",["Sebastian Vettel","Lewis Hamilton","Alain Prost","Fernando Alonso"],1,"Hamilton e Schumacher têm 7 títulos cada."],["Em qual país fica o circuito de Interlagos?",["Argentina","Brasil","México","Portugal"],1,"Interlagos fica em São Paulo e recebe o GP do Brasil."],["Qual é a cor da bandeira que indica o fim da corrida?",["Amarela","Vermelha","Quadriculada","Verde"],2,"A bandeira quadriculada encerra a prova."],["Qual equipe é conhecida pela cor vermelha e é a mais antiga da F1?",["McLaren","Ferrari","Red Bull","Mercedes"],1,"A Ferrari compete desde 1950, a primeira temporada."],["Quantos pontos vale a vitória em uma corrida de F1 atualmente?",["10","18","25","30"],2,"O vencedor soma 25 pontos."],["Quem foi o primeiro brasileiro campeão mundial de F1?",["Ayrton Senna","Nelson Piquet","Emerson Fittipaldi","Rubens Barrichello"],2,"Fittipaldi foi campeão em 1972 e 1974."],["O que significa DRS?",["Sistema de redução de arrasto","Direção rápida esportiva","Dispositivo de rádio seguro","Descarga rápida silenciosa"],0,"O DRS abre a asa traseira para facilitar ultrapassagens."],["Qual piloto holandês domina a F1 nos anos 2020 pela Red Bull?",["Lando Norris","Max Verstappen","Charles Leclerc","George Russell"],1,"Verstappen foi campeão em 2021, 2022, 2023 e 2024."],["Quantos pneus tem um carro de F1 em contato com o solo?",["2","4","6","8"],1,"São 4 pneus, como um carro comum — só que bem mais largos."],["Qual bandeira indica perigo e proibição de ultrapassar?",["Azul","Amarela","Branca","Preta"],1,"Bandeira amarela significa reduzir e não ultrapassar."],["Em qual cidade fica o famoso circuito de rua de Mônaco?",["Nice","Monte Carlo","Cannes","Marselha"],1,"O GP de Mônaco passa pelas ruas de Monte Carlo."]];
const TITULO="QUIZ FÓRMULA 1";
const EMOJI="🏎️";
const COMANDO="quizf1";
const estado=new Map();
module.exports={name:'quizf1',aliases:[],description:"Quiz sobre Fórmula 1",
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
