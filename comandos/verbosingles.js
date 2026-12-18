// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["go — went — gone", "Ir", "I went to school yesterday. = Fui à escola ontem."], ["eat — ate — eaten", "Comer", "We ate pizza last night. = Comemos pizza ontem à noite."], ["see — saw — seen", "Ver", "I saw a great movie. = Vi um filme ótimo."], ["take — took — taken", "Pegar / levar", "She took the bus. = Ela pegou o ônibus."], ["give — gave — given", "Dar", "He gave me a gift. = Ele me deu um presente."], ["come — came — come", "Vir", "They came early. = Eles vieram cedo."], ["know — knew — known", "Saber / conhecer", "I knew the answer. = Eu sabia a resposta."], ["think — thought — thought", "Pensar / achar", "I thought about it. = Pensei nisso."], ["buy — bought — bought", "Comprar", "We bought a car. = Compramos um carro."], ["bring — brought — brought", "Trazer", "Bring your book. = Traga seu livro."], ["speak — spoke — spoken", "Falar", "She spoke English well. = Ela falava inglês bem."], ["write — wrote — written", "Escrever", "He wrote a letter. = Ele escreveu uma carta."], ["drive — drove — driven", "Dirigir", "I drove all night. = Dirigi a noite toda."], ["break — broke — broken", "Quebrar", "Don't break it! = Não quebre isso!"], ["choose — chose — chosen", "Escolher", "Choose wisely. = Escolha com sabedoria."], ["forget — forgot — forgotten", "Esquecer", "I forgot my keys. = Esqueci minhas chaves."], ["begin — began — begun", "Começar", "The class began at 8. = A aula começou às 8."], ["drink — drank — drunk", "Beber", "He drank water. = Ele bebeu água."], ["sing — sang — sung", "Cantar", "She sang beautifully. = Ela cantou lindamente."], ["run — ran — run", "Correr", "We ran fast. = Corremos rápido."], ["teach — taught — taught", "Ensinar", "She taught me a lot. = Ela me ensinou muito."], ["catch — caught — caught", "Pegar / capturar", "Catch the ball! = Pegue a bola!"], ["feel — felt — felt", "Sentir", "I felt happy. = Me senti feliz."], ["leave — left — left", "Sair / deixar", "They left early. = Eles saíram cedo."], ["meet — met — met", "Encontrar / conhecer", "Nice to meet you. = Prazer em conhecê-lo."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'verbosingles', aliases: ["verboen"], description: 'Verbo inglês com passado e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🔤 *VERBO EM INGLÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $verbosingles go pra buscar um verbo.';
    await responder(sock, jid, msg, texto);
  }
};
