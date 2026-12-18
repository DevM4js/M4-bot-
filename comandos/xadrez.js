// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'xadrez',aliases:[],description:"Desafio de xadrez: mate em 1",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const desafios=[
  ['Rei branco em g6, Dama branca em f7, Rei preto em h8. Brancas jogam e dão mate em 1. Qual lance?','Dg7','A dama vai para g7, protegida pelo rei em g6: mate!'],
  ['Torre branca em a7, Rei branco em f6, Rei preto em g8, peões pretos em f7, g7 e h7. Mate em 1?','Ta8','Ta8# — a torre domina a oitava fileira e o rei preto está preso pelos próprios peões.'],
  ['Rei branco em g6, peão branco em f7, Rei preto em h8. Mate em 1 promovendo o peão. Qual lance?','f8','f8=D# (ou f8=T#) — o peão promove e dá mate na oitava fileira, com o rei branco cobrindo as fugas.'],
  ['Torre branca em h1, Rei preto em g8, peões pretos em f7, g7 e h7, Rei branco em g6. Mate em 1?','Th8','Th8# — a torre dá mate na oitava fileira, o rei está preso pelos próprios peões.'],
  ['Bispo branco em c4, Dama branca em h5, Rei preto em e8, peão preto em f7. Mate em 1?','Dxf7','Dxf7# é o famoso Mate do Pastor!'],
  ['Cavalo branco em e5, Rei preto em h8, Torre preta em g8, peões pretos em g7 e h7. Mate em 1?','Cf7','Cf7# — é o mate sufocado: o rei preto está cercado pelas próprias peças e ninguém captura o cavalo.'],
  ['Rei branco em b6, Dama branca em c7, Rei preto em a8. Mate em 1?','Db7','Db7# — dama protegida pelo rei, sem fuga para o rei preto.'],
  ['Dama branca em g5, Rei branco em f6, Rei preto em h8, peões pretos em g7 e h7. Mate em 1?','Dxg7','Dxg7# — a dama captura o peão protegida pelo rei em f6 e o rei preto fica sem fuga.']];
 const arg=(args.join('')||'').replace(/[#+\s]/g,'');
 if(!estado.has(jid)||!arg||arg.toLowerCase()==='novo'){
  const d=desafios[Math.floor(Math.random()*desafios.length)];estado.set(jid,d);
  return responder(sock,jid,msg,'♟️ *XADREZ — MATE EM 1*\n━━━━━━━━━━━━━━━\n🧩 '+d[0]+'\n\n👉 Responda o lance: *$xadrez Dg7* (peça + casa, ex.: Th8, Dxf7)\n💡 D= dama, T= torre, C= cavalo, B= bispo, R= rei');}
 const d=estado.get(jid);
 if(arg.toLowerCase()==='desistir'){estado.delete(jid);
  return responder(sock,jid,msg,'♟️ *XADREZ — MATE EM 1*\n━━━━━━━━━━━━━━━\n🏳️ O lance era *'+d[1]+'#*\n💡 '+d[2]+'\n▶️ Novo desafio: *$xadrez*');}
 const norm=s=>s.toLowerCase().replace(/x/g,'');
 if(norm(arg)===norm(d[1])){estado.delete(jid);
  return responder(sock,jid,msg,'♟️ *XADREZ — MATE EM 1*\n━━━━━━━━━━━━━━━\n✅ *Xeque-mate, '+nome+'!* O lance era *'+d[1]+'#*\n💡 '+d[2]+'\n▶️ Novo desafio: *$xadrez*');}
 return responder(sock,jid,msg,'❌ Não é esse lance, '+nome+'. Pense de novo!\n🧩 '+d[0]+'\n👉 Tente: *$xadrez <lance>* ou desista com *$xadrez desistir*');
} };
