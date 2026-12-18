// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const NOMES=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
const BASE={'do':0,'re':2,'mi':4,'fa':5,'sol':7,'la':9,'si':11,'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11};
const TIPOS={'maior':[0,2,4,5,7,9,11],'menor':[0,2,3,5,7,8,10],'menor harmonica':[0,2,3,5,7,8,11],'menor melodica':[0,2,3,5,7,9,11],'pentatonica':[0,2,4,7,9],'pentatonica menor':[0,3,5,7,10],'blues':[0,3,5,6,7,10],'dorico':[0,2,3,5,7,9,10],'frigio':[0,1,3,5,7,8,10],'lidio':[0,2,4,6,7,9,11],'mixolidio':[0,2,4,5,7,9,10]};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
module.exports={name:'escala',aliases:['escalas'],description:'Escala musical: $escala do maior',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const txt=norm((args||[]).join(' '));
 if(!txt) return responder(sock,jid,msg,'🎼 *ESCALA MUSICAL*\n━━━━━━━━━━━━━━━\n\nUse: *$escala dó maior*\nTipos: maior, menor, pentatônica, blues, dórico, frígio, lídio, mixolídio...\nEx.: $escala lá menor • $escala sol blues');
 const partes=txt.split(/\s+/); const tonica=partes[0];
 if(BASE[tonica]===undefined) return responder(sock,jid,msg,'🎼 *ESCALA MUSICAL*\n━━━━━━━━━━━━━━━\n\nTônica não reconhecida: *'+tonica+'*\nUse dó, ré, mi, fá, sol, lá ou si.');
 const tipoNome=partes.slice(1).join(' ')||'maior';
 const intervalos=TIPOS[tipoNome]||TIPOS['maior'];
 const notas=intervalos.map(i=>NOMES[(BASE[tonica]+i)%12]);
 const graus=intervalos.map((v,i)=>['I','II','III','IV','V','VI','VII'][i]||(i+1));
 await responder(sock,jid,msg,'🎼 *ESCALA DE '+NOMES[BASE[tonica]].toUpperCase()+' '+(TIPOS[tipoNome]?tipoNome:'maior').toUpperCase()+'*\n━━━━━━━━━━━━━━━\n\n🎵 '+notas.join(' — ')+' — '+notas[0]+'\n\nGraus: '+notas.map((n,i)=>graus[i]+'='+n).join(' • ')+'\n\n💡 Acordes do campo harmônico (maior): I maior, II menor, III menor, IV maior, V maior, VI menor, VII diminuto.');
}};
