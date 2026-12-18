// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const NOTAS={'do':['Dó',0],'re':['Ré',2],'mi':['Mi',4],'fa':['Fá',5],'sol':['Sol',7],'la':['Lá',9],'si':['Si',11],'c':['Dó (C)',0],'d':['Ré (D)',2],'e':['Mi (E)',4],'f':['Fá (F)',5],'g':['Sol (G)',7],'a':['Lá (A)',9],'b':['Si (B)',11]};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
module.exports={name:'notamusical',aliases:['notasmusicais'],description:'Frequência da nota musical: $notamusical la',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const entrada=norm((args||[]).join(' '));
 if(!entrada) return responder(sock,jid,msg,'🎵 *NOTA MUSICAL*\n━━━━━━━━━━━━━━━\n\nUse: *$notamusical lá*\nou com oitava: *$notamusical do4*\n\nNotas: dó, ré, mi, fá, sol, lá, si (ou C D E F G A B).');
 const m=entrada.replace(/\s/g,'').match(/^([a-z]+)(#|b)?(\d)?$/);
 const base=m&&NOTAS[m[1]];
 if(!base) return responder(sock,jid,msg,'🎵 *NOTA MUSICAL*\n━━━━━━━━━━━━━━━\n\nNão reconheci *'+entrada+'*.\nTente: dó, ré, mi, fá, sol, lá, si, dó#, lá4, C4...');
 let semi=base[1]; let nome=base[0];
 if(m[2]==='#'){semi+=1;nome+='♯';} if(m[2]==='b'){semi-=1;nome+='♭';}
 const oitava=m[3]?parseInt(m[3]):4;
 const midi=12*(oitava+1)+semi;
 const freq=440*Math.pow(2,(midi-69)/12);
 const linhas=[oitava-1,oitava,oitava+1].map(o=>{const f=440*Math.pow(2,(12*(o+1)+semi-69)/12);return '• '+nome+o+': *'+f.toFixed(2).replace('.',',')+' Hz*';});
 await responder(sock,jid,msg,'🎵 *NOTA MUSICAL*\n━━━━━━━━━━━━━━━\n\n🎼 *'+nome+oitava+'* = *'+freq.toFixed(2).replace('.',',')+' Hz*\n\n'+linhas.join('\n')+'\n\n💡 Referência: Lá4 = 440 Hz (padrão mundial de afinação). Cada oitava dobra a frequência.');
}};
