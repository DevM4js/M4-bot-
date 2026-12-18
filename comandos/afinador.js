// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const INST={'violao':['Violão (6 cordas)','6ª Mi grave (E2) — 82,41 Hz\n5ª Lá (A2) — 110,00 Hz\n4ª Ré (D3) — 146,83 Hz\n3ª Sol (G3) — 196,00 Hz\n2ª Si (B3) — 246,94 Hz\n1ª Mi agudo (E4) — 329,63 Hz','Mnemônico: *Mi-La-Ré-Sol-Si-Mi* (de baixo pra cima na mão).'],'guitarra':['Guitarra (6 cordas)','Igual ao violão:\n6ª Mi (E2) 82,41 Hz • 5ª Lá (A2) 110 Hz\n4ª Ré (D3) 146,83 Hz • 3ª Sol (G3) 196 Hz\n2ª Si (B3) 246,94 Hz • 1ª Mi (E4) 329,63 Hz','Afinações alternativas: Drop D (6ª em Ré), meio tom abaixo (Eb) muito usada no rock.'],'baixo':['Baixo (4 cordas)','4ª Mi (E1) — 41,20 Hz\n3ª Lá (A1) — 55,00 Hz\n2ª Ré (D2) — 73,42 Hz\n1ª Sol (G2) — 98,00 Hz','Baixo de 5 cordas acrescenta o Si grave (B0) — 30,87 Hz.'],'ukulele':['Ukulele (4 cordas)','4ª Sol (G4) — 392,00 Hz\n3ª Dó (C4) — 261,63 Hz\n2ª Mi (E4) — 329,63 Hz\n1ª Lá (A4) — 440,00 Hz','Afinação reentrante: a 4ª corda é aguda. Mnemônico: *Sol-Dó-Mi-Lá*.'],'cavaquinho':['Cavaquinho (4 cordas)','4ª Ré (D4) — 293,66 Hz\n3ª Sol (G4) — 392,00 Hz\n2ª Si (B4) — 493,88 Hz\n1ª Ré (D5) — 587,33 Hz','Afinação brasileira padrão: Ré-Sol-Si-Ré.'],'viola':['Viola caipira (10 cordas / 5 pares)','Afinação cebolão em Mi:\n5º par Si • 4º par Mi • 3º par Sol♯\n2º par Si • 1º par Mi','Outras afinações: cebolão em Ré, rio abaixo, boiadeira.'],'violino':['Violino (4 cordas)','4ª Sol (G3) — 196,00 Hz\n3ª Ré (D4) — 293,66 Hz\n2ª Lá (A4) — 440,00 Hz\n1ª Mi (E5) — 659,25 Hz','A corda Lá (440 Hz) é a referência de afinação da orquestra.']};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
module.exports={name:'afinador',aliases:['afinacao'],description:'Afinação de instrumentos: $afinador violao',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const txt=norm((args||[]).join(' '))||'violao';
 const inst=INST[txt];
 if(!inst) return responder(sock,jid,msg,'🎸 *AFINADOR*\n━━━━━━━━━━━━━━━\n\nInstrumentos: '+Object.keys(INST).join(', ')+'\nEx.: *$afinador ukulele*');
 await responder(sock,jid,msg,'🎸 *AFINAÇÃO: '+inst[0].toUpperCase()+'*\n━━━━━━━━━━━━━━━\n\n'+inst[1]+'\n\n💡 '+inst[2]+'\n\n━━━━━━━━━━━━━━━\nReferência mundial: Lá4 = 440 Hz. Use um app afinador e compare as frequências.');
}};
