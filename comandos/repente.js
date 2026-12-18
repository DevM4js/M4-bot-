// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Desafio", "Eu canto de improviso / sem papel e sem caneta / quem quiser entrar no jogo / traga rima na gaveta", "Abertura de desafio."], ["Valentia", "Não tenho medo de nada / nem de cobra nem de onça / minha viola afinada / é minha maior força", "Repente de valentia."], ["Amor", "Se amor fosse dinheiro / eu era milionário / mas amor de verdade / não cabe em nenhum armário", "Repente romântico."], ["Sertão", "Meu sertão é meu orgulho / minha terra, meu lugar / quem nasceu nesse barulho / não consegue se mudar", "Repente de raiz."], ["Humor", "Fui pescar no rio seco / voltei com peixe na mão / era peixe de papel / que achei no calçadão", "Repente engraçado."], ["Sabedoria", "Quem fala demais erra / quem escuta aprende mais / a palavra que se encerra / traz o sossego e a paz", "Repente de conselho."], ["Festa", "Hoje a festa tá bonita / tem forró até o sol nascer / quem dança não acredita / que a noite vai morrer", "Repente de festa."], ["Viola", "Minha viola é meu tesouro / meu parceiro de estrada / vale mais que prata e ouro / nessa vida abençoada", "Repente da viola."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'repente', aliases: ["repentista"], description: 'Repente nordestino improvisado',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎤 *REPENTE*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro repente.';
    await responder(sock, jid, msg, texto);
  }
};
