// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'profissoesemingles',aliases:[],description:'Vocabulário de profissões em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *PROFISSÕES EM INGLÊS*\n\n• professor = teacher\n• médico = doctor\n• enfermeiro = nurse\n• policial = police officer\n• bombeiro = firefighter\n• motorista = driver\n• cozinheiro = cook/chef\n• vendedor = seller\n• engenheiro = engineer\n• advogado = lawyer\n• artista = artist\n• jogador = player\n• programador = programmer\n• fazendeiro = farmer');
 } };
