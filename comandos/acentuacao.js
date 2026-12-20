// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'acentuacao',aliases:[],description:'Regras de acentuação resumidas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *ACENTUAÇÃO*\n\n*Oxítonas* (última forte) acentua se terminam em a, e, o, em, ens: café, jacaré, também, parabéns.\n*Paroxítonas* (penúltima forte) acentua se NÃO terminam em a, e, o, em, ens: fácil, táxi, álbum, lápis.\n*Proparoxítonas* (antepenúltima forte): TODAS acentuadas: médico, lâmpada, ônibus.\n*Hiato* com i/u sozinhos na sílaba: saída, baú, saúde (mas não após ditongo: feiura, sem acento).\n*Ditongos abertos* éi, éu, ói: papéis, céu, herói.\n_Não existe mais trema nem acento em ideia/assembleia (ditongo aberto em paroxítona)._');
 } };
