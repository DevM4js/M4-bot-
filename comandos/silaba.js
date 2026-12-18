// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'silaba',aliases:[],description:"Monte uma palavra com a sílaba sorteada",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const silabas=['ca','ma','pa','ta','ba','ra','sa','la','fa','ga','co','mo','po','to','bo','ro','so','lo','fo','go','que','cha','lha','nha','bra','pra','tra','gra','fra','pla','cla','flo','glo','pre','tre','cre','dre','mi','ni','pi','ti','bi','ri','si','li','fi','gi','cu','mu','pu','tu','bu','ru','su','lu','fu','gu'];
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const arg=norm(args[0]||'');
 if(!estado.has(jid)||!arg||arg==='novo'){
  const s=silabas[Math.floor(Math.random()*silabas.length)];
  estado.set(jid,{s,usadas:new Set(),pontos:0});
  return responder(sock,jid,msg,'🔤 *JOGO DA SÍLABA*\n━━━━━━━━━━━━━━━\n🎲 A sílaba sorteada é: *'+s.toUpperCase()+'*\n👉 Monte uma palavra que contenha essa sílaba: *$silaba palavra*\n💡 Exemplo: sílaba CA → *$silaba casa*\n⭐ Palavras maiores valem mais pontos!');}
 const j=estado.get(jid);
 if(!/^[a-z]+$/.test(arg)||arg.length<3)return responder(sock,jid,msg,'⚠️ Envie uma palavra válida com pelo menos 3 letras: *$silaba palavra*');
 if(!arg.includes(j.s))return responder(sock,jid,msg,'❌ *'+arg+'* não contém a sílaba *'+j.s.toUpperCase()+'*! Tente outra palavra.');
 if(j.usadas.has(arg))return responder(sock,jid,msg,'⚠️ *'+arg+'* já foi usada! Pense em outra com *'+j.s.toUpperCase()+'*.');
 j.usadas.add(arg);const pontos=arg.length*10;j.pontos+=pontos;
 const nova=silabas[Math.floor(Math.random()*silabas.length)];j.s=nova;
 return responder(sock,jid,msg,'🔤 *JOGO DA SÍLABA*\n━━━━━━━━━━━━━━━\n✅ *'+arg+'* valeu *'+pontos+' pontos*, '+nome+'!\n🏦 Total do grupo: *'+j.pontos+' pontos* ('+j.usadas.size+' palavra(s))\n🎲 Nova sílaba: *'+nova.toUpperCase()+'*\n👉 Monte outra: *$silaba palavra*');
} };
