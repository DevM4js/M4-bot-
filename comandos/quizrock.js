// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual banda britânica tinha Freddie Mercury como vocalista?",["Led Zeppelin","Queen","The Who","Deep Purple"],1,"Freddie Mercury liderou o Queen até sua morte, em 1991."],["Quem é conhecido como o Rei do Rock?",["Chuck Berry","Elvis Presley","Little Richard","Buddy Holly"],1,"Elvis Presley popularizou o rock nos anos 1950."],["Qual banda lançou o álbum “The Dark Side of the Moon”?",["Pink Floyd","Yes","Genesis","Rush"],0,"Lançado em 1973, é um dos álbuns mais vendidos da história."],["Qual instrumento tem 6 cordas e é o símbolo do rock?",["Baixo","Violão/Guitarra","Teclado","Bateria"],1,"A guitarra elétrica define o som do rock."],["De qual cidade inglesa vieram os Beatles?",["Londres","Manchester","Liverpool","Birmingham"],2,"Os Beatles se formaram em Liverpool, em 1960."],["Qual banda brasileira é dona de “Tempo Perdido”?",["Titãs","Legião Urbana","Paralamas","Barão Vermelho"],1,"Renato Russo escreveu o clássico da Legião Urbana."],["Quem foi o guitarrista do Nirvana?",["Dave Grohl","Kurt Cobain","Krist Novoselic","Eddie Vedder"],1,"Kurt Cobain era vocalista e guitarrista do Nirvana."],["Qual banda australiana canta “Back in Black”?",["AC/DC","INXS","Midnight Oil","Silverchair"],0,"“Back in Black” (1980) é um dos álbuns mais vendidos do mundo."],["Qual festival de 1969 virou símbolo da era hippie?",["Rock in Rio","Woodstock","Lollapalooza","Coachella"],1,"Woodstock reuniu cerca de 400 mil pessoas nos EUA."],["Qual banda brasileira de metal é conhecida mundialmente, de Belo Horizonte?",["Angra","Sepultura","Krisiun","Viper"],1,"O Sepultura levou o metal brasileiro para o mundo."],["Quem canta “Smells Like Teen Spirit”?",["Pearl Jam","Soundgarden","Nirvana","Alice in Chains"],2,"É o hino do grunge, lançado em 1991."],["Qual vocalista do Guns N’ Roses é conhecido pela cartola?",["Slash","Axl Rose","Duff McKagan","Izzy Stradlin"],1,"Axl Rose é o vocalista; Slash é o guitarrista da cartola."]];
const TITULO="QUIZ ROCK";
const EMOJI="🎸";
const COMANDO="quizrock";
const estado=new Map();
module.exports={name:'quizrock',aliases:[],description:"Quiz sobre rock e bandas clássicas",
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
