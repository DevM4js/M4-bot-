// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual é a capital do Brasil?",["Rio de Janeiro","Brasília","São Paulo","Salvador"],1,"Brasília virou capital em 1960, no governo de Juscelino Kubitschek."],["Qual é o maior estado brasileiro em área?",["Pará","Mato Grosso","Amazonas","Minas Gerais"],2,"O Amazonas tem cerca de 1,57 milhão de km²."],["Em que ano o Brasil foi descoberto pelos portugueses?",["1492","1500","1530","1822"],1,"Pedro Álvares Cabral chegou em 22 de abril de 1500."],["Qual rio é o maior do Brasil e do mundo em volume de água?",["Paraná","São Francisco","Tocantins","Amazonas"],3,"O Amazonas despeja mais água no oceano que qualquer outro rio."],["Quantas estrelas tem a bandeira do Brasil?",["21","24","27","30"],2,"São 27 estrelas: 26 estados mais o Distrito Federal."],["Qual cidade é conhecida como a maior do Brasil em população?",["Rio de Janeiro","Belo Horizonte","São Paulo","Fortaleza"],2,"São Paulo tem mais de 11 milhões de habitantes."],["Quem proclamou a Independência do Brasil?",["Getúlio Vargas","D. Pedro I","Tiradentes","Marechal Deodoro"],1,"D. Pedro I proclamou em 7 de setembro de 1822, às margens do Ipiranga."],["Qual é a moeda atual do Brasil?",["Cruzeiro","Cruzado","Real","Réi"],2,"O Real foi criado em 1994, no Plano Real."],["Em qual estado fica as Cataratas do Iguaçu?",["Santa Catarina","Paraná","Rio Grande do Sul","Mato Grosso do Sul"],1,"Ficam em Foz do Iguaçu, no Paraná, na fronteira com a Argentina."],["Quantos estados tem o Brasil?",["24","25","26","27"],2,"São 26 estados mais o Distrito Federal."],["Qual bioma é conhecido como a maior floresta tropical do mundo?",["Cerrado","Caatinga","Amazônia","Pantanal"],2,"A Amazônia ocupa cerca de 60% do território brasileiro."],["Quem foi o primeiro presidente do Brasil?",["Floriano Peixoto","Deodoro da Fonseca","Prudente de Morais","Campos Sales"],1,"Deodoro da Fonseca assumiu após a Proclamação da República, em 1889."]];
const TITULO="QUIZ BRASIL";
const EMOJI="🇧🇷";
const COMANDO="quizbrasil";
const estado=new Map();
module.exports={name:'quizbrasil',aliases:[],description:"Quiz de conhecimentos sobre o Brasil",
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
