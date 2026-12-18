// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'metronomo',aliases:['metronomos'],description:'Metrônomo em texto: $metronomo 120',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const bpm=parseInt((args||[])[0])||120;
 if(bpm<30||bpm>240) return responder(sock,jid,msg,'🥁 *METRÔNOMO*\n━━━━━━━━━━━━━━━\n\nUse um BPM entre *30* e *240*.\nEx.: *$metronomo 120*');
 const ms=Math.round(60000/bpm);
 const nome=bpm<60?'Largo (bem lento)':bpm<76?'Adagio (lento)':bpm<108?'Andante (andando)':bpm<120?'Moderato':bpm<156?'Allegro (animado)':bpm<176?'Vivace (vivo)':'Presto (muito rápido)';
 const compassos=[];
 for(let c=0;c<4;c++){ compassos.push('Compasso '+(c+1)+': 🔴 ⚪ ⚪ ⚪  (1 2 3 4)'); }
 await responder(sock,jid,msg,'🥁 *METRÔNOMO: '+bpm+' BPM*\n━━━━━━━━━━━━━━━\n\n🎼 Andamento: *'+nome+'*\n⏱️ Intervalo entre batidas: *'+ms+' ms*\n🎵 Compasso 4/4 completo: '+(ms*4/1000).toFixed(2).replace('.',',')+' s\n\n'+compassos.join('\n')+'\n\n💡 Bata o pé no 🔴 (tempo 1) e conte 1-2-3-4 no ritmo. Referências: coração em repouso ~60-80 BPM, marcha ~120 BPM.');
}};
