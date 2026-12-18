// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Super Mario Bros. (1985)", "Plataforma — NES", "O encanador que salvou os videogames."], ["The Legend of Zelda: Ocarina of Time (1998)", "Aventura — Nintendo 64", "Considerado um dos maiores jogos de todos os tempos."], ["Tetris (1984)", "Puzzle", "O jogo mais vendido da história, criado na URSS."], ["Pac-Man (1980)", "Arcade", "O comedor de pontinhas amarelo."], ["Street Fighter II (1991)", "Luta — Arcade/SNES", "Hadouken! O pai dos jogos de luta."], ["Sonic the Hedgehog (1991)", "Plataforma — Mega Drive", "Velocidade em forma de ouriço azul."], ["Chrono Trigger (1995)", "RPG — SNES", "Viagem no tempo com arte de Akira Toriyama."], ["Final Fantasy VII (1997)", "RPG — PlayStation", "Cloud, Sephiroth e a cena que fez o mundo chorar."], ["Pokémon Red/Blue (1996)", "RPG — Game Boy", "Temos que pegar todos os 151."], ["Grand Theft Auto: San Andreas (2004)", "Mundo aberto — PS2", "CJ, Grove Street e liberdade total."], ["The Sims (2000)", "Simulação — PC", "Criar vidas e tirar a escada da piscina."], ["Minecraft (2011)", "Sandbox", "Blocos infinitos, imaginação sem limite."], ["Counter-Strike (1999)", "FPS — PC", "O mod que virou esporte mundial."], ["Age of Empires II (1999)", "Estratégia — PC", "Wololo! Impérios medievais em tempo real."], ["Resident Evil (1996)", "Survival Horror — PS1", "A mansão Spencer e os zumbis."], ["Metal Gear Solid (1998)", "Furtividade — PS1", "Solid Snake e a quebra da quarta parede."], ["God of War (2005)", "Ação — PS2", "Kratos contra os deuses do Olimpo."], ["Shadow of the Colossus (2005)", "Aventura — PS2", "16 colossos, uma obra de arte jogável."], ["Half-Life 2 (2004)", "FPS — PC", "Gordon Freeman e a física revolucionária."], ["Super Mario World (1990)", "Plataforma — SNES", "Yoshi estreia; o Mario definitivo para muitos."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'jogoclassico', aliases: ["classicodojogo"], description: 'Indicação de jogo clássico',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🕹️ *JOGO CLÁSSICO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro jogo.';
    await responder(sock, jid, msg, texto);
  }
};
