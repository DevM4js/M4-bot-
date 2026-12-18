// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["As aves modernas são descendentes diretas dos dinossauros terópodes, como o velociraptor.","O T. rex tinha uma mordida tão forte que conseguia esmagar ossos, com força de várias toneladas.","O maior dinossauro conhecido, o Argentinosaurus, podia passar de 30 metros e 70 toneladas.","Muitos dinossauros tinham penas, inclusive parentes do T. rex.","O nome “dinossauro” significa “lagarto terrível”, criado em 1842 pelo cientista Richard Owen.","Os dinossauros dominaram a Terra por mais de 160 milhões de anos — muito mais que os humanos.","O estegossauro tinha o cérebro do tamanho de uma noz, apesar de pesar toneladas.","Pegadas fossilizadas mostram que alguns dinossauros corriam a mais de 40 km/h.","O tricerátops tinha mais de 800 dentes, substituídos ao longo da vida.","Os dinossauros não voadores foram extintos há cerca de 66 milhões de anos, após a queda de um asteroide.","O velociraptor era do tamanho de um peru grande, bem menor que nos filmes.","Alguns dinossauros cuidavam dos filhotes em ninhos, como o maiassaura, “lagarto boa mãe”.","O pescoço do braquiossauro era tão longo que ele comia folhas no topo de árvores de 12 metros.","Fósseis de dinossauros já foram encontrados em todos os continentes, inclusive na Antártida.","O anquilossauro tinha uma clava óssea na ponta da cauda capaz de quebrar ossos de predadores."];
const TITULO="CURIOSIDADE DINOSSAURO";
const EMOJI="🦕";
const COMANDO="curiosidadedinossauro";
const estado=new Map();
module.exports={name:'curiosidadedinossauro',aliases:[],description:"Fatos curiosos sobre dinossauros",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
