// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Madonna", "Rainha do Pop", "Vendeu mais de 300 milhões de discos e reinventou a imagem a cada década."], ["Michael Jackson", "Rei do Pop", "Thriller é o álbum mais vendido da história, com mais de 70 milhões de cópias."], ["Elvis Presley", "Rei do Rock", "Gravou mais de 600 músicas e nunca fez turnê fora da América do Norte."], ["Beyoncé", "Queen B", "É a artista mais premiada da história do Grammy."], ["Roberto Carlos", "Rei da música brasileira", "Vendeu mais de 150 milhões de discos; todo fim de ano tem especial na TV."], ["Ivete Sangalo", "Rainha do axé", "Comandou o maior bloco do Carnaval de Salvador por décadas."], ["Anitta", "Pop brasileiro global", "Primeira brasileira a liderar o Spotify Global com 'Envolver' (2022)."], ["Shakira", "Estrela colombiana", "Seu 'Waka Waka' é a música de Copa do Mundo mais ouvida."], ["Taylor Swift", "Fenômeno pop", "Regravou os próprios álbuns para recuperar os direitos das músicas."], ["Ed Sheeran", "Cantor e compositor", "Escreve hits para si e para outros, como 'Love Yourself' de Justin Bieber."], ["Adele", "Voz britânica", "Seu álbum 21 é um dos mais vendidos do século XXI."], ["Freddie Mercury", "Vocalista do Queen", "Sua performance no Live Aid (1985) é considerada a maior da história do rock."], ["Whitney Houston", "A Voz", "Seu 'I Will Always Love You' é um dos singles mais vendidos de todos os tempos."], ["Chico Buarque", "Compositor brasileiro", "Venceu o Prêmio Camões, maior da língua portuguesa, em 2019."], ["Gilberto Gil", "Mestre da MPB", "Foi ministro da Cultura do Brasil (2003-2008)."], ["Caetano Veloso", "Tropicalista", "Preso e exilado na ditadura, voltou e mudou a MPB."], ["Marília Mendonça", "Rainha da sofrência", "Levou o feminejo ao topo das paradas brasileiras."], ["Ludmilla", "Cantora brasileira", "Primeira cantora negra brasileira a vencer o Grammy Latino de álbum de samba/pagode."], ["Emicida", "Rapper brasileiro", "Seu AmarElo virou documentário premiado na Netflix."], ["Pabllo Vittar", "Drag queen pop", "Uma das drag queens mais ouvidas do mundo no Spotify."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'artista', aliases: ["curiosidadeartista"], description: 'Curiosidade de artista famoso',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🌟 *ARTISTA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $artista madonna pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
