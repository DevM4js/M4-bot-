// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual parte da planta faz a maior parte da fotossíntese?",["Raiz","Folha","Flor","Caule"],1,"As folhas captam a luz do Sol."],["Qual planta carnívora fecha a “boca” para capturar insetos?",["Vitória-régia","Dionaea (planta carnívora)","Samambaia","Orquídea"],1,"A dionaea fecha suas folhas-armadilha em fração de segundo."],["Qual é a maior flor do mundo, que cheira a carne podre?",["Rafflesia","Girassol","Orquídea","Tulipa"],0,"A rafflesia pode passar de 1 metro de diâmetro."],["O bambu é classificado como o quê?",["Árvore","Gramínea (parente da grama)","Samambaia","Cacto"],1,"Apesar do tamanho, o bambu é uma gramínea gigante."],["Qual planta aquática da Amazônia tem folhas gigantes que aguentam peso?",["Vitória-régia","Aguapé","Alface-d’água","Lótus"],0,"As folhas da vitória-régia podem passar de 2 metros."],["De qual planta vem o chocolate?",["Café","Cacau","Baunilha","Canela"],1,"O chocolate é feito das sementes do cacaueiro."],["Qual árvore produz a castanha-do-pará?",["Castanheira","Seringueira","Açaizeiro","Pequizeiro"],0,"A castanheira pode viver centenas de anos."],["O que as raízes fazem pela planta?",["Fazem fotossíntese","Absorvem água e sais e fixam a planta","Produzem flores","Guardam sementes"],1,"As raízes também sustentam a planta no solo."],["Qual planta é conhecida por guardar água no caule e ter espinhos?",["Cacto","Bananeira","Coqueiro","Mangueira"],0,"Cactos são adaptados a ambientes secos."],["Qual flor é símbolo do Japão?",["Rosa","Flor de cerejeira (sakura)","Tulipa","Lírio"],1,"A sakura floresce na primavera japonesa."],["De qual planta se extrai o látex para fazer borracha?",["Seringueira","Eucalipto","Pinheiro","Bambu"],0,"A seringueira é nativa da Amazônia."],["Qual é a planta mais alta do mundo, uma sequoia gigante?",["Baobá","Sequoia Hyperion","Eucalipto","Carvalho"],1,"A Hyperion, na Califórnia, passa de 115 metros."]];
const TITULO="QUIZ PLANTAS";
const EMOJI="🌱";
const COMANDO="quizplantas";
const estado=new Map();
module.exports={name:'quizplantas',aliases:[],description:"Quiz sobre plantas",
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
