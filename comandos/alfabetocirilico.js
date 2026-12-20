// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'alfabetocirilico',aliases:[],description:'Alfabeto cirílico (russo) com sons',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇷🇺 *ALFABETO CIRÍLICO (RUSSO)*\n\nА a · Б b · В v · Г g · Д d · Е ye/e · Ё yo\nЖ zh · З z · И i · Й i curto · К k · Л l · М m\nН n · О o · П p · Р r · С s · Т t · У u\nФ f · Х kh · Ц ts · Ч tch · Ш ch · Щ chtch\nЪ sinal duro · Ы i gutural · Ь sinal brando\nЭ e · Ю yu · Я ya\n\n_Cuidado: В = V, Н = N, Р = R, С = S, У = U, Х = KH._');
 } };
