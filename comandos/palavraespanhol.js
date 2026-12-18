// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Desarrollar", "de-sa-rro-LHAR", "Desenvolver", "Quiero desarrollar una aplicación. = Quero desenvolver um aplicativo."], ["Aprovechar", "a-pro-ve-TCHAR", "Aproveitar", "Hay que aprovechar el día. = É preciso aproveitar o dia."], ["Mañana", "ma-NHA-na", "Amanhã / manhã", "Nos vemos mañana. = Nos vemos amanhã."], ["Gracias", "GRÁ-sias", "Obrigado(a)", "Muchas gracias por tu ayuda. = Muito obrigado pela sua ajuda."], ["Hermoso", "er-MO-so", "Lindo, belo", "Qué día tan hermoso. = Que dia tão lindo."], ["Trabajo", "tra-BA-rro", "Trabalho", "Voy al trabajo temprano. = Vou ao trabalho cedo."], ["Ventana", "ben-TA-na", "Janela", "Abre la ventana, por favor. = Abra a janela, por favor."], ["Calle", "CA-lhe", "Rua", "Vivo en esta calle. = Moro nesta rua."], ["Perro", "PÉ-rro", "Cachorro", "El perro es muy juguetón. = O cachorro é muito brincalhão."], ["Libro", "LI-bro", "Livro", "Este libro es interesante. = Este livro é interessante."], ["Feliz", "fe-LIS", "Feliz", "Estoy muy feliz hoy. = Estou muito feliz hoje."], ["Rápido", "RÁ-pi-do", "Rápido", "El tren es muy rápido. = O trem é muito rápido."], ["Comida", "co-MI-da", "Comida", "La comida está deliciosa. = A comida está deliciosa."], ["Amigo", "a-MI-go", "Amigo", "Él es mi mejor amigo. = Ele é meu melhor amigo."], ["Ciudad", "siu-DAD", "Cidade", "La ciudad es grande. = A cidade é grande."], ["Escuela", "es-CUE-la", "Escola", "Los niños van a la escuela. = As crianças vão à escola."], ["Dinero", "di-NE-ro", "Dinheiro", "No tengo dinero ahora. = Não tenho dinheiro agora."], ["Viaje", "BIÁ-rre", "Viagem", "¡Buen viaje! = Boa viagem!"], ["Corazón", "co-ra-SON", "Coração", "Te quiero de corazón. = Te amo de coração."], ["Mariposa", "ma-ri-PO-sa", "Borboleta", "La mariposa es azul. = A borboleta é azul."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavraespanhol', aliases: ["palavraes"], description: 'Palavra em espanhol com pronúncia e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇪🇸 *PALAVRA EM ESPANHOL*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
