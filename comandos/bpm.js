// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const GENEROS={'funk':[120,140,'Funk carioca / mandelão'],'sertanejo':[90,130,'Sertanejo universitário (modão é mais lento: 70-90)'],'forro':[120,160,'Forró pé-de-serra e eletrônico'],'samba':[90,110,'Samba e pagode'],'bossa nova':[60,90,'Bossa nova suave'],'rock':[110,140,'Rock clássico'],'pop':[100,130,'Pop radiofônico'],'hip hop':[80,100,'Hip-hop / rap'],'trap':[130,150,'Trap (contagem dobrada; metade = 65-75)'],'eletronica':[120,130,'House / EDM'],'techno':[125,135,'Techno'],'drum and bass':[170,180,'Drum and bass'],'reggae':[70,90,'Reggae'],'axe':[130,150,'Axé music'],'mpb':[70,110,'MPB variada'],'balada':[60,80,'Balada romântica'],'valsa':[84,96,'Valsa (3/4)'],'marcha':[110,120,'Marcha / frevo'],'frevo':[140,160,'Frevo pernambucano'],'kpop':[110,130,'K-pop dançante']};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
module.exports={name:'bpm',aliases:['andamento'],description:'BPM ideal por gênero / cálculo: $bpm funk',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const txt=norm((args||[]).join(' '));
 const num=parseInt(txt);
 if(num>0){
   const ms=Math.round(60000/num);
   return responder(sock,jid,msg,'🥁 *BPM: '+num+'*\n━━━━━━━━━━━━━━━\n\n⏱️ Cada batida dura *'+ms+' ms*\n🎵 Compasso 4/4: *'+(ms*4/1000).toFixed(2).replace('.',',')+' s*\n🎧 Delay de eco (1/4): '+ms+' ms • (1/8): '+Math.round(ms/2)+' ms • (1/16): '+Math.round(ms/4)+' ms\n\n💡 Use *$metronomo '+num+'* pra ver as batidas.');
 }
 const g=GENEROS[txt];
 if(!g) return responder(sock,jid,msg,'🥁 *BPM POR GÊNERO*\n━━━━━━━━━━━━━━━\n\nUse: *$bpm funk* ou *$bpm 128* (cálculo)\n\nGêneros: '+Object.keys(GENEROS).join(', '));
 await responder(sock,jid,msg,'🥁 *BPM: '+txt.toUpperCase()+'*\n━━━━━━━━━━━━━━━\n\n🎵 Faixa típica: *'+g[0]+'–'+g[1]+' BPM*\n💡 '+g[2]+'\n⏱️ No meio da faixa ('+Math.round((g[0]+g[1])/2)+' BPM), cada batida dura '+Math.round(60000/((g[0]+g[1])/2))+' ms.');
}};
