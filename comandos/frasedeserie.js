// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Breaking Bad", "“Eu sou o perigo.” (I am the danger)", "Walter White assumindo quem se tornou."], ["Game of Thrones", "“O inverno está chegando.”", "Lema da Casa Stark."], ["Stranger Things", "“Amigos não mentem.”", "Regra número um do grupo de Hawkins."], ["Friends", "“A gente estava dando um tempo!” (We were on a break!)", "Defesa eterna de Ross Geller."], ["The Office", "“Eu não sou supersticioso, mas sou um pouquinho sticioso.”", "Michael Scott em seu auge."], ["La Casa de Papel", "“Bella ciao!”", "Canção de resistência que virou hino da série."], ["Dark", "“A questão não é onde, mas quando.”", "Viagem no tempo da série alemã."], ["The Walking Dead", "“Nós somos os mortos-vivos.”", "Reflexão de Rick Grimes sobre sobrevivência."], ["Sherlock", "“O mundo está cheio de coisas óbvias que ninguém percebe.”", "Método de dedução de Sherlock Holmes."], ["Peaky Blinders", "“Por ordem dos Peaky Blinders!”", "Anúncio de autoridade de Thomas Shelby."], ["WandaVision", "“O que é o luto, senão o amor que persevera?”", "Fala da Visão que emocionou o público."], ["Round 6 (Squid Game)", "“Batatinha frita, um, dois, três...”", "Brincadeira infantil transformada em tensão."], ["The Big Bang Theory", "“Bazinga!”", "Bordão de Sheldon Cooper após uma pegadinha."], ["How I Met Your Mother", "“Vai ser lendário!” (Legen... wait for it... dary)", "Entusiasmo de Barney Stinson."], ["Chaves", "“Foi sem querer querendo.”", "Desculpa clássica do Chaves."], ["A Grande Família", "“Ô, Lineu!”", "Chamado da Nenê que todo brasileiro reconhece."], ["Doctor Who", "“Gerônimo!”", "Grito de guerra do Décimo Primeiro Doutor."], ["Supernatural", "“Salvar pessoas, caçar coisas: o negócio da família.”", "Lema dos irmãos Winchester."], ["Grey's Anatomy", "“Você é minha pessoa.”", "Declaração de amizade de Meredith e Cristina."], ["The Mandalorian", "“Este é o caminho.”", "Credo dos mandalorianos."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'frasedeserie', aliases: ["seriefrase"], description: 'Frase marcante de série de TV',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '📺 *FRASE DE SÉRIE*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $frasedeserie breaking pra filtrar.';
    await responder(sock, jid, msg, texto);
  }
};
