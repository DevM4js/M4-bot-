// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const FAMOSOS=['arara','ovo','osso','radar','reviver','socos','salas','esse','ama','ana','reger','mirim','saias','ata','ele','oco','aia','ralar','rodador','matam'];
let ultimo=-1;
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');}
module.exports={name:'palindromo',aliases:['palindromos'],description:'Verifica e gera palíndromos: $palindromo arara',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const entrada=(args||[]).join(' ').trim();
 if(!entrada){
   let i; do{i=Math.floor(Math.random()*FAMOSOS.length);}while(i===ultimo); ultimo=i;
   const p=FAMOSOS[i];
   return responder(sock,jid,msg,'🪞 *PALÍNDROMO*\n━━━━━━━━━━━━━━━\n\nPalavra sorteada: *'+p+'*\nLendo de trás pra frente: *'+p.split('').reverse().join('')+'* ✅\n\nPalíndromo é a palavra/frase que se lê igual nos dois sentidos.\n\n━━━━━━━━━━━━━━━\nTeste a sua: *$palindromo socorram me subi no onibus em marrocos*');
 }
 const limpo=norm(entrada); const invertido=limpo.split('').reverse().join('');
 const eh=limpo.length>1&&limpo===invertido;
 await responder(sock,jid,msg,'🪞 *PALÍNDROMO*\n━━━━━━━━━━━━━━━\n\nVocê mandou: *'+entrada+'*\nSem espaços/acentos: *'+limpo+'*\nDe trás pra frente: *'+invertido+'*\n\n'+(eh?'✅ *É palíndromo!* Lê igual nos dois sentidos. 🎉':'❌ *Não é palíndromo.* Os sentidos são diferentes.')+'\n\n━━━━━━━━━━━━━━━\nFamosos: arara, ovo, radar, reviver, socos, rodador.');
}};
