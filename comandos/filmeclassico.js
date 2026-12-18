// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Casablanca (1942)", "Romance/Drama — 102 min", "Rick e Ilsa se reencontram na Segunda Guerra. Frase: 'Nós sempre teremos Paris.'"], ["Cidadão Kane (1941)", "Drama — 119 min", "Considerado por muitos o maior filme já feito; a história de Charles Foster Kane."], ["Psicose (1960)", "Terror/Suspense — 109 min", "Hitchcock e a cena do chuveiro mais famosa do cinema."], ["O Poderoso Chefão (1972)", "Crime/Drama — 175 min", "A saga da família Corleone. Obra-prima de Coppola."], ["2001: Uma Odisseia no Espaço (1968)", "Ficção científica — 149 min", "Kubrick, HAL 9000 e o monolito."], ["Star Wars (1977)", "Ficção/Aventura — 121 min", "O início da saga Jedi que mudou o cinema."], ["O Iluminado (1980)", "Terror — 146 min", "Jack Nicholson no hotel Overlook: 'Here's Johnny!'"], ["De Volta para o Futuro (1985)", "Ficção/Comédia — 116 min", "Marty McFly e o DeLorean máquina do tempo."], ["Cidade de Deus (2002)", "Crime/Drama brasileiro — 130 min", "Buscapé e Zé Pequeno; cinema brasileiro no topo do mundo."], ["Central do Brasil (1998)", "Drama brasileiro — 110 min", "Fernanda Montenegro em atuação indicada ao Oscar."], ["O Auto da Compadecida (2000)", "Comédia brasileira — 104 min", "João Grilo e Chicó, de Ariano Suassuna."], ["Tropa de Elite (2007)", "Ação/Drama brasileiro — 115 min", "Capitão Nascimento e o BOPE."], ["E o Vento Levou (1939)", "Romance/Épico — 238 min", "Clássico absoluto de Hollywood."], ["Cantando na Chuva (1952)", "Musical — 103 min", "Gene Kelly dançando na chuva."], ["O Mágico de Oz (1939)", "Fantasia/Musical — 102 min", "'Não há lugar como o nosso lar.'"], ["A Felicidade Não Se Compra (1946)", "Drama natalino — 130 min", "O filme de Natal mais amado dos EUA."], ["Janela Indiscreta (1954)", "Suspense — 112 min", "Hitchcock: um fotógrafo espia os vizinhos."], ["Alien, o 8º Passageiro (1979)", "Terror/Ficção — 117 min", "'No espaço, ninguém pode ouvir você gritar.'"], ["Blade Runner (1982)", "Ficção neo-noir — 117 min", "Replicantes e a pergunta: o que é ser humano?"], ["Forrest Gump (1994)", "Drama/Comédia — 142 min", "'A vida é como uma caixa de chocolates.'"]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'filmeclassico', aliases: ["classicofilme"], description: 'Indicação de filme clássico pra assistir',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎞️ *FILME CLÁSSICO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $filmeclassico terror pra filtrar por gênero.';
    await responder(sock, jid, msg, texto);
  }
};
