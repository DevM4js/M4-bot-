// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'saoanagramas',aliases:[],description:'Verifica se duas palavras são anagramas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$saoanagramas amor roma');
const p=t.split(/\s+/).filter(Boolean);
if(p.length!==2) return responder(sock,jid,msg,'📌 Manda duas palavras. Ex.: $saoanagramas amor roma');
const chave=w=>norm(w).replace(/[^a-z]/g,'').split('').sort().join('');
const sim=chave(p[0])===chave(p[1])&&norm(p[0])!==norm(p[1]);
return responder(sock,jid,msg,sim?('✅ *'+p[0]+'* e *'+p[1]+'* são anagramas (mesmas letras, outra ordem)!'):('❌ *'+p[0]+'* e *'+p[1]+'* não são anagramas.'));
 } };
