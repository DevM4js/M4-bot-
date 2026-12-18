// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Cringe", "Vergonha alheia; algo constrangedor.", "“Esse vídeo dele dançando é muito cringe.”"], ["Biscoitar", "Postar foto pra receber elogios.", "“Ela postou selfie só pra biscoitar.”"], ["Flopar", "Fracassar, não fazer sucesso.", "“O lançamento flopou, ninguém comprou.”"], ["Shippar", "Torcer para um casal ficar junto.", "“Todo mundo shippa os dois.”"], ["Crush", "Paquera, pessoa por quem se tem interesse.", "“Meu crush visualizou e não respondeu.”"], ["Tankar", "Aguentar, suportar algo difícil.", "“Não tanko acordar às 5h.”"], ["Mitar", "Arrasar, fazer algo muito bem.", "“Ele mitou na apresentação.”"], ["Zuar", "Brincar, tirar sarro.", "“Para de zuar o menino.”"], ["Perrengue", "Situação difícil, sufoco.", "“Passei um perrengue pra chegar aqui.”"], ["Rolê", "Passeio, saída com amigos.", "“Bora marcar um rolê sábado?”"], ["Bagulho", "Coisa, objeto (gíria paulista).", "“Que bagulho é esse na mesa?”"], ["Mano", "Amigo, parceiro (vocativo).", "“E aí, mano, beleza?”"], ["Mina", "Garota (gíria antiga ainda viva).", "“Aquela mina da escola...”"], ["Trampo", "Trabalho.", "“Tô indo pro trampo agora.”"], ["Grana", "Dinheiro.", "“Tô sem grana esse mês.”"], ["Firmeza", "Beleza, combinado, pessoa confiável.", "“Firmeza, te encontro lá.”"], ["Suave", "Tranquilo, sem problema.", "“Suave, eu espero.”"], ["Vacilo", "Erro, mancada.", "“Foi vacilo meu, desculpa.”"], ["Da hora", "Muito bom, legal.", "“Esse tênis é da hora.”"], ["Sinistro", "Impressionante, intenso (positivo ou negativo).", "“Que jogo sinistro foi esse!”"], ["Hype", "Empolgação, expectativa alta.", "“Tô no hype pra esse lançamento.”"], ["Farmar aura", "Acumular prestígio/estilo (gíria gamer atual).", "“Ele farmou aura com aquela jogada.”"], ["Six seven (6-7)", "Meme/gíria sem sentido fixo, repetida por diversão.", "“6-7!” (só pela zoeira)"], ["Aura", "Presença, estilo, carisma.", "“Ela tem muita aura.”"], ["NPC", "Pessoa sem atitude própria, como personagem de jogo.", "“Ele só segue os outros, maior NPC.”"]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'giria', aliases: ["girias"], description: 'Gíria brasileira com significado e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🔥 *GÍRIA DO DIA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $giria cringe pra buscar uma gíria específica.';
    await responder(sock, jid, msg, texto);
  }
};
