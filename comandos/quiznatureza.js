// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual gás as plantas absorvem para fazer fotossíntese?",["Oxigênio","Gás carbônico (CO₂)","Nitrogênio","Hidrogênio"],1,"Na fotossíntese, a planta absorve CO₂ e libera oxigênio."],["Qual é o maior mamífero do mundo?",["Elefante-africano","Baleia-azul","Girafa","Hipopótamo"],1,"A baleia-azul pode passar de 30 metros e 150 toneladas."],["Como se chama o processo em que a água evapora, condensa e volta como chuva?",["Erosão","Ciclo da água","Maré","Fotossíntese"],1,"É o ciclo hidrológico, movido pela energia do Sol."],["Qual animal é conhecido por mudar de cor para se camuflar?",["Camaleão","Cobra","Sapo","Lagarto-teiú"],0,"O camaleão muda de cor também para se comunicar e regular a temperatura."],["Qual é a camada de gases que envolve a Terra?",["Hidrosfera","Atmosfera","Litosfera","Biosfera"],1,"A atmosfera protege a vida e regula o clima."],["Qual árvore é símbolo do Brasil e deu nome ao país?",["Ipê","Pau-brasil","Jacarandá","Castanheira"],1,"O pau-brasil era explorado pelos portugueses pela tinta vermelha."],["O que os herbívoros comem?",["Carne","Plantas","Insetos","Peixes"],1,"Herbívoros se alimentam de plantas, como cavalos e coelhos."],["Qual fenômeno natural é medido pela escala Richter?",["Furacão","Terremoto","Tsunami","Erupção"],1,"A escala Richter mede a magnitude de terremotos."],["Qual é o animal terrestre mais rápido do mundo?",["Leão","Cavalo","Guepardo","Antílope"],2,"O guepardo pode passar de 90 km/h em corridas curtas."],["Como se chamam as florestas que perdem as folhas no inverno?",["Tropicais","Decíduas","Manguezais","Coníferas"],1,"Árvores decíduas perdem as folhas na estação fria ou seca."],["Qual é o principal gás responsável pelo efeito estufa emitido pela queima de combustíveis?",["Oxigênio","Metano","Gás carbônico","Ozônio"],2,"O CO₂ da queima de petróleo, carvão e gás aquece o planeta."],["Qual inseto é essencial para a polinização de muitas plantas?",["Mosca","Abelha","Formiga","Barata"],1,"As abelhas polinizam grande parte das plantas que comemos."]];
const TITULO="QUIZ NATUREZA";
const EMOJI="🌿";
const COMANDO="quiznatureza";
const estado=new Map();
module.exports={name:'quiznatureza',aliases:[],description:"Quiz sobre natureza e meio ambiente",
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
