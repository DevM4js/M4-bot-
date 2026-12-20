// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'femininosespeciais',aliases:[],description:'Femininos que mudam a palavra inteira',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *FEMININOS ESPECIAIS*\n\nator → atriz · embaixador → embaixatriz\nherói → heroína · rei → rainha\ncavalo → égua · boi → vaca\nhomem → mulher · pai → mãe\ngenro → nora · frade → freira\npoeta → poetisa · profeta → profetisa\nabade → abadessa · conde → condessa\n_E os comuns de dois gêneros: o/a artista, o/a estudante, o/a cliente._');
 } };
