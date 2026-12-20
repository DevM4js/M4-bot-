// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('a o e de da do das dos em no na nos nas um uma uns umas para por com sem que se ao aos as os é foi ser são como mais mas ou quando muito já eu você ele ela isso esse essa este esta meu minha seu sua pelo pela pelos pelas sobre entre depois antes também só lhe lhes nem era foram sendo ter têm há'.split(' '));
module.exports={name:'palavraschave',aliases:[],description:'Palavras-chave de um texto (pra tag/resumo)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$palavraschave cole o texto aqui');
const freq={}; norm(t).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w)).forEach(w=>freq[w]=(freq[w]||0)+1);
const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,8);
if(!top.length) return responder(sock,jid,msg,'Texto curto demais pra tirar palavras-chave.');
return responder(sock,jid,msg,'🔑 *PALAVRAS-CHAVE*\n\n'+top.map(e=>'#'+e[0]).join(' '));
 } };
