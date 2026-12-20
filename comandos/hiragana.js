// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'hiragana',aliases:[],description:'Tabela básica de hiragana (japonês)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇯🇵 *HIRAGANA BÁSICO*\n\nあ a · い i · う u · え e · お o\nか ka · き ki · く ku · け ke · こ ko\nさ sa · し shi · す su · せ se · そ so\nた ta · ち chi · つ tsu · て te · と to\nな na · に ni · ぬ nu · ね ne · の no\nは ha · ひ hi · ふ fu · へ he · ほ ho\nま ma · み mi · む mu · め me · も mo\nや ya · ゆ yu · よ yo\nら ra · り ri · る ru · れ re · ろ ro\nわ wa · を wo · ん n\n\n_Hiragana escreve palavras japonesas de origem nativa e partículas._');
 } };
