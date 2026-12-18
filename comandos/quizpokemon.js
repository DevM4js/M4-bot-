// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Qual Pokémon é o parceiro de Ash no anime?",["Charmander","Pikachu","Bulbasaur","Squirtle"],1,"Pikachu é o mascote da franquia."],["Quantos Pokémon iniciais a região de Kanto oferece?",["2","3","4","5"],1,"Bulbasaur, Charmander e Squirtle."],["Qual tipo é forte contra o tipo Água?",["Fogo","Grama e Elétrico","Pedra","Normal"],1,"Grama e Elétrico causam dano dobrado em Água."],["Como se chama a evolução do Charmander?",["Charizard direto","Charmeleon","Charmil","Magmar"],1,"Charmander evolui para Charmeleon e depois Charizard."],["Qual é o nome do professor de Kanto?",["Prof. Carvalho (Oak)","Prof. Elm","Prof. Birch","Prof. Rowan"],0,"O Professor Carvalho estuda a relação entre humanos e Pokémon."],["Qual Pokémon lendário é conhecido como o criador do universo Pokémon?",["Mew","Arceus","Dialga","Rayquaza"],1,"Arceus é dito o criador de tudo."],["Em qual item os treinadores capturam Pokémon?",["Pokédex","Pokébola","Poção","Insígnia"],1,"A Pokébola captura e guarda o Pokémon."],["Qual é a evolução do Eevee do tipo Elétrico?",["Vaporeon","Flareon","Jolteon","Espeon"],2,"Jolteon evolui com a Pedra do Trovão."],["Quantos ginásios um treinador precisa vencer para entrar na Liga?",["6","8","10","12"],1,"São 8 insígnias de ginásio por região."],["Qual Pokémon dorme bloqueando caminhos nos jogos clássicos?",["Snorlax","Slaking","Munchlax","Slowpoke"],0,"Snorlax dorme no meio da estrada e só acorda com a Pokéflauta."],["Qual é o tipo do Pikachu?",["Normal","Elétrico","Fada","Lutador"],1,"Pikachu é do tipo Elétrico puro."],["Quem são os vilões clássicos do anime, com o lema “preparar-se para encrenca”?",["Equipe Rocket","Equipe Magma","Equipe Plasma","Equipe Skull"],0,"Jessie, James e Meowth formam o trio famoso."]];
const TITULO="QUIZ POKÉMON";
const EMOJI="⚡";
const COMANDO="quizpokemon";
const estado=new Map();
module.exports={name:'quizpokemon',aliases:[],description:"Quiz sobre Pokémon",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,SEP='━━━━━━━━━━━━━━━';
 const letra=(args[0]||'').toUpperCase();
 if(['A','B','C','D'].includes(letra)&&estado.has(jid)){
  const q=estado.get(jid);estado.delete(jid);
  const certa='ABCD'[q[2]],nome=msg.pushName||'jogador(a)';
  if(letra===certa)return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n✅ *ACERTOU, '+nome+'!*\n\n❓ '+q[0]+'\n🎯 Resposta: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Jogue de novo: $'+COMANDO);
  return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❌ *Errou, '+nome+'!* Você marcou *'+letra+'*.\n\n❓ '+q[0]+'\n🎯 Certa: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Tente outra: $'+COMANDO);
 }
 let q;do{q=DADOS[Math.floor(Math.random()*DADOS.length)];}while(estado.get(jid)===q);
 estado.set(jid,q);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❓ '+q[0]+'\n\n🅰️ '+q[1][0]+'\n🅱️ '+q[1][1]+'\n©️ '+q[1][2]+'\n🇩 '+q[1][3]+'\n'+SEP+'\n👉 Responda: *$'+COMANDO+' a* (ou b, c, d)');
} };
