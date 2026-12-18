// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["Existem cerca de 1.500 vulcões ativos no mundo, a maioria ao redor do Oceano Pacífico.","O vulcão mais alto do Sistema Solar é o Monte Olimpo, em Marte, com quase 22 km de altura.","A erupção do Vesúvio, no ano 79, destruiu a cidade romana de Pompeia.","A lava pode atingir temperaturas acima de 1.100°C.","O Brasil não tem vulcões ativos; os mais antigos têm milhões de anos.","A erupção do Krakatoa, em 1883, foi ouvida a quase 5 mil km de distância.","Vulcões submarinos formam ilhas novas, como aconteceu na Islândia em 1963, com a ilha de Surtsey.","O solo vulcânico é muito fértil, por isso muita gente vive perto de vulcões.","A maior erupção registrada foi a do Tambora, em 1815, que causou o “ano sem verão” em 1816.","Raios podem se formar dentro das nuvens de cinzas de uma erupção vulcânica.","O Havaí é formado por vulcões que nasceram do fundo do oceano.","Cinzas vulcânicas podem viajar milhares de quilômetros e fechar aeroportos.","O magma é a rocha derretida debaixo da terra; quando sai, passa a se chamar lava.","Alguns vulcões têm lagos de lava permanentes, como o Nyiragongo, no Congo.","A Islândia tem vulcões ativos e geleiras ao mesmo tempo — por isso é chamada de terra do gelo e do fogo."];
const TITULO="CURIOSIDADE VULCÃO";
const EMOJI="🌋";
const COMANDO="curiosidadevulcao";
const estado=new Map();
module.exports={name:'curiosidadevulcao',aliases:[],description:"Fatos curiosos sobre vulcões",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
