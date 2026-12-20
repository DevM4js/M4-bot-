// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'classesgramaticais',aliases:[],description:'As 10 classes gramaticais com exemplo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *CLASSES GRAMATICAIS*\n\n*Substantivo*: nomeia (casa, amor, Brasil)\n*Artigo*: define (o, a, um, uma)\n*Adjetivo*: caracteriza (bonito, grande)\n*Numeral*: quantifica/ordena (dois, primeiro)\n*Pronome*: substitui/acompanha (eu, esse, meu)\n*Verbo*: ação/estado (correr, ser, estar)\n*Advérbio*: modifica verbo/adjetivo (ontem, muito, bem)\n*Preposição*: liga termos (de, em, para, com)\n*Conjunção*: liga orações (e, mas, porque)\n*Interjeição*: emoção (opa!, ai!, ufa!)');
 } };
