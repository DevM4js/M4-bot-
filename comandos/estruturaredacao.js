// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'estruturaredacao',aliases:[],description:'Estrutura da redação dissertativa (ENEM)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'📝 *ESTRUTURA DA REDAÇÃO*\n\n*Introdução*: apresente o tema + sua tese (opinião) em 1 frase clara.\n*Desenvolvimento 1*: argumento 1 + exemplo/dado que prove.\n*Desenvolvimento 2*: argumento 2 (diferente do 1) + prova.\n*Conclusão*: retome a tese + proposta de intervenção: quem faz, o quê, como, pra quê (e detalhamento).\n_ENEM: 5 competências — norma culta, tema/tese, argumentação, coesão e proposta respeitando direitos humanos._');
 } };
