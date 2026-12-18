// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["Mais de 80% dos oceanos ainda não foram mapeados ou explorados pelos humanos.","O ponto mais profundo do oceano, a Fossa das Marianas, tem quase 11 km de profundidade — caberia o Monte Everest submerso.","A Grande Barreira de Corais, na Austrália, é a maior estrutura viva do planeta e pode ser vista do espaço.","Existem cachoeiras subaquáticas: a maior fica entre a Groenlândia e a Islândia, com queda de mais de 3 km.","O oceano produz mais da metade do oxigênio da Terra, graças ao fitoplâncton.","A água-viva imortal (Turritopsis dohrnii) consegue reverter seu ciclo de vida e voltar à forma jovem.","Se todo o sal dos oceanos fosse espalhado sobre os continentes, formaria uma camada de mais de 150 metros.","O peixe-lua (mola-mola) é o peixe ósseo mais pesado do mundo, passando de 1 tonelada.","As marés são causadas principalmente pela gravidade da Lua sobre os oceanos.","Existem rios e lagos no fundo do mar, formados por água muito salgada e densa.","O tubarão-da-Groenlândia pode viver mais de 400 anos, sendo o vertebrado mais longevo conhecido.","A luz do Sol só penetra cerca de 200 metros no oceano; abaixo disso é escuridão total.","Cerca de 70% da superfície da Terra é coberta por oceanos.","O camarão-pistola fecha a garra tão rápido que cria uma bolha que esquenta quase como a superfície do Sol por um instante.","As baleias-jubarte cantam músicas complexas que mudam de ano para ano e se espalham entre populações."];
const TITULO="CURIOSIDADE DO MAR";
const EMOJI="🌊";
const COMANDO="curiosidademar";
const estado=new Map();
module.exports={name:'curiosidademar',aliases:[],description:"Fatos curiosos sobre oceanos e vida marinha",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
