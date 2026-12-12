// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config = require('../config');
const vida = require('../utils/vida');
const nv = require('../utils/nivel');
const { idDoRemetente, digitosDe } = require('../utils/identidade');
const { ehDono, ehDonoEnv, patenteDono, numeroValido } = require('../utils/grupo');
const { isPremium, isVipGp } = require('../utils/premium');
// Diagnostico: mostra como o bot enxerga quem mandou o comando.
// Ajuda a descobrir .env sem numero do dono, identidade via LID
// e VIP que nao reconhece. So mostra dados do proprio remetente.
module.exports = { name:'meustatus', aliases:['meuvip'], description:'Como o bot te enxerga',
 async run(sock,msg){
  const id=idDoRemetente(msg,sock);
  const numero=id?digitosDe(id):'não identificado';
  const tipoId=id?(id.endsWith('@lid')?' (via LID)':''):'';
  const dono=ehDono(msg,sock);
  const donoEnv=ehDonoEnv(sock,msg);
  const chat=msg.key.remoteJid;
  const vipGlobal=!!(id&&isPremium(id));
  const vipGp=!!(id&&chat&&chat.endsWith('@g.us')&&isVipGp(chat,id));
  const esp=patenteDono(sock,msg);
  const n=id?nv.get(id):{rank:nv.rankDe(1),level:1};
  const patente=esp?esp.emoji+' '+esp.nome+' Lv.'+esp.level:n.rank.emoji+' '+n.rank.nome+' Lv.'+n.level;
  const envOk=!!numeroValido(config.ownerNumber);
  const linhas=[
    '🪪 *SEU STATUS NO BOT*',
    vida.SEP,
    '📱 Número: '+numero+tipoId,
    '👑 Dono: '+(dono?'SIM ✅':'NÃO ❌')+(dono&&!donoEnv?' (pelo aparelho/$adddono)':''),
    '💎 VIP BOT (todos os grupos): '+(vipGlobal||dono?'SIM ✅':'NÃO ❌'),
    '🏠 VIP GP (só neste grupo): '+(vipGp||dono?'SIM ✅':'NÃO ❌'),
    '⚡ Patente: '+patente,
    vida.SEP,
  ];
  if(!envOk) linhas.push('⚠️ O número do dono NÃO está configurado no .env (OWNER_NUMBER). Sem ele, o bot não reconhece o dono pelo número pessoal — só pelo aparelho do bot.');
  else if(!dono) linhas.push('ℹ️ Número do dono está configurado no .env, mas o seu número não bateu com ele.');
  await responder(sock,msg.key.remoteJid,msg,linhas.join('\n'));
 } };
