// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'phrasalverbs',aliases:[],description:'Phrasal verbs do inglês que caem em prova/conversa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *PHRASAL VERBS*\n\ngive up = desistir\nlook for = procurar\nlook after = cuidar de\nturn on/off = ligar/desligar\nput on = vestir\ntake off = tirar (roupa) / decolar\nget up = levantar (da cama)\nwake up = acordar\nfind out = descobrir\nrun out of = ficar sem\ncome back = voltar\ngo out = sair\npick up = pegar/buscar alguém\nbring up = mencionar / criar (filho)\nset up = montar/configurar\nbreak down = quebrar (carro) / desabar');
 } };
