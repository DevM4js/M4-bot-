// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["Piratas usavam tapa-olho também para manter um olho adaptado ao escuro e enxergar rápido ao descer ao porão.","A bandeira pirata com caveira é chamada de Jolly Roger.","Barba Negra, o pirata mais temido do Caribe, colocava pavios acesos na barba para assustar inimigos.","Nem todo tesouro era enterrado: piratas geralmente gastavam o saque rápido em portos.","Anne Bonny e Mary Read foram piratas mulheres famosas que lutavam disfarçadas de homens.","Piratas tinham regras escritas a bordo, com divisão justa do saque e compensação por ferimentos.","O papagaio no ombro virou símbolo pirata por causa de histórias como “A Ilha do Tesouro”.","Andar na prancha era raro na prática; piratas preferiam abandonar prisioneiros em ilhas.","O rum era a bebida típica dos piratas do Caribe, misturado com água para durar mais.","Alguns piratas eram corsários: tinham autorização de um governo para atacar navios inimigos.","O Brasil sofreu ataques de piratas e corsários franceses e holandeses nos séculos XVI e XVII.","Mapas do tesouro com “X” são invenção da ficção; não há registros históricos confiáveis disso.","Piratas usavam brincos de ouro também como reserva: o brinco pagaria um enterro digno se morressem longe de casa.","A idade de ouro da pirataria no Caribe durou aproximadamente de 1650 a 1730.","O pirata chinês Ching Shih comandou uma frota com dezenas de milhares de marinheiros no século XIX."];
const TITULO="CURIOSIDADE PIRATA";
const EMOJI="🏴‍☠️";
const COMANDO="curiosidadepirata";
const estado=new Map();
module.exports={name:'curiosidadepirata',aliases:[],description:"Fatos curiosos sobre piratas",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
