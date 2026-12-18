// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Breaking Bad (2008-2013)", "Crime/Drama — 5 temporadas", "Professor de química vira fabricante de metanfetamina. Considerada a maior série já feita."], ["The Sopranos (1999-2007)", "Crime/Drama — 6 temporadas", "Tony Soprano, mafioso em terapia. Mudou a TV para sempre."], ["Friends (1994-2004)", "Comédia — 10 temporadas", "Seis amigos em Nova York. 'I'll be there for you.'"], ["Game of Thrones (2011-2019)", "Fantasia/Drama — 8 temporadas", "Dragões, tronos e reviravoltas em Westeros."], ["The Office (2005-2013)", "Comédia — 9 temporadas", "Michael Scott e a Dunder Mifflin."], ["Chaves (1973-1980)", "Comédia mexicana — 7 temporadas", "O menino do barril que conquistou o Brasil."], ["Os Simpsons (1989-hoje)", "Animação/Comédia — 35+ temporadas", "A família amarela de Springfield."], ["Stranger Things (2016-hoje)", "Ficção/Terror — 5 temporadas", "Onze, o Mundo Invertido e nostalgia anos 80."], ["Dark (2017-2020)", "Ficção alemã — 3 temporadas", "Viagem no tempo perfeitamente amarrada."], ["La Casa de Papel (2017-2021)", "Assalto/Drama espanhol — 5 partes", "O Professor e o maior assalto da história."], ["The Wire (2002-2008)", "Crime realista — 5 temporadas", "Baltimore pelo olhar de policiais e traficantes."], ["Seinfeld (1989-1998)", "Comédia — 9 temporadas", "'Uma série sobre nada' que definiu o sitcom."], ["Doctor Who (1963-hoje)", "Ficção britânica — décadas", "O Doutor e sua TARDIS pelo tempo e espaço."], ["Arquivo X (1993-2018)", "Ficção/Suspense — 11 temporadas", "Mulder e Scully: 'A verdade está lá fora.'"], ["A Grande Família (2001-2014)", "Comédia brasileira — 14 temporadas", "Lineu, Nenê e a família Silva."], ["Cidade dos Homens (2002-2005)", "Drama brasileiro — 4 temporadas", "Acerola e Laranjinha na favela carioca."], ["Mad Men (2007-2015)", "Drama — 7 temporadas", "Publicidade e identidade nos anos 60."], ["Fargo (2014-hoje)", "Crime antológico — 5 temporadas", "Crimes absurdos no frio de Minnesota."], ["True Detective (2014-hoje)", "Crime antológico — 4 temporadas", "A 1ª temporada é obra-prima do suspense."], ["Chernobyl (2019)", "Minissérie histórica — 5 episódios", "O desastre nuclear de 1986 contado com perfeição."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'serieclassica', aliases: ["classicodeserie"], description: 'Indicação de série clássica',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '📺 *SÉRIE CLÁSSICA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra série.';
    await responder(sock, jid, msg, texto);
  }
};
