// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["O mel nunca estraga: potes encontrados em tumbas egípcias de milhares de anos ainda estavam comestíveis.","A cenoura originalmente era roxa; a laranja foi popularizada por agricultores holandeses.","O amendoim não é uma castanha de verdade: é uma leguminosa, parente do feijão.","A batata foi o primeiro vegetal cultivado no espaço, a bordo da nave Columbia, em 1995.","O ketchup já foi vendido como remédio no século XIX.","A baunilha é uma das especiarias mais caras do mundo, atrás apenas do açafrão.","O queijo é um dos alimentos mais roubados do mundo, segundo pesquisas de varejo.","As maçãs flutuam porque cerca de 25% do seu volume é ar.","O café é a segunda bebida mais consumida do mundo, atrás apenas da água.","A pimenta-do-reino já valeu tanto que era usada como moeda na Idade Média.","O Brasil é o maior produtor mundial de café há mais de 150 anos.","A noz-moscada, em grande quantidade, pode causar alucinações.","O chocolate branco não leva massa de cacau, só manteiga de cacau, açúcar e leite.","Existem mais de 7 mil variedades de maçã cultivadas no mundo.","A feijoada é considerada um dos pratos mais representativos da culinária brasileira."];
const TITULO="CURIOSIDADE COMIDA";
const EMOJI="🍔";
const COMANDO="curiosidadecomida";
const estado=new Map();
module.exports={name:'curiosidadecomida',aliases:[],description:"Fatos curiosos sobre comida",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
