// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["Existem mais de 1 milhão de espécies de insetos descritas, e cientistas estimam que haja milhões ainda desconhecidas.","As abelhas se comunicam dançando: a dança indica direção e distância das flores.","Uma joaninha pode comer até 5 mil pulgões ao longo da vida, ajudando agricultores.","As formigas-cortadeiras cultivam fungos dentro do formigueiro, como fazendeiras.","O besouro-rinoceronte consegue levantar até 850 vezes o próprio peso.","As borboletas sentem o gosto com os pés, para testar se a planta é boa para pôr ovos.","Os vaga-lumes produzem luz quase sem gerar calor, um processo chamado bioluminescência.","Uma única colmeia pode ter de 20 mil a 60 mil abelhas trabalhando juntas.","As libélulas existiam antes dos dinossauros e já tiveram envergadura de mais de 70 cm.","Os mosquitos são atraídos pelo gás carbônico que soltamos ao respirar.","A cigarra pode passar até 17 anos debaixo da terra antes de sair para cantar por poucas semanas.","As aranhas não são insetos: têm 8 patas, enquanto insetos têm 6.","O grilo ouve com “ouvidos” localizados nas patas dianteiras.","As mariposas podem voar centenas de quilômetros guiadas pela Lua e pelas estrelas.","Insetos representam cerca de 80% de todas as espécies animais conhecidas."];
const TITULO="CURIOSIDADE INSETO";
const EMOJI="🐞";
const COMANDO="curiosidadeinseto";
const estado=new Map();
module.exports={name:'curiosidadeinseto',aliases:[],description:"Fatos curiosos sobre insetos",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
