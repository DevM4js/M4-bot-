// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const NOMES=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
const BASE={'do':0,'re':2,'mi':4,'fa':5,'sol':7,'la':9,'si':11,'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11};
const TIPOS={'maior':[[0,4,7],'tônica + terça maior + quinta justa'],'menor':[[0,3,7],'tônica + terça menor + quinta justa'],'7':[[0,4,7,10],'maior com sétima menor (dominante)'],'maj7':[[0,4,7,11],'maior com sétima maior'],'m7':[[0,3,7,10],'menor com sétima menor'],'diminuto':[[0,3,6],'tônica + terça menor + quinta diminuta'],'aumentado':[[0,4,8],'tônica + terça maior + quinta aumentada'],'sus4':[[0,5,7],'quarta no lugar da terça'],'sus2':[[0,2,7],'segunda no lugar da terça'],'6':[[0,4,7,9],'maior com sexta'],'m6':[[0,3,7,9],'menor com sexta'],'9':[[0,4,7,10,14],'dominante com nona'],'add9':[[0,4,7,14],'maior com nona adicionada']};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
module.exports={name:'acorde',aliases:['acordes'],description:'Notas do acorde: $acorde do maior',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const txt=norm((args||[]).join(' '));
 if(!txt) return responder(sock,jid,msg,'🎸 *ACORDE*\n━━━━━━━━━━━━━━━\n\nUse: *$acorde dó maior*\nTipos: maior, menor, 7, maj7, m7, diminuto, aumentado, sus4, sus2, 6, 9...\nEx.: $acorde lá menor • $acorde sol 7');
 const partes=txt.split(/\s+/); const tonica=partes[0];
 if(BASE[tonica]===undefined) return responder(sock,jid,msg,'🎸 *ACORDE*\n━━━━━━━━━━━━━━━\n\nNota não reconhecida: *'+tonica+'*\nUse dó, ré, mi, fá, sol, lá ou si.');
 const tipoNome=partes.slice(1).join(' ')||'maior';
 const tipo=TIPOS[tipoNome]||TIPOS['maior'];
 const notas=tipo[0].map(i=>NOMES[(BASE[tonica]+i)%12]);
 await responder(sock,jid,msg,'🎸 *ACORDE DE '+NOMES[BASE[tonica]].toUpperCase()+' '+(TIPOS[tipoNome]?tipoNome:'maior').toUpperCase()+'*\n━━━━━━━━━━━━━━━\n\n🎵 Notas: *'+notas.join(' + ')+'*\n\n💡 Formação: '+tipo[1]+'.\n\n━━━━━━━━━━━━━━━\nQuer a escala? *$escala '+tonica+' maior*');
}};
