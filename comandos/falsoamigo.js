// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Actually", "Parece: atualmente", "Na verdade significa: na verdade, de fato", "Actually, I live in Brazil. = Na verdade, moro no Brasil."], ["Pretend", "Parece: pretender", "Na verdade significa: fingir", "He pretended to sleep. = Ele fingiu dormir."], ["Parents", "Parece: parentes", "Na verdade significa: pais (pai e mãe)", "My parents are teachers. = Meus pais são professores."], ["Push", "Parece: puxar", "Na verdade significa: empurrar", "Push the door. = Empurre a porta."], ["Pull", "Parece: pular", "Na verdade significa: puxar", "Pull the rope. = Puxe a corda."], ["Library", "Parece: livraria", "Na verdade significa: biblioteca", "I study at the library. = Estudo na biblioteca."], ["Lunch", "Parece: lanche", "Na verdade significa: almoço", "Lunch is at noon. = O almoço é ao meio-dia."], ["Exit", "Parece: êxito", "Na verdade significa: saída", "The exit is there. = A saída é ali."], ["Fabric", "Parece: fábrica", "Na verdade significa: tecido", "This fabric is soft. = Este tecido é macio."], ["College", "Parece: colégio", "Na verdade significa: faculdade", "She goes to college. = Ela faz faculdade."], ["Assist", "Parece: assistir", "Na verdade significa: ajudar, auxiliar", "Can you assist me? = Pode me ajudar?"], ["Realize", "Parece: realizar", "Na verdade significa: perceber, dar-se conta", "I realized my mistake. = Percebi meu erro."], ["Sensible", "Parece: sensível", "Na verdade significa: sensato, prudente", "A sensible decision. = Uma decisão sensata."], ["Sensitive", "Parece: sensato", "Na verdade significa: sensível", "She is very sensitive. = Ela é muito sensível."], ["Eventually", "Parece: eventualmente", "Na verdade significa: finalmente, no fim", "Eventually, we arrived. = Finalmente, chegamos."], ["Resume (résumé)", "Parece: resumir", "Na verdade significa: currículo", "Send your resume. = Envie seu currículo."], ["Data", "Parece: data", "Na verdade significa: dados", "The data is wrong. = Os dados estão errados."], ["Notice", "Parece: notícia", "Na verdade significa: perceber / aviso", "I didn't notice. = Eu não percebi."], ["Costume", "Parece: costume", "Na verdade significa: fantasia, traje", "Halloween costume. = Fantasia de Halloween."], ["Support", "Parece: suportar (aguentar)", "Na verdade significa: apoiar", "I support you. = Eu te apoio."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'falsoamigo', aliases: ["falsefriend"], description: 'False friends: inglês que engana brasileiro',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '⚠️ *FALSO AMIGO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro falso amigo.';
    await responder(sock, jid, msg, texto);
  }
};
