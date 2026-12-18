// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Em qual cidade se passa GTA V?",["Vice City","Los Santos","Liberty City","Las Venturas"],1,"Los Santos é inspirada em Los Angeles."],["Quantos protagonistas jogáveis tem GTA V?",["1","2","3","4"],2,"Michael, Franklin e Trevor."],["Qual empresa desenvolve a série GTA?",["Ubisoft","Rockstar Games","EA","Activision"],1,"A Rockstar criou GTA, Red Dead Redemption e outros."],["Em GTA San Andreas, qual é o nome do protagonista?",["Tommy","CJ (Carl Johnson)","Niko","Claude"],1,"CJ volta a Los Santos após a morte da mãe."],["Qual cidade de GTA é inspirada em Miami?",["Los Santos","Vice City","Liberty City","San Fierro"],1,"Vice City se passa nos anos 1980."],["O que significa a sigla GTA?",["Grand Theft Auto","Great Turbo Adventure","Grand Traffic Action","General Theft Agency"],0,"Grand Theft Auto é o termo para roubo de veículo."],["Em GTA IV, de onde vem o protagonista Niko Bellic?",["Itália","Europa Oriental","México","Irlanda"],1,"Niko imigra da Europa Oriental para Liberty City."],["Qual é o nível máximo de procurado (estrelas) em GTA V?",["3","4","5","6"],2,"Em GTA V o máximo são 5 estrelas."],["Qual modo online de GTA V virou fenômeno mundial?",["GTA Online","GTA Battle","GTA Racing","GTA RP oficial"],0,"GTA Online foi lançado em 2013 junto do jogo."],["Em San Andreas, qual gangue CJ pertence?",["Ballas","Grove Street Families","Vagos","Aztecas"],1,"CJ é da Grove Street, rival dos Ballas."],["Qual personagem de GTA V é o mais maluco e mora no deserto?",["Michael","Franklin","Trevor","Lester"],2,"Trevor Philips vive em Sandy Shores."],["Em qual estado fictício fica Los Santos?",["Liberty","San Andreas","Vice","Blaine"],1,"San Andreas é inspirado na Califórnia."]];
const TITULO="QUIZ GTA";
const EMOJI="🚗";
const COMANDO="quizgta";
const estado=new Map();
module.exports={name:'quizgta',aliases:[],description:"Quiz sobre GTA",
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
