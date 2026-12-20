// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'figuraslinguagem',aliases:[],description:'Figuras de linguagem com exemplos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🎭 *FIGURAS DE LINGUAGEM*\n\n*Metáfora*: comparação direta — Ele é um leão.\n*Comparação*: com "como" — Forte como um leão.\n*Hipérbole*: exagero — Morri de rir.\n*Ironia*: dizer o contrário — Que ótimo, perdi o ônibus!\n*Personificação*: dar vida ao inanimado — O vento sussurrava.\n*Eufemismo*: suavizar — Ele partiu (morreu).\n*Antítese*: ideias opostas — chorar de alegria.\n*Aliteração*: repetir som — O rato roeu a roupa.');
 } };
