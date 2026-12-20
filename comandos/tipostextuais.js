// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'tipostextuais',aliases:[],description:'Tipos textuais: narrativo, descritivo, dissertativo...',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'📚 *TIPOS TEXTUAIS*\n\n*Narrativo*: conta história (personagem, tempo, espaço, enredo) — conto, romance, notícia\n*Descritivo*: detalha características — retrato de lugar/pessoa\n*Dissertativo-argumentativo*: defende tese com argumentos — redação do ENEM\n*Expositivo*: explica/informa sem opinar — verbete, aula\n*Injuntivo*: orienta a fazer — receita, manual, regra de jogo\n_Gênero é o formato (carta, meme, crônica); tipo é a estrutura predominante._');
 } };
