// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual é o sonho de Naruto Uzumaki?",["Ser o ninja mais rico","Ser Hokage","Viajar o mundo","Ser professor"],1,"Naruto quer ser Hokage para ser reconhecido pela vila."],["Qual besta de caudas vive dentro de Naruto?",["Shukaku","Kurama, a Raposa de Nove Caudas","Gyuki","Matatabi"],1,"Kurama foi selada em Naruto quando ele era bebê."],["Quem é o melhor amigo e rival de Naruto?",["Shikamaru","Sasuke Uchiha","Neji","Kiba"],1,"Sasuke é o rival e amigo mais importante de Naruto."],["Qual é o nome da vila de Naruto?",["Vila da Areia","Vila da Folha (Konoha)","Vila da Névoa","Vila da Nuvem"],1,"Konohagakure é a Vila Oculta da Folha."],["Quem foi o sensei do Time 7?",["Iruka","Kakashi Hatake","Jiraiya","Asuma"],1,"Kakashi liderou Naruto, Sasuke e Sakura."],["Qual técnica Naruto mais usa, criando cópias de si?",["Rasengan","Jutsu Clone das Sombras","Chidori","Amaterasu"],1,"O Kage Bunshin cria clones sólidos."],["Quem ensinou o Rasengan a Naruto?",["Kakashi","Jiraiya","Tsunade","Orochimaru"],1,"Jiraiya, um dos Sannin lendários, treinou Naruto."],["Qual é o sobrenome de Sakura?",["Hyuga","Haruno","Yamanaka","Nara"],1,"Sakura Haruno é a kunoichi do Time 7."],["Qual clã possui o Sharingan?",["Hyuga","Uzumaki","Uchiha","Senju"],2,"O Sharingan é o doujutsu do clã Uchiha."],["Quem é o pai de Naruto?",["Hashirama","Minato Namikaze","Tobirama","Hiruzen"],1,"Minato, o Quarto Hokage, é pai de Naruto."],["Qual organização caça as bestas de caudas usando mantos de nuvens vermelhas?",["ANBU","Akatsuki","Raiz","Os Sete Espadachins"],1,"A Akatsuki quer reunir todas as bijuus."],["Como Naruto é chamado após virar Hokage em Boruto?",["Sexto Hokage","Sétimo Hokage","Oitavo Hokage","Quinto Hokage"],1,"Naruto é o Sétimo Hokage (Nanadaime)."]];
const TITULO="QUIZ NARUTO";
const EMOJI="🍥";
const COMANDO="quiznaruto";
const estado=new Map();
module.exports={name:'quiznaruto',aliases:[],description:"Quiz sobre o anime Naruto",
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
