// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('a o e de da do das dos em no na nos nas um uma uns umas para por com sem que se ao aos as os é foi ser são como mais mas ou quando muito já eu você ele ela isso esse essa este esta meu minha seu sua pelo pela pelos pelas sobre entre depois antes também só lhe lhes nem era foram sendo ter têm há'.split(' '));
module.exports={name:'frequenciapalavras',aliases:[],description:'Palavras que mais se repetem no texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$frequenciapalavras cole o texto aqui');
const freq={}; norm(t).split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w)).forEach(w=>freq[w]=(freq[w]||0)+1);
const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
if(!top.length) return responder(sock,jid,msg,'Não achei palavra de conteúdo (só palavrinhas de ligação).');
return responder(sock,jid,msg,'📊 *PALAVRAS MAIS REPETIDAS*\n\n'+top.map((e,i)=>(i+1)+'. '+e[0]+' — '+e[1]+'x').join('\n'));
 } };
