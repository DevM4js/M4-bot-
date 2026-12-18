// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["A Lua está se afastando da Terra cerca de 3,8 cm por ano.","Pegadas deixadas na Lua podem durar milhões de anos, pois não há vento nem chuva lá.","A Lua tem terremotos lunares, causados pela gravidade da Terra e por impactos.","Vemos sempre a mesma face da Lua porque ela gira em sincronia com a órbita ao redor da Terra.","A temperatura na Lua varia de cerca de 127°C de dia a -173°C à noite.","O primeiro humano a pisar na Lua foi Neil Armstrong, em 20 de julho de 1969.","A Lua é cerca de 400 vezes menor que o Sol, mas também está 400 vezes mais perto — por isso parecem do mesmo tamanho no céu.","Existem “mares” na Lua, mas são planícies de lava antiga, sem nenhuma água.","A gravidade lunar é cerca de um sexto da terrestre: você pularia muito mais alto lá.","Eclipses lunares acontecem quando a Terra fica entre o Sol e a Lua.","A Lua influencia as marés dos oceanos da Terra.","Doze pessoas já caminharam na Lua, todas entre 1969 e 1972.","A Lua foi formada, segundo a teoria mais aceita, de uma colisão entre a Terra jovem e um planeta do tamanho de Marte.","Não há atmosfera na Lua, por isso o céu é sempre preto, mesmo de dia.","A Lua cheia parece maior no horizonte por uma ilusão de ótica do cérebro."];
const TITULO="CURIOSIDADE DA LUA";
const EMOJI="🌙";
const COMANDO="curiosidadelua";
const estado=new Map();
module.exports={name:'curiosidadelua',aliases:[],description:"Fatos curiosos sobre a Lua",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
