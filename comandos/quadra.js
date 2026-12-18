// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Amor de verdade", "Quem ama de verdade / não mede distância / guarda no peito a saudade / e vive de esperança", "Rima ABAB."], ["Sertão", "No sertão de sol quente / a esperança floresce / quem planta com a gente / colhe o que merece", "Quadra nordestina."], ["Mar", "Olhei pro mar tão azul / pensei no meu bem querer / se o amor fosse luz / ninguém ia sofrer", "Quadra praiana."], ["Saudade", "Saudade é uma dor / que não tem explicação / mora dentro do peito / e aperta o coração", "Tema clássico."], ["Amizade", "Amigo de verdade / é tesouro sem preço / tá junto na tempestade / e também no começo", "Quadra da amizade."], ["Trabalho", "Quem acorda bem cedinho / pra lutar pelo seu pão / vai trilhando seu caminho / com fé no coração", "Quadra do trabalhador."], ["Festa junina", "Na festa de São João / tem fogueira e balão / quadrilha no salão / e alegria no coração", "Quadra junina."], ["Mãe", "Mãe é palavra sagrada / que Deus escreveu com amor / é luz na nossa estrada / é abrigo e é flor", "Homenagem."], ["Esperança", "Se a vida apertar / não desista, meu irmão / depois da chuva passar / vem o sol no coração", "Quadra motivacional."], ["Viola", "Minha viola chorou / na beira do ribeirão / quem ouviu se apaixonou / pela moda do sertão", "Quadra caipira."], ["Lua", "Lua bonita no céu / clareia meu caminhar / se eu pudesse, meu bem / te levava pra passear", "Quadra romântica."], ["Destino", "O destino é um rio / que corre sem parar / quem confia no fio / um dia vai chegar", "Quadra filosófica."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'quadra', aliases: ["quadras"], description: 'Quadra popular rimada sorteada',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '📜 *QUADRA RIMADA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra quadra.';
    await responder(sock, jid, msg, texto);
  }
};
