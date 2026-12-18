// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Abbey Road — The Beatles (1969)", "Rock", "Come Together, Something e o medley final. A capa da faixa de pedestres."], ["The Dark Side of the Moon — Pink Floyd (1973)", "Rock progressivo", "Money, Time e o prisma mais famoso da música."], ["Thriller — Michael Jackson (1982)", "Pop", "O álbum mais vendido da história: Billie Jean, Beat It."], ["Acabou Chorare — Novos Baianos (1972)", "MPB", "Eleito o maior álbum brasileiro pela Rolling Stone Brasil."], ["Clube da Esquina — Milton Nascimento & Lô Borges (1972)", "MPB", "Minas Gerais em forma de música."], ["Chega de Saudade — João Gilberto (1959)", "Bossa nova", "O álbum que apresentou a bossa nova ao mundo."], ["Kind of Blue — Miles Davis (1959)", "Jazz", "O álbum de jazz mais vendido de todos os tempos."], ["Nevermind — Nirvana (1991)", "Grunge", "Smells Like Teen Spirit mudou os anos 90."], ["Rumours — Fleetwood Mac (1977)", "Rock", "Dreams, Go Your Own Way; bastidores de novela."], ["Back in Black — AC/DC (1980)", "Hard rock", "Um dos álbuns mais vendidos da história."], ["Led Zeppelin IV — Led Zeppelin (1971)", "Rock", "Stairway to Heaven está aqui."], ["What's Going On — Marvin Gaye (1971)", "Soul", "Álbum-conceito sobre guerra e injustiça."], ["To Pimp a Butterfly — Kendrick Lamar (2015)", "Hip-hop", "Obra-prima moderna do rap."], ["Elis & Tom — Elis Regina e Tom Jobim (1974)", "Bossa/MPB", "Águas de Março na versão definitiva."], ["Secos & Molhados (1973)", "Rock/MPB brasileiro", "Ney Matogrosso e Sangue Latino."], ["Dois — Legião Urbana (1986)", "Rock brasileiro", "Tempo Perdido e Eduardo e Mônica."], ["Cabeça Dinossauro — Titãs (1986)", "Rock brasileiro", "Polícia, Bichos Escrotos: punk brasileiro."], ["Sobrevivendo no Inferno — Racionais MC's (1997)", "Rap brasileiro", "Diário de um Detento; marco do rap nacional."], ["OK Computer — Radiohead (1997)", "Rock alternativo", "Paranoid Android e o mal-estar digital."], ["The Wall — Pink Floyd (1979)", "Rock progressivo", "Another Brick in the Wall e o muro da alienação."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'albumclassico', aliases: ["classicodoalbum"], description: 'Indicação de álbum clássico',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '💿 *ÁLBUM CLÁSSICO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro álbum.';
    await responder(sock, jid, msg, texto);
  }
};
