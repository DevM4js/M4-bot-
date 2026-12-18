// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["O piano tem 88 teclas: 52 brancas e 36 pretas.","Beethoven compôs algumas de suas obras mais famosas já quase completamente surdo.","A música “Parabéns pra Você” é uma das mais cantadas do mundo, em dezenas de idiomas.","O violão é um dos instrumentos mais populares do planeta, presente em quase todas as culturas.","Cantar em grupo, como em coral, pode sincronizar os batimentos cardíacos dos participantes.","O álbum mais vendido da história é “Thriller”, de Michael Jackson, de 1982.","As notas musicais têm nomes de letras em inglês: A, B, C, D, E, F e G.","O ouvido humano consegue distinguir milhões de combinações de sons e timbres.","A bossa nova brasileira, com Tom Jobim e João Gilberto, conquistou o mundo nos anos 1960.","Um violino Stradivarius pode valer milhões de dólares em leilão.","A música pode ajudar a memorizar: por isso aprendemos o alfabeto cantando.","O tambor é um dos instrumentos mais antigos da humanidade, com milhares de anos.","Freddie Mercury, do Queen, tinha uma extensão vocal impressionante, de quase quatro oitavas.","O samba é reconhecido como patrimônio cultural imaterial do Brasil.","Estudos mostram que ouvir música libera dopamina, o mesmo neurotransmissor do prazer."];
const TITULO="CURIOSIDADE MÚSICA";
const EMOJI="🎵";
const COMANDO="curiosidademusica";
const estado=new Map();
module.exports={name:'curiosidademusica',aliases:[],description:"Fatos curiosos sobre música",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
