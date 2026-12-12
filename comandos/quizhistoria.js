// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [{"q": "Em que ano o Brasil foi descoberto pelos portugueses?", "op": ["A) 1492", "B) 1500", "C) 1520", "D) 1540"], "r": "B"}, {"q": "Quem proclamou a Independencia do Brasil?", "op": ["A) D. Pedro I", "B) D. Pedro II", "C) Tiradentes", "D) Getulio Vargas"], "r": "A"}, {"q": "Em que ano aconteceu a Proclamacao da Republica no Brasil?", "op": ["A) 1822", "B) 1888", "C) 1889", "D) 1930"], "r": "C"}, {"q": "Quem foi o primeiro presidente do Brasil?", "op": ["A) Getulio Vargas", "B) Deodoro da Fonseca", "C) Juscelino Kubitschek", "D) Floriano Peixoto"], "r": "B"}, {"q": "Em que ano terminou a Segunda Guerra Mundial?", "op": ["A) 1943", "B) 1944", "C) 1945", "D) 1946"], "r": "C"}, {"q": "Quem pintou a Mona Lisa?", "op": ["A) Van Gogh", "B) Picasso", "C) Leonardo da Vinci", "D) Michelangelo"], "r": "C"}, {"q": "Qual civilizacao construiu as piramides do Egito?", "op": ["A) Gregos", "B) Romanos", "C) Egipcios", "D) Maias"], "r": "C"}, {"q": "Em que ano o homem pisou na Lua pela primeira vez?", "op": ["A) 1969", "B) 1959", "C) 1979", "D) 1989"], "r": "A"}, {"q": "Quem foi Tiradentes?", "op": ["A) Um imperador", "B) Um inconfidente mineiro", "C) Um presidente", "D) Um bandeirante"], "r": "B"}, {"q": "Qual pais foi o primeiro a abolir a escravidao nas Americas?", "op": ["A) Brasil", "B) Haiti", "C) EUA", "D) Cuba"], "r": "B"}];
const ativo = {};
module.exports={name:'quizhistoria',aliases:["quiz-historia"],description:'Quiz de Historia',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda ${require('../config').prefix}quizhistoria pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🏛️ *QUIZ HISTORIA*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: ${require('../config').prefix}quizhistoria A, B, C ou D`);
 } };
