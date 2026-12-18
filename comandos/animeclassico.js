// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Dragon Ball Z (1989)", "Ação/Shounen — 291 episódios", "Goku, Vegeta e as lutas que definiram uma geração."], ["Os Cavaleiros do Zodíaco (1986)", "Ação — 114 episódios", "Seiya e os cavaleiros de Atena; febre no Brasil nos anos 90."], ["Pokémon (1997)", "Aventura — 1000+ episódios", "Ash e Pikachu pelo mundo Pokémon."], ["Naruto (2002)", "Ação/Ninja — 720 episódios com Shippuden", "A jornada do ninja que queria ser Hokage."], ["One Piece (1999)", "Aventura/Piratas — 1100+ episódios", "Luffy em busca do tesouro One Piece."], ["Death Note (2006)", "Suspense — 37 episódios", "Light, L e o caderno que mata."], ["Fullmetal Alchemist: Brotherhood (2009)", "Ação/Drama — 64 episódios", "Os irmãos Elric e a troca equivalente. Top dos rankings."], ["Cowboy Bebop (1998)", "Ficção/Noir — 26 episódios", "Spike Spiegel, caçador de recompensas espacial."], ["Neon Genesis Evangelion (1995)", "Mecha/Drama — 26 episódios", "Shinji, os EVAs e o fim do mundo."], ["Attack on Titan (2013)", "Ação/Sombrio — 89 episódios", "Titãs, muralhas e reviravoltas brutais."], ["Yu Yu Hakusho (1992)", "Ação — 112 episódios", "Yusuke, detetive espiritual. Dublagem brasileira lendária."], ["Sailor Moon (1992)", "Garota mágica — 200 episódios", "Usagi e as guerreiras lunares."], ["Digimon Adventure (1999)", "Aventura — 54 episódios", "Crianças no Mundo Digital com seus Digimon."], ["InuYasha (2000)", "Fantasia/Romance — 193 episódios", "Kagome e o meio-demônio InuYasha."], ["Hunter x Hunter (2011)", "Aventura — 148 episódios", "Gon em busca do pai; arco das Formigas Quimera é obra-prima."], ["Steins;Gate (2011)", "Ficção/Viagem no tempo — 24 episódios", "Micro-ondas que manda mensagem ao passado."], ["Spirited Away / A Viagem de Chihiro (2001)", "Filme Studio Ghibli — Oscar", "Chihiro na casa de banhos dos espíritos."], ["Meu Amigo Totoro (1988)", "Filme Studio Ghibli", "O espírito da floresta mais fofo do cinema."], ["Akira (1988)", "Filme Cyberpunk", "Neo-Tóquio e o poder psíquico de Tetsuo."], ["Demon Slayer (2019)", "Ação — temporadas + filme", "Tanjiro, Nezuko e animação deslumbrante."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'animeclassico', aliases: ["classicodoanime"], description: 'Indicação de anime clássico',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '⛩️ *ANIME CLÁSSICO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro anime.';
    await responder(sock, jid, msg, texto);
  }
};
