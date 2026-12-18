// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["O primeiro filme exibido ao público pelos irmãos Lumière, em 1895, mostrava trabalhadores saindo de uma fábrica.","“Avatar” (2009) foi por anos o filme de maior bilheteria da história do cinema.","O Oscar é entregue desde 1929, e a estatueta pesa cerca de 3,8 kg.","Walt Disney detém o recorde de Oscars, com 22 prêmios competitivos.","O filme brasileiro “Cidade de Deus” (2002) foi indicado a 4 Oscars.","Antes do som, os filmes eram acompanhados por música ao vivo nas salas de cinema.","A pipoca virou tradição do cinema durante a Grande Depressão, por ser barata.","O efeito sonoro do sabre de luz de Star Wars foi criado misturando zumbido de TV antiga com projetor de cinema.","“E o Vento Levou” (1939), ajustado pela inflação, é considerado o filme mais lucrativo da história.","Chaplin compunha a trilha sonora de muitos dos seus próprios filmes.","O cinema 3D já existia nos anos 1950, com óculos de lentes vermelha e azul.","Um filme médio de Hollywood usa centenas de profissionais, dos atores aos eletricistas.","A claquete serve para sincronizar imagem e som na edição.","O festival de cinema mais antigo do mundo é o de Veneza, criado em 1932.","“Parasita” (2019), da Coreia do Sul, foi o primeiro filme não inglês a vencer o Oscar de Melhor Filme."];
const TITULO="CURIOSIDADE CINEMA";
const EMOJI="🎬";
const COMANDO="curiosidadecinema";
const estado=new Map();
module.exports={name:'curiosidadecinema',aliases:[],description:"Fatos curiosos sobre cinema",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
