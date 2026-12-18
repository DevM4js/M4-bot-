// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const EX={casa:'casinha',cachorro:'cachorrinho',gato:'gatinho',livro:'livrinho',cafe:'cafezinho',pe:'pezinho',mao:'mãozinha',flor:'florzinha',sol:'solzinho',chuva:'chuvinha',bolo:'bolinho',carro:'carrinho',bola:'bolinha',menino:'menininho',menina:'menininha',pao:'pãozinho',coracao:'coraçãozinho',peixe:'peixinho',copo:'copinho',mesa:'mesinha',porta:'portinha',janela:'janelinha',barco:'barquinho',chapeu:'chapeuzinho',amor:'amorzinho',beijo:'beijinho',abraco:'abracinho',boca:'boquinha',olho:'olhinho',dedo:'dedinho'};
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
module.exports={name:'diminutivo',aliases:['diminutivos'],description:'Diminutivo da palavra: $diminutivo casa',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const p=(args||[]).join(' ').trim().toLowerCase();
 if(!p) return responder(sock,jid,msg,'🐜 *DIMINUTIVO*\n━━━━━━━━━━━━━━━\n\nUse: *$diminutivo casa*\nEx.: $diminutivo café • $diminutivo coração');
 let r=EX[norm(p)], nota='forma consagrada pelo uso';
 if(!r){
   if(/ão$/.test(p)){ r=p.replace(/ão$/,'ãozinho'); nota='-ão vira -ãozinho'; }
   else if(/a$/.test(p)){ r=p.slice(0,-1)+'inha'; nota='feminino: -inha'; }
   else if(/o$/.test(p)){ r=p.slice(0,-1)+'inho'; nota='masculino: -inho'; }
   else if(/e$/.test(p)){ r=p.slice(0,-1)+'inho'; nota='troca -e por -inho'; }
   else { r=p+'zinho'; nota='acrescenta -zinho'; }
 }
 await responder(sock,jid,msg,'🐜 *DIMINUTIVO*\n━━━━━━━━━━━━━━━\n\n• *'+p+'* → *'+r+'*\n\n💡 '+nota+'.\nO diminutivo também expressa carinho: cafezinho, amorzinho, beijinho. ❤️');
}};
