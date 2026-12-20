// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('a o e de da do das dos em no na nos nas um uma uns umas para por com sem que se ao aos as os é foi ser são como mais mas ou quando muito já eu você ele ela isso esse essa este esta meu minha seu sua pelo pela pelos pelas sobre entre depois antes também só lhe lhes nem era foram sendo ter têm há'.split(' '));
module.exports={name:'resumotexto',aliases:[],description:'Resume texto longo pegando as frases-chave',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$resumotexto cole aqui um texto com varias frases.');
const frases=t.split(/(?<=[.!?…])\s+/).map(s=>s.trim()).filter(s=>s.length>15);
if(frases.length<3) return responder(sock,jid,msg,'Manda um texto com pelo menos 3 frases pra eu resumir.');
const freq={}; norm(t).split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w)).forEach(w=>freq[w]=(freq[w]||0)+1);
const pontuadas=frases.map((f,i)=>({f,i,p:norm(f).split(/[^a-z0-9]+/).reduce((a,w)=>a+(freq[w]||0),0)/Math.max(1,f.split(/\s+/).length)}));
const escolhidas=pontuadas.sort((a,b)=>b.p-a.p).slice(0,3).sort((a,b)=>a.i-b.i).map(x=>x.f);
return responder(sock,jid,msg,'📝 *RESUMO* (frases-chave do próprio texto)\n\n'+escolhidas.join(' '));
 } };
