// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Break a leg", "Literal: quebre uma perna", "Significado: boa sorte! (teatro)", "Break a leg on stage tonight!"], ["Piece of cake", "Literal: pedaço de bolo", "Significado: moleza, muito fácil", "The test was a piece of cake."], ["Hit the books", "Literal: bater nos livros", "Significado: começar a estudar", "I need to hit the books tonight."], ["Under the weather", "Literal: sob o clima", "Significado: meio doente/indisposto", "I'm feeling under the weather today."], ["Spill the beans", "Literal: derramar os feijões", "Significado: revelar o segredo", "Come on, spill the beans!"], ["Cost an arm and a leg", "Literal: custar um braço e uma perna", "Significado: custar muito caro", "That car costs an arm and a leg."], ["Break the ice", "Literal: quebrar o gelo", "Significado: aliviar o clima inicial", "He told a joke to break the ice."], ["Once in a blue moon", "Literal: uma vez na lua azul", "Significado: raramente", "We eat out once in a blue moon."], ["The ball is in your court", "Literal: a bola está na sua quadra", "Significado: a decisão é sua agora", "I did my part; the ball is in your court."], ["Bite the bullet", "Literal: morder a bala", "Significado: encarar algo difícil", "Just bite the bullet and call him."], ["Let the cat out of the bag", "Literal: deixar o gato sair da sacola", "Significado: deixar escapar o segredo", "She let the cat out of the bag about the party."], ["Hit the sack", "Literal: bater no saco", "Significado: ir dormir", "I'm tired, time to hit the sack."], ["Rain cats and dogs", "Literal: chover gatos e cachorros", "Significado: chover muito forte", "It's raining cats and dogs outside."], ["Speak of the devil", "Literal: falar do diabo", "Significado: falando nele, ele aparece", "Speak of the devil, here he comes!"], ["A blessing in disguise", "Literal: bênção disfarçada", "Significado: mal que veio para o bem", "Losing that job was a blessing in disguise."], ["Beat around the bush", "Literal: bater em volta do arbusto", "Significado: enrolar, não ir ao ponto", "Stop beating around the bush!"], ["Get out of hand", "Literal: sair da mão", "Significado: sair do controle", "The party got out of hand."], ["On cloud nine", "Literal: na nuvem nove", "Significado: felicíssimo", "She was on cloud nine after the news."], ["Through thick and thin", "Literal: pelo grosso e pelo fino", "Significado: na alegria e na tristeza", "Friends through thick and thin."], ["Wrap your head around", "Literal: enrolar a cabeça em volta", "Significado: conseguir entender", "I can't wrap my head around this."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'idiom', aliases: ["idiomaingles"], description: 'Expressão idiomática inglesa traduzida',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🗣️ *IDIOM EM INGLÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro idiom.';
    await responder(sock, jid, msg, texto);
  }
};
