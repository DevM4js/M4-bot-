// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'conjugacao',aliases:['conjugar'],description:'Conjuga verbo regular em português: $conjugacao falar',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const v=(args||[]).join(' ').trim().toLowerCase();
 if(!v) return responder(sock,jid,msg,'📚 *CONJUGAÇÃO*\n━━━━━━━━━━━━━━━\n\nUse: *$conjugacao falar*\nFunciona com verbos regulares terminados em *-ar*, *-er* e *-ir*.\nEx.: $conjugacao comer • $conjugacao partir');
 const m=v.match(/^(.+?)(ar|er|ir)$/);
 if(!m||m[1].length<2) return responder(sock,jid,msg,'⚠️ *CONJUGAÇÃO*\n━━━━━━━━━━━━━━━\n\nNão reconheci *'+v+'* como verbo no infinitivo.\nTente um verbo terminado em *-ar*, *-er* ou *-ir*: falar, comer, partir.');
 const radical=m[1], term=m[2];
 const T={
  ar:{pres:['o','as','a','amos','ais','am'],pret:['ei','aste','ou','amos','astes','aram'],imp:['ava','avas','ava','ávamos','áveis','avam'],fut:['arei','arás','ará','aremos','areis','arão'],ger:'ando',part:'ado'},
  er:{pres:['o','es','e','emos','eis','em'],pret:['i','este','eu','emos','estes','eram'],imp:['ia','ias','ia','íamos','íeis','iam'],fut:['erei','erás','erá','eremos','ereis','erão'],ger:'endo',part:'ido'},
  ir:{pres:['o','es','e','imos','is','em'],pret:['i','iste','iu','imos','istes','iram'],imp:['ia','ias','ia','íamos','íeis','iam'],fut:['irei','irás','irá','iremos','ireis','irão'],ger:'indo',part:'ido'}
 }[term];
 const pessoas=['eu','tu','ele/ela','nós','vós','eles/elas'];
 const bloco=(titulo,des)=>'*'+titulo+'*\n'+pessoas.map((p,i)=>'• '+p+' '+radical+des[i]).join('\n');
 const texto='📚 *CONJUGAÇÃO: '+v.toUpperCase()+'*\n━━━━━━━━━━━━━━━\n\n'+bloco('Presente do indicativo',T.pres)+'\n\n'+bloco('Pretérito perfeito',T.pret)+'\n\n'+bloco('Pretérito imperfeito',T.imp)+'\n\n'+bloco('Futuro do presente',T.fut)+'\n\n*Formas nominais*\n• Gerúndio: '+radical+T.ger+'\n• Particípio: '+radical+T.part+'\n\n━━━━━━━━━━━━━━━\n⚠️ Conjugação de verbo *regular*. Verbos irregulares (ser, ir, ter...) têm formas próprias.';
 await responder(sock,jid,msg,texto);
}};
