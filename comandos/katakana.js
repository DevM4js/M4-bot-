// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'katakana',aliases:[],description:'Tabela básica de katakana (japonês)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇯🇵 *KATAKANA BÁSICO*\n\nア a · イ i · ウ u · エ e · オ o\nカ ka · キ ki · ク ku · ケ ke · コ ko\nサ sa · シ shi · ス su · セ se · ソ so\nタ ta · チ chi · ツ tsu · テ te · ト to\nナ na · ニ ni · ヌ nu · ネ ne · ノ no\nハ ha · ヒ hi · フ fu · ヘ he · ホ ho\nマ ma · ミ mi · ム mu · メ me · モ mo\nヤ ya · ユ yu · ヨ yo\nラ ra · リ ri · ル ru · レ re · ロ ro\nワ wa · ヲ wo · ン n\n\n_Katakana escreve palavras estrangeiras: コーヒー (kōhī = café)._');
 } };
