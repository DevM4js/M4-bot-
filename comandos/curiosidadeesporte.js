// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=["O futebol moderno nasceu na Inglaterra em 1863, com a criação das primeiras regras oficiais.","As Olimpíadas da Antiguidade eram realizadas na Grécia e duraram quase 12 séculos.","Um jogador de tênis pode sacar a bola a mais de 250 km/h.","O Brasil é o único país a participar de todas as Copas do Mundo de futebol.","Na maratona, os atletas correm 42,195 km — distância oficializada nas Olimpíadas de Londres, em 1908.","O basquete foi inventado em 1891 usando cestas de pêssego como alvo.","A bola de golfe tem covinhas para voar mais longe e com mais estabilidade.","Usain Bolt correu os 100 metros em 9,58 segundos, o recorde mundial desde 2009.","O vôlei foi criado em 1895 como alternativa menos física ao basquete.","No xadrez, o número de partidas possíveis é maior que o número de átomos no universo observável.","Pelé marcou mais de mil gols na carreira, contando jogos oficiais e amistosos.","As medalhas de ouro olímpicas são feitas majoritariamente de prata, com banho de ouro.","O surfe é um dos esportes mais antigos, praticado há séculos no Havaí.","Um campo de futebol profissional pode ter tamanhos diferentes dentro das regras oficiais.","A primeira Copa do Mundo, em 1930, foi vencida pelo Uruguai, país-sede."];
const TITULO="CURIOSIDADE ESPORTE";
const EMOJI="🏆";
const COMANDO="curiosidadeesporte";
const estado=new Map();
module.exports={name:'curiosidadeesporte',aliases:[],description:"Fatos curiosos sobre esportes",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n💡 '+DADOS[i]+'\n━━━━━━━━━━━━━━━\n🔁 Quer outra? Digite *$'+COMANDO+'* de novo!');
} };
