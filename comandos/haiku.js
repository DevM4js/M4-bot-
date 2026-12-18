// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Lua sobre o mar", "Lua sobre o mar / o vento canta baixinho / noite de verão", "Estrutura clássica 5-7-5 sílabas."], ["Chuva na janela", "Chuva na janela / o café esfria na mesa / saudade aperta", "Haicai de clima introspectivo."], ["Flor de cerejeira", "Flor de cerejeira / cai leve sobre o caminho / primavera vem", "Tema tradicional japonês (sakura)."], ["Sapo no lago", "Velho lago quieto / um sapo pula de repente / som da água ecoa", "Homenagem ao haicai famoso de Bashô."], ["Sol nascendo", "Sol nascendo cedo / o galo anuncia o dia / campo acordando", "Haicai rural brasileiro."], ["Maré baixa", "Maré bem baixinha / pegadas somem na areia / tarde dourada", "Haicai de praia."], ["Gato dormindo", "Gato dormindo / sonha com peixes no rio / tarde preguiçosa", "Haicai fofo."], ["Outono", "Folhas pelo chão / o vento leva o verão / outono chegou", "Mudança de estação."], ["Rio correndo", "Rio correndo / leva folhas e segredos / nunca volta atrás", "Metáfora do tempo."], ["Estrelas", "Céu bem estrelado / faço um pedido baixinho / noite sem lua", "Haicai noturno."], ["Borboleta", "Borboleta azul / pousa na flor do jardim / manhã de sol", "Haicai de jardim."], ["Neve distante", "Montanha branca / silêncio cobre o vale / inverno chegou", "Haicai de inverno."], ["Criança rindo", "Criança rindo / corre atrás da pipa / céu colorido", "Haicai de infância."], ["Chuva de verão", "Chuva de verão / cheiro de terra molhada / arco-íris vem", "Haicai brasileiro."], ["Lua cheia", "Lua bem redonda / ilumina o telhado / cachorro uiva", "Haicai de lua cheia."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'haiku', aliases: ["haicai"], description: 'Haicai original sorteado (5-7-5)',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🌸 *HAICAI*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro haicai.';
    await responder(sock, jid, msg, texto);
  }
};
