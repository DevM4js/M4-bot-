// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Naruto Uzumaki (Naruto)", "“Eu nunca volto atrás na minha palavra. Esse é o meu jeito ninja!”", "Tema: determinação e promessa."], ["Monkey D. Luffy (One Piece)", "“Eu vou ser o Rei dos Piratas!”", "Tema: sonho declarado sem medo."], ["Goku (Dragon Ball)", "“Eu sou a esperança do universo.”", "Tema: heroísmo em batalha decisiva."], ["Vegeta (Dragon Ball)", "“Um saiyajin de elite não foge de uma luta.”", "Tema: orgulho e superação."], ["Levi Ackerman (Attack on Titan)", "“Faça a escolha da qual você menos se arrependerá.”", "Tema: decisão sob pressão."], ["Edward Elric (Fullmetal Alchemist)", "“Uma lição sem dor não tem sentido.”", "Tema: troca equivalente e aprendizado."], ["Itachi Uchiha (Naruto)", "“As pessoas vivem presas ao que aceitam como verdade.”", "Tema: realidade e percepção."], ["Saitama (One Punch Man)", "“Eu sou apenas um herói por diversão.”", "Tema: simplicidade e força absurda."], ["Tanjiro Kamado (Demon Slayer)", "“Não importa quantas vezes eu caia, eu me levanto.”", "Tema: perseverança e empatia."], ["Gojo Satoru (Jujutsu Kaisen)", "“Não se preocupe, eu sou o mais forte.”", "Tema: confiança absoluta."], ["Ash Ketchum (Pokémon)", "“Eu escolho você!”", "Tema: parceria e começo de jornada."], ["Yugi Muto (Yu-Gi-Oh!)", "“É hora do duelo!”", "Tema: desafio e estratégia."], ["Sailor Moon (Sailor Moon)", "“Em nome da Lua, eu vou te punir!”", "Tema: justiça e transformação."], ["Seiya de Pégaso (Cavaleiros do Zodíaco)", "“Queime, meu cosmo!”", "Tema: energia interior e coragem."], ["Killua Zoldyck (Hunter x Hunter)", "“Amigos de verdade não precisam de palavras.”", "Tema: amizade silenciosa."], ["L Lawliet (Death Note)", "“Se você não pode vencer o jogo, se não resolver o quebra-cabeça, você é só um perdedor.”", "Tema: lógica e competição."], ["Mikasa Ackerman (Attack on Titan)", "“Este mundo é cruel, mas também é muito bonito.”", "Tema: dor e beleza."], ["Roronoa Zoro (One Piece)", "“Nada aconteceu.”", "Tema: sacrifício silencioso pelo capitão."], ["All Might (My Hero Academia)", "“Está tudo bem agora. Por quê? Porque eu estou aqui!”", "Tema: símbolo da paz."], ["Spike Spiegel (Cowboy Bebop)", "“Seja o que for, aconteça o que acontecer.”", "Tema: desapego e destino."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'fraseanime', aliases: ["animefrase"], description: 'Frase marcante de anime famoso',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '⛩️ *FRASE DE ANIME*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $fraseanime naruto (ou outro nome) pra filtrar.';
    await responder(sock, jid, msg, texto);
  }
};
