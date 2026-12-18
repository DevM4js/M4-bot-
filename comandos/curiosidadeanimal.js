// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["O coração de uma baleia-azul pode pesar tanto quanto um carro pequeno, e seus batimentos são ouvidos a quilômetros de distância.","Polvos têm três corações e o sangue deles é azul, por usar cobre em vez de ferro para transportar oxigênio.","A língua de uma girafa pode medir cerca de 50 cm e é azulada, o que ajuda a protegê-la do sol.","As lontras marinhas dão as mãos enquanto dormem para não se separarem levadas pela correnteza.","Um caracol pode dormir por até três anos em condições desfavoráveis, esperando o ambiente melhorar.","As vacas têm melhores amigas no rebanho e ficam estressadas quando separadas delas.","O beija-flor é a única ave que consegue voar para trás, graças ao movimento das asas em forma de oito.","Os dentes de um castor nunca param de crescer; ele precisa roer madeira para desgastá-los.","Uma formiga consegue carregar até 50 vezes o próprio peso corporal.","Os golfinhos dormem com metade do cérebro acordada, para continuar respirando e vigiando predadores.","O axolote consegue regenerar partes do corpo, incluindo pedaços do coração e do cérebro.","As corujas não têm globos oculares móveis; por isso giram a cabeça até 270 graus.","Um grupo de flamingos é chamado de “flamboyance” em inglês, e eles nascem cinzentos, ficando rosas pela alimentação.","Os cavalos-marinhos machos é que carregam os filhotes em uma bolsa até o nascimento.","A aranha-pavão macho dança e exibe cores vibrantes para conquistar a fêmea."];
const TITULO="CURIOSIDADE ANIMAL";
const EMOJI="🦁";
const COMANDO="curiosidadeanimal";
const estado=new Map();
module.exports={name:'curiosidadeanimal',aliases:[],description:"Fatos curiosos sobre animais",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
