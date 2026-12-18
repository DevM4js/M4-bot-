// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const ativo={};const recorde={};
module.exports={name:'palavragrande',aliases:[],description:'Desafio: a maior palavra começando com a letra sorteada',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(!resp.startsWith(a.letra.toLowerCase())||resp.includes(' ')){await responder(sock,jid,msg,'❌ Uma palavra só, começando com *'+a.letra+'*!');return;}
   const pts=resp.length*2;const novoRecorde=!recorde[jid]||resp.length>recorde[jid];
   if(novoRecorde)recorde[jid]=resp.length;delete ativo[jid];
   const nivel=resp.length>=12?'🏆 LENDÁRIO!':resp.length>=9?'🔥 Excelente!':resp.length>=6?'👍 Boa!':'💪 Dá pra maior!';
   await responder(sock,jid,msg,nivel+' *'+args.join(' ')+'* tem *'+resp.length+' letras* = *'+pts+' pontos*\n━━━━━━━━━━━━━━━\n'+(novoRecorde?'🎉 Novo recorde do grupo!\n':'Recorde do grupo: '+recorde[jid]+' letras\n')+'👉 Manda *$palavragrande* pra nova letra!');
   return;}
  const letra='ABCDEFGHIJLMNOPRSTUV'[Math.floor(Math.random()*21)];ativo[jid]={letra};
  await responder(sock,jid,msg,'📏 *PALAVRA GRANDE*\n━━━━━━━━━━━━━━━\n\n🔠 Letra sorteada: *'+letra+'*\n\nQual a MAIOR palavra que você sabe começando com *'+letra+'*?\n✍️ *$palavragrande <palavra>*'+(recorde[jid]?'\n🏆 Recorde do grupo: '+recorde[jid]+' letras':''));
 }};
