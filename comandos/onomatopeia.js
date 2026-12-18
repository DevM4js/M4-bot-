// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Au au", "Latido do cachorro", "O cachorro fez au au no portão."], ["Miau", "Miado do gato", "O gato miou pedindo comida."], ["Mu", "Mugido da vaca", "A vaca fez mu no pasto."], ["Quá quá", "Grasnado do pato", "Os patos fizeram quá quá no lago."], ["Piu piu", "Pio do pintinho", "O pintinho piou a manhã toda."], ["Cocoricó", "Canto do galo", "O galo cantou cocoricó às 5h."], ["Zum zum", "Zumbido da abelha", "Zum zum perto da flor."], ["Tic tac", "Som do relógio", "O tic tac marcava o silêncio."], ["Trim trim", "Toque do telefone antigo", "Trim trim! Alguém atende?"], ["Boom / Bum", "Explosão", "Bum! O foguete estourou no céu."], ["Splash", "Água espirrando", "Splash! Ele pulou na piscina."], ["Atchim", "Espirro", "Atchim! Saúde!"], ["Hahaha", "Risada", "Hahaha, essa foi boa!"], ["Toc toc", "Batida na porta", "Toc toc. Quem é?"], ["Vrum vrum", "Motor acelerando", "Vrum vrum, o carro arrancou."], ["Plim plim", "Som de sininho / notificação", "Plim plim, chegou mensagem."], ["Ronc ronc", "Ronco de quem dorme", "Ele dormiu fazendo ronc ronc."], ["Glub glub", "Bolhas na água", "Glub glub, o peixe subiu."], ["Nhac", "Mordida", "Nhac! Mordeu a maçã."], ["Pá", "Tapa ou queda seca", "Pá! O livro caiu no chão."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'onomatopeia', aliases: ["sons"], description: 'Sons escritos em português',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🔊 *ONOMATOPEIA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra.';
    await responder(sock, jid, msg, texto);
  }
};
