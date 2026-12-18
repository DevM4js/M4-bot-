// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["01/01", "Roberto Rivellino (1946)", "Craque brasileiro, tricampeão mundial."], ["08/01", "Elvis Presley (1935)", "Rei do Rock."], ["17/01", "Muhammad Ali (1942)", "Maior boxeador da história."], ["26/01", "Paul Newman (1925)", "Ator e piloto."], ["05/02", "Neymar Jr. (1992)", "Craque brasileiro."], ["05/02", "Cristiano Ronaldo (1985)", "Mesmo dia do Neymar!"], ["11/02", "Thomas Edison (1847)", "Inventor da lâmpada prática."], ["14/03", "Albert Einstein (1879)", "Pai da relatividade."], ["21/03", "Ayrton Senna (1960)", "Ídolo brasileiro da F1."], ["15/04", "Leonardo da Vinci (1452)", "Gênio renascentista."], ["23/04", "William Shakespeare (1564)", "Maior dramaturgo da língua inglesa."], ["01/05", "José de Alencar (1829)", "Escritor brasileiro."], ["13/05", "Stevie Wonder (1950)", "Lenda da música soul."], ["01/06", "Marilyn Monroe (1926)", "Ícone do cinema."], ["18/06", "Paul McCartney (1942)", "Beatle eterno."], ["28/06", "Raul Seixas (1945)", "Maluco Beleza do rock brasileiro."], ["18/07", "Nelson Mandela (1918)", "Líder sul-africano, Nobel da Paz."], ["04/08", "Barack Obama (1961)", "44º presidente dos EUA."], ["29/08", "Michael Jackson (1958)", "Rei do Pop."], ["07/09", "Buddy Holly (1936)", "Pioneiro do rock."], ["15/09", "Agatha Christie (1890)", "Rainha do romance policial."], ["23/10", "Pelé (1940)", "Rei do Futebol."], ["28/10", "Bill Gates (1955)", "Cofundador da Microsoft."], ["07/11", "Marie Curie (1867)", "Única pessoa com Nobel em duas ciências."], ["25/12", "Isaac Newton (1642)", "Pai da gravitação (calendário juliano)."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'nasceuhoje', aliases: ["aniversariofamoso"], description: 'Famosos nascidos nesta data',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    const hoje=new Date(); const dd=String(hoje.getDate()).padStart(2,'0')+'/'+String(hoje.getMonth()+1).padStart(2,'0');
    const doDia=ITENS.filter(it=>it[0].startsWith(dd));
    if(doDia.length && !busca) lista=doDia;
    const avisoData=(!busca&&!doDia.length)?'\n\n📌 Sem registro exato pra hoje ('+dd+') na tabela — vai uma curiosidade de outra data:':'';
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎂 *NASCEU NESTE DIA*\n━━━━━━━━━━━━━━━'+avisoData+'\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nTabela com datas famosas; use de novo outro dia pra ver outros.';
    await responder(sock, jid, msg, texto);
  }
};
