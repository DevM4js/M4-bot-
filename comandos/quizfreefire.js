// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Quantos jogadores caem no mapa em uma partida clássica de Free Fire?",["30","50","100","120"],1,"São 50 jogadores por partida no Battle Royale."],["Como se chama a área segura que diminui com o tempo?",["Zona vermelha","Zona segura / safe zone","Círculo de fogo","Área VIP"],1,"Quem fica fora da zona segura perde vida."],["Qual personagem tem a habilidade de correr mais rápido, muito usado no início?",["Kelly","Alok","Chrono","Hayato"],0,"Kelly aumenta a velocidade de corrida."],["O que o kit médico faz?",["Aumenta dano","Restaura HP","Dá velocidade","Revive aliado"],1,"O kit médico restaura vida ao longo de alguns segundos."],["Qual é o nome do modo 4 contra 4 de rodadas?",["Battle Royale","Contra Squad (CS)","Lobo Solitário","Purgatório"],1,"No Contra Squad, vence quem ganhar as rodadas."],["Qual arma é uma escopeta famosa de dois tiros?",["MP40","M1887","AK47","AWM"],1,"A M1887 é a escopeta de dois tiros de alto dano."],["O que significa “capa” no Free Fire?",["Capacete","Tiro na cabeça (headshot)","Colete","Mochila"],1,"“Dar capa” é acertar tiro na cabeça."],["Qual personagem cria uma parede de gelo com habilidade ativa?",["Alok","Skyler","K","Moco"],1,"Skyler destrói e reforça paredes de gelo (gloo)."],["Qual item protege o jogador criando uma barreira?",["Parede de gelo (gloo)","Granada","Mina","Cogumelo"],0,"A parede de gelo é essencial nas trocas de tiro."],["Qual mapa clássico tem a região de Clock Tower?",["Purgatório","Bermuda","Kalahari","Alpine"],1,"Bermuda é o mapa original do jogo."],["O que acontece quando você é o último vivo?",["Game over","Booyah!","Empate","Reinicia"],1,"“Booyah!” é a tela de vitória do Free Fire."],["Qual fuzil de precisão é famoso pelo dano altíssimo?",["Kar98","AWM","M82B","Todas as anteriores"],3,"Kar98, AWM e M82B são snipers de alto dano."]];
const TITULO="QUIZ FREE FIRE";
const EMOJI="🔥";
const COMANDO="quizfreefire";
const estado=new Map();
module.exports={name:'quizfreefire',aliases:[],description:"Quiz sobre Free Fire",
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
