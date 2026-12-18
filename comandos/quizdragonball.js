// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual é o nome saiyajin de Goku?",["Vegeta","Kakarotto","Broly","Raditz"],1,"Kakarotto é o nome de nascimento de Goku."],["Quantas Esferas do Dragão existem?",["5","6","7","9"],2,"Reunindo as 7, Shenlong concede um desejo."],["Quem é o príncipe dos saiyajins?",["Gohan","Vegeta","Trunks","Nappa"],1,"Vegeta é o príncipe do planeta Vegeta."],["Qual técnica Goku aprendeu com o Mestre Kame?",["Kienzan","Kamehameha","Makankosappo","Genki Dama"],1,"O Kamehameha é a técnica assinatura de Goku."],["Quem derrotou Cell nos Jogos de Cell?",["Goku","Vegeta","Gohan","Piccolo"],2,"Gohan alcançou o Super Saiyajin 2 e venceu Cell."],["Qual é o nome do filho mais velho de Goku?",["Goten","Gohan","Trunks","Pan"],1,"Gohan é filho de Goku e Chi-Chi."],["De qual planeta vieram os saiyajins?",["Namekusei","Planeta Vegeta","Terra","Planeta Yardrat"],1,"O planeta Vegeta foi destruído por Freeza."],["Quem destruiu o planeta dos saiyajins?",["Cell","Majin Boo","Freeza","Beerus"],2,"Freeza destruiu o planeta Vegeta com medo dos saiyajins."],["Qual transformação Goku alcançou contra Freeza em Namekusei?",["Super Saiyajin 3","Super Saiyajin","Instinto Superior","Super Saiyajin Deus"],1,"A morte de Kuririn despertou o Super Saiyajin em Goku."],["Quem é o deus da destruição do Universo 7?",["Whis","Beerus","Zeno","Champa"],1,"Beerus é o Deus da Destruição; Whis é seu anjo."],["Qual é o nome do dragão das Esferas da Terra?",["Porunga","Shenlong","Super Shenlong","Toronbo"],1,"Shenlong é invocado com as 7 esferas terrestres."],["Quem é o melhor amigo de infância de Goku?",["Yamcha","Kuririn","Tenshinhan","Chaos"],1,"Kuririn treinou com Goku na casa do Mestre Kame."]];
const TITULO="QUIZ DRAGON BALL";
const EMOJI="🐉";
const COMANDO="quizdragonball";
const estado=new Map();
module.exports={name:'quizdragonball',aliases:[],description:"Quiz sobre Dragon Ball",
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
