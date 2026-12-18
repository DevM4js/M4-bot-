// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Violão", "Cordas", "6 cordas; o instrumento mais popular do Brasil. Afinação padrão: Mi-La-Ré-Sol-Si-Mi."], ["Guitarra", "Cordas elétricas", "Inventada nos anos 1930; símbolo do rock. Fender Stratocaster e Gibson Les Paul são ícones."], ["Piano", "Teclas", "88 teclas; inventado por Bartolomeo Cristofori por volta de 1700."], ["Bateria", "Percussão", "Kit moderno nasceu no jazz dos EUA no início do séc. XX."], ["Violino", "Cordas friccionadas", "4 cordas afinadas em Sol-Ré-La-Mi; rei da orquestra."], ["Flauta transversal", "Madeiras (metal)", "Som produzido soprando na embocadura lateral."], ["Saxofone", "Madeiras (metal)", "Inventado por Adolphe Sax em 1846; alma do jazz."], ["Trompete", "Metais", "3 pistões; Louis Armstrong e Miles Davis o eternizaram."], ["Sanfona (acordeão)", "Fole e teclas", "Alma do forró nordestino de Luiz Gonzaga."], ["Cavaquinho", "Cordas", "4 cordas de aço; coração do samba e do pagode."], ["Baixo elétrico", "Cordas", "4 cordas graves que sustentam a harmonia da banda."], ["Ukulele", "Cordas", "4 cordas havaianas; afinação Sol-Dó-Mi-Lá."], ["Berimbau", "Percussão/corda", "Instrumento da capoeira, de origem africana."], ["Pandeiro", "Percussão", "Símbolo do samba brasileiro."], ["Harpa", "Cordas", "Instrumento milenar, símbolo da Irlanda."], ["Clarinete", "Madeiras", "Palheta simples; muito usado em chorinho e jazz."], ["Violoncelo", "Cordas friccionadas", "Som grave e emotivo; Bach escreveu suítes eternas para ele."], ["Teclado / Sintetizador", "Eletrônico", "Cria sons infinitos; base da música pop e eletrônica."], ["Tamborim", "Percussão", "Pequeno tambor do samba, tocado com baqueta fina."], ["Zabumba", "Percussão", "Tambor grave do forró, tocado com duas baquetas diferentes."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'instrumentomusical', aliases: ["instrumento"], description: 'Instrumento musical explicado',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎺 *INSTRUMENTO MUSICAL*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $instrumentomusical violao pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
