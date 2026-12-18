// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Sinfonia nº 9 — Beethoven (1824)", "Ode à Alegria", "Composta já surdo; hino da União Europeia."], ["As Quatro Estações: Primavera — Vivaldi (1725)", "Concerto para violino", "Você conhece mesmo sem saber o nome."], ["Noturno Op. 9 nº 2 — Chopin", "Piano solo", "A peça de piano mais romântica já escrita."], ["Clair de Lune — Debussy (1905)", "Piano solo", "Lua em forma de música impressionista."], ["Bolero — Ravel (1928)", "Orquestra", "Um tema que cresce por 15 minutos até explodir."], ["O Lago dos Cisnes — Tchaikovsky (1877)", "Balé", "A dança dos cisnes mais famosa do mundo."], ["Canon em Ré — Pachelbel (c. 1680)", "Cordas", "Tocada em casamentos no mundo todo."], ["Tocata e Fuga em Ré Menor — Bach", "Órgão", "A música de filme de terror original."], ["Uma Pequena Serenata Noturna — Mozart (1787)", "Cordas", "O 'tã tã tã' mais conhecido da música clássica."], ["Marcha Fúnebre / Sonata nº 2 — Chopin", "Piano", "O 'tã tã tã-tã' dos funerais de desenho animado."], ["Danúbio Azul — Strauss II (1867)", "Valsa", "A valsa mais famosa do mundo."], ["Carmina Burana: O Fortuna — Carl Orff (1936)", "Coro e orquestra", "A música épica de mil comerciais e trailers."], ["Suite nº 1 para Violoncelo — Bach", "Violoncelo solo", "Yo-Yo Ma a tornou conhecida no mundo todo."], ["Gymnopédie nº 1 — Erik Satie (1888)", "Piano", "Calma em estado puro, muito usada em filmes."], ["O Quebra-Nozes: Dança da Fada Açucarada — Tchaikovsky", "Balé", "Trilha oficial do Natal."], ["Sinfonia do Novo Mundo — Dvořák (1893)", "Sinfonia", "Escrita nos EUA, com alma tcheca."], ["Concerto de Aranjuez — Rodrigo (1939)", "Violão e orquestra", "O violão clássico em seu auge."], ["Bachianas Brasileiras nº 5 — Villa-Lobos (1938)", "Soprano e violoncelos", "O Brasil na música de concerto mundial."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'musicaclassica', aliases: ["classica"], description: 'Peça clássica pra conhecer',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎻 *MÚSICA CLÁSSICA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra peça.';
    await responder(sock, jid, msg, texto);
  }
};
