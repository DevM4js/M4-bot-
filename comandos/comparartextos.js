// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('a o e de da do das dos em no na nos nas um uma uns umas para por com sem que se ao aos as os é foi ser são como mais mas ou quando muito já eu você ele ela isso esse essa este esta meu minha seu sua pelo pela pelos pelas sobre entre depois antes também só lhe lhes nem era foram sendo ter têm há'.split(' '));
module.exports={name:'comparartextos',aliases:[],description:'Compara dois textos: semelhança e palavras comuns',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$comparartextos texto um | texto dois');
const partes=t.split('|').map(s=>s.trim());
if(partes.length!==2||!partes[0]||!partes[1]) return responder(sock,jid,msg,'📌 Separe os dois textos com |\nEx.: $comparartextos o gato dorme | o gato corre');
const conj=s=>new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w)));
const A=conj(partes[0]),B=conj(partes[1]);
const comuns=[...A].filter(w=>B.has(w)); const uniao=new Set([...A,...B]).size;
const pct=uniao?Math.round(comuns.length/uniao*100):0;
return responder(sock,jid,msg,'🔍 *COMPARAÇÃO*\n\n📊 Semelhança de palavras: *'+pct+'%*\n🤝 Em comum: '+(comuns.join(', ')||'nenhuma')+'\n1️⃣ Só no primeiro: '+([...A].filter(w=>!B.has(w)).join(', ')||'—')+'\n2️⃣ Só no segundo: '+([...B].filter(w=>!A.has(w)).join(', ')||'—'));
 } };
