// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'desmorse',aliases:[],description:'Código Morse de volta pra texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$desmorse ... --- ...');
const INV={'.-':'A','-...':'B','-.-.':'C','-..':'D','.':'E','..-.':'F','--.':'G','....':'H','..':'I','.---':'J','-.-':'K','.-..':'L','--':'M','-.':'N','---':'O','.--.':'P','--.-':'Q','.-.':'R','...':'S','-':'T','..-':'U','...-':'V','.--':'W','-..-':'X','-.--':'Y','--..':'Z','-----':'0','.----':'1','..---':'2','...--':'3','....-':'4','.....':'5','-....':'6','--...':'7','---..':'8','----.':'9'};
const palavras=t.split(/\s*\/\s*/).map(p=>p.trim().split(/\s+/).filter(Boolean).map(g=>INV[g]||'�').join(''));
return responder(sock,jid,msg,'📡 '+palavras.join(' ')+'\n\n_Letras separadas por espaço, palavras por /._');
 } };
