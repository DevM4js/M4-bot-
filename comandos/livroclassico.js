// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Dom Casmurro — Machado de Assis (1899)", "Romance brasileiro", "Capitu traiu ou não traiu? A maior dúvida da literatura brasileira."], ["Grande Sertão: Veredas — Guimarães Rosa (1956)", "Romance brasileiro", "Riobaldo, Diadorim e o sertão como universo."], ["Capitães da Areia — Jorge Amado (1937)", "Romance brasileiro", "Meninos de rua em Salvador."], ["Vidas Secas — Graciliano Ramos (1938)", "Romance brasileiro", "Fabiano, Sinhá Vitória e a cadela Baleia na seca."], ["1984 — George Orwell (1949)", "Distopia", "O Grande Irmão está vigiando você."], ["A Revolução dos Bichos — George Orwell (1945)", "Fábula política", "Animais tomam a fazenda; poder corrompe."], ["Dom Quixote — Miguel de Cervantes (1605)", "Romance espanhol", "O cavaleiro da triste figura e Sancho Pança."], ["Crime e Castigo — Dostoiévski (1866)", "Romance russo", "Raskólnikov e a culpa após um assassinato."], ["Orgulho e Preconceito — Jane Austen (1813)", "Romance inglês", "Elizabeth Bennet e Mr. Darcy."], ["O Pequeno Príncipe — Saint-Exupéry (1943)", "Fábula", "'O essencial é invisível aos olhos.'"], ["Cem Anos de Solidão — Gabriel García Márquez (1967)", "Realismo mágico", "Macondo e a família Buendía."], ["Memórias Póstumas de Brás Cubas — Machado de Assis (1881)", "Romance brasileiro", "Um defunto autor conta sua vida."], ["A Hora da Estrela — Clarice Lispector (1977)", "Romance brasileiro", "Macabéa, nordestina no Rio de Janeiro."], ["O Senhor dos Anéis — J.R.R. Tolkien (1954)", "Fantasia", "A jornada de Frodo para destruir o Um Anel."], ["Harry Potter e a Pedra Filosofal — J.K. Rowling (1997)", "Fantasia juvenil", "O menino que sobreviveu chega a Hogwarts."], ["A Divina Comédia — Dante Alighieri (1320)", "Poema épico italiano", "Inferno, Purgatório e Paraíso."], ["Os Miseráveis — Victor Hugo (1862)", "Romance francês", "Jean Valjean em busca de redenção."], ["Moby Dick — Herman Melville (1851)", "Romance americano", "Capitão Ahab e a baleia branca."], ["Drácula — Bram Stoker (1897)", "Terror gótico", "O conde vampiro da Transilvânia."], ["Frankenstein — Mary Shelley (1818)", "Terror/Ficção", "O cientista e sua criatura."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'livroclassico', aliases: ["classicodelivro"], description: 'Indicação de livro clássico',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '📚 *LIVRO CLÁSSICO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro livro.';
    await responder(sock, jid, msg, texto);
  }
};
