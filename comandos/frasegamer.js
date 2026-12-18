// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["The Legend of Zelda", "“É perigoso ir sozinho! Pegue isto.”", "O velho da caverna entrega a espada a Link (1986)."], ["Super Mario Bros.", "“Obrigado, Mario! Mas nossa princesa está em outro castelo!”", "Toad no fim de cada mundo."], ["Mortal Kombat", "“Finish him!”", "Comando clássico antes do Fatality."], ["Street Fighter II", "“Hadouken!”", "Golpe assinatura de Ryu e Ken."], ["Sonic", "“Tenho que ir rápido!” (Gotta go fast)", "Lema do ouriço azul."], ["Pokémon", "“Temos que pegar todos!” (Gotta catch 'em all)", "Slogan da franquia."], ["The Witcher 3", "“O mal é o mal: menor, maior, médio...”", "Filosofia de Geralt de Rívia."], ["God of War (2018)", "“Garoto.” (Boy)", "Como Kratos chama Atreus."], ["Red Dead Redemption 2", "“Você é um bom homem, Arthur Morgan.”", "Reconhecimento tardio ao protagonista."], ["Minecraft", "“Nunca cave direto para baixo.”", "Regra de sobrevivência número um."], ["Portal", "“O bolo é uma mentira.” (The cake is a lie)", "Grafite misterioso da Aperture."], ["Half-Life", "“Acorde e sinta o cheiro das cinzas.”", "G-Man para Gordon Freeman."], ["Grand Theft Auto: San Andreas", "“Ah, merda, aqui vamos nós de novo.”", "CJ voltando a Grove Street."], ["Dark Souls", "“Você morreu.” (You Died)", "Tela mais famosa dos games difíceis."], ["Final Fantasy VII", "“Não há nada que eu não faria por você.”", "Promessa entre amigos na história de Cloud."], ["Halo", "“Finalize a luta.” (Finish the fight)", "Slogan de Halo 3."], ["Assassin's Creed", "“Nada é verdade, tudo é permitido.”", "Credo dos Assassinos."], ["The Last of Us", "“Quando você está perdido na escuridão, procure a luz.”", "Lema dos Vagalumes."], ["Resident Evil", "“Você era quase um sanduíche de Jill!”", "Dublagem clássica de Barry Burton (1996)."], ["Undertale", "“Apesar de tudo, ainda é você.”", "Mensagem de determinação do jogo."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'frasegamer', aliases: ["gamerfrase"], description: 'Frase icônica dos videogames',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎮 *FRASE GAMER*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $frasegamer zelda pra filtrar.';
    await responder(sock, jid, msg, texto);
  }
};
