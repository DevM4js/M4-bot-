// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["O Poderoso Chefão (1972)", "“Vou fazer uma oferta que ele não poderá recusar.”", "Don Vito Corleone, interpretado por Marlon Brando."], ["Star Wars (1977)", "“Que a Força esteja com você.”", "Saudação Jedi que virou cultura pop mundial."], ["Titanic (1997)", "“Eu sou o rei do mundo!”", "Jack Dawson na proa do navio."], ["Forrest Gump (1994)", "“A vida é como uma caixa de chocolates: você nunca sabe o que vai encontrar.”", "Metáfora mais famosa do filme."], ["O Exterminador do Futuro (1984)", "“Eu voltarei.” (I'll be back)", "Bordão de Arnold Schwarzenegger."], ["Taxi Driver (1976)", "“Você está falando comigo?”", "Travis Bickle diante do espelho."], ["Casablanca (1942)", "“Nós sempre teremos Paris.”", "Despedida clássica de Rick e Ilsa."], ["Gladiador (2000)", "“O que fazemos em vida ecoa na eternidade.”", "Máxima de Maximus."], ["Matrix (1999)", "“Não há colher.”", "Lição sobre dobrar a realidade da simulação."], ["Toy Story (1995)", "“Ao infinito e além!”", "Bordão do Buzz Lightyear."], ["O Rei Leão (1994)", "“Hakuna Matata: sem preocupações.”", "Filosofia de Timão e Pumba."], ["Cidade de Deus (2002)", "“Dadinho é o caramba, meu nome agora é Zé Pequeno!”", "Virada do personagem mais temido do filme."], ["Tropa de Elite (2007)", "“Pede pra sair!”", "Bordão do Capitão Nascimento no treinamento do BOPE."], ["Vingadores: Ultimato (2019)", "“Eu sou o Homem de Ferro.”", "Frase final de Tony Stark."], ["Coringa (2019)", "“Eu só espero que minha morte faça mais sentido que minha vida.”", "Arthur Fleck em seu diário."], ["Interestelar (2014)", "“O amor é a única coisa que transcende o tempo e o espaço.”", "Ideia central de Amelia Brand."], ["Rocky (1976)", "“Não importa o quanto você bate, e sim o quanto aguenta apanhar e continuar.”", "Lição de Rocky Balboa ao filho (sequência)."], ["Harry Potter (2001)", "“Não vale a pena viver sonhando e esquecer de viver.”", "Conselho de Dumbledore."], ["De Volta para o Futuro (1985)", "“Estradas? Para onde vamos não precisamos de estradas.”", "Doc Brown no fim do filme."], ["O Senhor dos Anéis (2001)", "“Você não passará!”", "Gandalf enfrentando o Balrog em Moria."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'frasedefilme', aliases: ["filmefrase"], description: 'Frase icônica do cinema',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎬 *FRASE DE FILME*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $frasedefilme titanic pra filtrar por filme.';
    await responder(sock, jid, msg, texto);
  }
};
