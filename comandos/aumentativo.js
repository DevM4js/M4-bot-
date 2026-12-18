// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const EX={casa:'casarão',homem:'homenzarrão',mulher:'mulherão',boca:'bocarra',pe:'pezão',nariz:'narigão',olho:'olhão',cachorro:'cachorrão',gato:'gatão',livro:'livrão',carro:'carrão',barco:'barcão',porta:'portão',janela:'janelão',chapeu:'chapelão',corpo:'corpanzil',cabeca:'cabeção',mao:'manzorra',voz:'vozeirão',chuva:'chuvarada',festa:'festão',bola:'bolão',dedo:'dedão',rato:'ratão',barba:'barbão',cabelo:'cabelão',sapato:'sapatão',mesa:'mesão',copo:'copão',faca:'facão'};
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
module.exports={name:'aumentativo',aliases:['aumentativos'],description:'Aumentativo da palavra: $aumentativo casa',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const p=(args||[]).join(' ').trim().toLowerCase();
 if(!p) return responder(sock,jid,msg,'🐘 *AUMENTATIVO*\n━━━━━━━━━━━━━━━\n\nUse: *$aumentativo casa*\nEx.: $aumentativo homem • $aumentativo boca');
 let r=EX[norm(p)], nota='forma consagrada pelo uso';
 if(!r){
   if(/[aeo]$/.test(p)){ r=p.slice(0,-1)+'ão'; nota='regra geral: troca a vogal final por -ão'; }
   else if(/ão$/.test(p)){ r=p; nota='já termina em -ão (provavelmente já é aumentativo)'; }
   else { r=p+'ão'; nota='regra geral: acrescenta -ão'; }
 }
 const fem=/a$/.test(p)&&!EX[norm(p)];
 await responder(sock,jid,msg,'🐘 *AUMENTATIVO*\n━━━━━━━━━━━━━━━\n\n• *'+p+'* → *'+r+'*'+(fem?'\n• feminino também pode ser *'+p.slice(0,-1)+'ona*':'')+'\n\n💡 '+nota+'.\n\n━━━━━━━━━━━━━━━\nExemplos famosos: casa→casarão, boca→bocarra, homem→homenzarrão, mão→manzorra.');
}};
