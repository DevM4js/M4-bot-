// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Bonjour", "bon-JÚR", "Olá / bom dia", "Bonjour, comment allez-vous ? = Olá, como você está?"], ["Merci", "mer-SÍ", "Obrigado(a)", "Merci beaucoup ! = Muito obrigado!"], ["Amour", "a-MÚR", "Amor", "L'amour est beau. = O amor é bonito."], ["Papillon", "pa-pi-IÔN", "Borboleta", "Le papillon est bleu. = A borboleta é azul."], ["Rêve", "RÉV", "Sonho", "Mon rêve est de voyager. = Meu sonho é viajar."], ["Soleil", "so-LÉI", "Sol", "Le soleil brille. = O sol brilha."], ["Lune", "LÜN", "Lua", "La lune est pleine. = A lua está cheia."], ["Maison", "me-ZÔN", "Casa", "Ma maison est grande. = Minha casa é grande."], ["Livre", "LÍVR", "Livro", "Je lis un livre. = Estou lendo um livro."], ["Chat", "CHÁ", "Gato", "Le chat dort. = O gato dorme."], ["Eau", "Ô", "Água", "Un verre d'eau, s'il vous plaît. = Um copo d'água, por favor."], ["Bonheur", "bo-NÊR", "Felicidade", "Le bonheur est simple. = A felicidade é simples."], ["Voyage", "voa-IÁJ", "Viagem", "Bon voyage ! = Boa viagem!"], ["Toujours", "tu-JÚR", "Sempre", "Je t'aimerai toujours. = Eu te amarei sempre."], ["Liberté", "li-ber-TÊ", "Liberdade", "Liberté, égalité, fraternité. = Liberdade, igualdade, fraternidade."], ["Fleur", "FLÊR", "Flor", "Une belle fleur. = Uma flor bonita."], ["Cœur", "KÊR", "Coração", "De tout mon cœur. = De todo o meu coração."], ["Demain", "de-MÃ", "Amanhã", "À demain ! = Até amanhã!"], ["Fromage", "fro-MÁJ", "Queijo", "J'aime le fromage. = Eu gosto de queijo."], ["Étoile", "e-TUÁL", "Estrela", "Une étoile brille. = Uma estrela brilha."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavrafances', aliases: ["palavrafr"], description: 'Palavra em francês com pronúncia e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇫🇷 *PALAVRA EM FRANCÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
