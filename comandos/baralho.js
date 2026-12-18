// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'baralho',aliases:[],description:"Tire 5 cartas e veja a força da sua mão de pôquer",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const valores=['2','3','4','5','6','7','8','9','10','J','Q','K','A'],naipes=['♠️','♥️','♦️','♣️'];
 const baralho=[];for(let v=0;v<13;v++)for(let n=0;n<4;n++)baralho.push({v,n});
 for(let i=baralho.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[baralho[i],baralho[k]]=[baralho[k],baralho[i]];}
 const mao=baralho.slice(0,5).sort((a,b)=>a.v-b.v);
 const contagem={};for(const c of mao)contagem[c.v]=(contagem[c.v]||0)+1;
 const grupos=Object.values(contagem).sort((a,b)=>b-a);
 const flush=mao.every(c=>c.n===mao[0].n);
 const vs=mao.map(c=>c.v);
 const straight=(vs[4]-vs[0]===4&&new Set(vs).size===5)||JSON.stringify(vs)==='[0,1,2,3,12]';
 let nomeMao,forca;
 if(straight&&flush&&vs[0]===8){nomeMao='👑 ROYAL FLUSH! A mão perfeita!';forca=10;}
 else if(straight&&flush){nomeMao='🌟 Straight Flush';forca=9;}
 else if(grupos[0]===4){nomeMao='🔥 Quadra';forca=8;}
 else if(grupos[0]===3&&grupos[1]===2){nomeMao='🏠 Full House';forca=7;}
 else if(flush){nomeMao='💧 Flush (todas do mesmo naipe)';forca=6;}
 else if(straight){nomeMao='📈 Sequência (Straight)';forca=5;}
 else if(grupos[0]===3){nomeMao='🎯 Trinca';forca=4;}
 else if(grupos[0]===2&&grupos[1]===2){nomeMao='✌️ Dois Pares';forca=3;}
 else if(grupos[0]===2){nomeMao='👆 Um Par';forca=2;}
 else{nomeMao='😐 Carta Alta: '+valores[vs[4]];forca=1;}
 const estrelas='⭐'.repeat(forca)+'☆'.repeat(10-forca);
 return responder(sock,jid,msg,'🃏 *BARALHO — SUA MÃO*\n━━━━━━━━━━━━━━━\n👤 '+nome+', suas 5 cartas:\n🎴 '+mao.map(c=>'*'+valores[c.v]+naipes[c.n]+'*').join('  ')+'\n━━━━━━━━━━━━━━━\n🏅 Mão: *'+nomeMao+'*\n💪 Força: '+estrelas+' ('+forca+'/10)\n🔁 Tirar outra mão: *$baralho*');
} };
