// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["A lâmpada elétrica prática foi aperfeiçoada por Thomas Edison em 1879, após milhares de testes.","O avião foi inventado por Santos Dumont e pelos irmãos Wright no início do século XX; o 14-Bis voou em Paris em 1906.","A internet nasceu de um projeto militar americano chamado ARPANET, nos anos 1960.","O telefone foi patenteado por Alexander Graham Bell em 1876.","A penicilina, descoberta por Alexander Fleming em 1928, revolucionou a medicina.","O primeiro videogame comercial de sucesso foi o Pong, lançado em 1972.","A roda é uma das invenções mais antigas, criada há mais de 5 mil anos.","O micro-ondas foi descoberto por acaso, quando um engenheiro percebeu que um chocolate derreteu perto de um radar.","A bicicleta moderna, com duas rodas do mesmo tamanho e corrente, surgiu no fim do século XIX.","O papel foi inventado na China há quase 2 mil anos.","A geladeira doméstica se popularizou nos anos 1930 e mudou a forma de conservar alimentos.","O zíper foi criado para fechar botas e só depois passou para roupas.","A televisão foi demonstrada publicamente pela primeira vez nos anos 1920.","O GPS usa satélites e foi aberto ao uso civil nos anos 1980.","A impressora 3D já consegue produzir desde peças de avião até casas inteiras."];
const TITULO="CURIOSIDADE INVENÇÃO";
const EMOJI="💡";
const COMANDO="curiosidadeinvencao";
const estado=new Map();
module.exports={name:'curiosidadeinvencao',aliases:[],description:"Fatos curiosos sobre invenções",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
