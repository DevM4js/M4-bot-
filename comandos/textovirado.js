// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const MAPA={a:'ɐ',b:'q',c:'ɔ',d:'p',e:'ǝ',f:'ɟ',g:'ƃ',h:'ɥ',i:'ı',j:'ɾ',k:'ʞ',l:'l',m:'ɯ',n:'u',o:'o',p:'d',q:'b',r:'ɹ',s:'s',t:'ʇ',u:'n',v:'ʌ',w:'ʍ',x:'x',y:'ʎ',z:'z',A:'∀',B:'ᙠ',C:'Ɔ',D:'ᗡ',E:'Ǝ',F:'Ⅎ',G:'פ',H:'H',I:'I',J:'ſ',K:'ʞ',L:'˥',M:'W',N:'N',O:'O',P:'Ԁ',Q:'Ό',R:'ᴚ',S:'S',T:'⊥',U:'∩',V:'Λ',W:'M',X:'X',Y:'⅄',Z:'Z','1':'Ɩ','2':'ᄅ','3':'Ɛ','4':'ㄣ','5':'Ƽ','6':'9','7':'ㄥ','8':'8','9':'6','0':'0','?':'¿','!':'¡','.':'˙',',':'\'','(' :')',')':'('};
module.exports={name:'textovirado',aliases:[],description:'Vira o texto de cabeça pra baixo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🙃 *TEXTO VIRADO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$textovirado oi gente'); return; }
  const out=t.split('').reverse().map(c=>MAPA[c]||c).join('');
  await responder(sock,jid,msg,'🙃 *DE CABEÇA PRA BAIXO*\n━━━━━━━━━━━━━━━\n'+out); } };
