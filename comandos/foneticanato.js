// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'foneticanato',aliases:[],description:'Soletra no alfabeto fonético da OTAN (Alfa, Bravo...)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$foneticanato M4');
const NATO={a:'Alfa',b:'Bravo',c:'Charlie',d:'Delta',e:'Echo',f:'Foxtrot',g:'Golf',h:'Hotel',i:'India',j:'Juliett',k:'Kilo',l:'Lima',m:'Mike',n:'November',o:'Oscar',p:'Papa',q:'Quebec',r:'Romeo',s:'Sierra',t:'Tango',u:'Uniform',v:'Victor',w:'Whiskey',x:'X-ray',y:'Yankee',z:'Zulu','0':'Zero','1':'Um','2':'Dois','3':'Três','4':'Quatro','5':'Cinco','6':'Seis','7':'Sete','8':'Oito','9':'Nove'};
const out=[...norm(t)].map(c=>NATO[c]||(c===' '?'/':c)).join(' · ');
return responder(sock,jid,msg,'📻 *ALFABETO OTAN*\n\n'+out);
 } };
