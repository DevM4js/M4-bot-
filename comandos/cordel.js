// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["O sertanejo", "Vou contar uma história / do sertão do meu Brasil / de um povo de memória / forte, valente e gentil", "Estrofe de abertura típica."], ["Lampião", "Lampião foi cangaceiro / temido no sertão / com seu chapéu de couro / e rifle na mão", "Tema clássico do cordel."], ["A seca", "Quando a seca castiga / o sertanejo reza / olha pro céu e suplica / que a chuva desça depressa", "Realidade nordestina."], ["Padre Cícero", "Padim Ciço do Juazeiro / santo do povo sofrido / quem visita seu cruzeiro / volta pra casa protegido", "Devoção popular."], ["O vaqueiro", "Vaqueiro de gibão / corre atrás do boi bravo / na caatinga do sertão / sem medo e sem agravo", "Figura do sertão."], ["Maria Bonita", "Maria Bonita era / mulher de muita coragem / no cangaço ela era / rainha da paisagem", "Companheira de Lampião."], ["A feira", "Na feira de Caruaru / tem de tudo um bocado / queijo, bolo e angu / e cordel pendurado", "Feira famosa de Pernambuco."], ["O repentista", "O cantador de viola / improvisa na hora / sua rima não enrola / e o povo ri e chora", "Arte do improviso."], ["Luiz Gonzaga", "Gonzagão rei do baião / com sua sanfona branca / cantou todo o sertão / e a saudade que arranca", "Homenagem ao Rei do Baião."], ["A chuva", "Quando a chuva enfim cai / no sertão ressecado / todo mundo se distrai / e o chão fica molhado", "Celebração da chuva."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'cordel', aliases: ["literaturacordel"], description: 'Verso de cordel nordestino',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🪗 *CORDEL*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro trecho.';
    await responder(sock, jid, msg, texto);
  }
};
