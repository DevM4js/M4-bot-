// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Alcateia", "Coletivo de lobos", "Uma alcateia atravessou a floresta."], ["Cardume", "Coletivo de peixes", "Um cardume de sardinhas brilhou no mar."], ["Enxame", "Coletivo de abelhas", "Um enxame cercou a colmeia."], ["Manada", "Coletivo de elefantes / bois", "A manada seguiu pelo rio."], ["Rebanho", "Coletivo de ovelhas / cabras", "O rebanho pastava no campo."], ["Matilha", "Coletivo de cães", "A matilha farejou a trilha."], ["Bando", "Coletivo de aves / macacos", "Um bando de pássaros cruzou o céu."], ["Constelação", "Coletivo de estrelas", "Orion é uma constelação famosa."], ["Arquipélago", "Coletivo de ilhas", "Fernando de Noronha é um arquipélago."], ["Floresta", "Coletivo de árvores", "A floresta Amazônica é a maior do mundo."], ["Biblioteca", "Coletivo de livros", "A biblioteca abriu às 8h."], ["Frota", "Coletivo de navios / ônibus", "A frota saiu do porto."], ["Esquadrilha", "Coletivo de aviões", "A esquadrilha fez acrobacias."], ["Turma", "Coletivo de alunos", "A turma toda passou de ano."], ["Plateia", "Coletivo de espectadores", "A plateia aplaudiu de pé."], ["Orquestra", "Coletivo de músicos", "A orquestra tocou Beethoven."], ["Exército", "Coletivo de soldados", "O exército marchou pela avenida."], ["Colmeia", "Coletivo de abelhas (a casa delas)", "A colmeia produziu muito mel."], ["Ninhada", "Coletivo de filhotes", "Nasceu uma ninhada de gatinhos."], ["Vara", "Coletivo de porcos", "Uma vara de porcos fuçou a lama."], ["Corja", "Coletivo de pessoas desonestas (pejorativo)", "A corja foi desmantelada."], ["Multidão", "Coletivo de pessoas", "A multidão encheu a praça."], ["Galáxia", "Coletivo de estrelas e sistemas", "A Via Láctea é nossa galáxia."], ["Molho", "Coletivo de chaves", "Perdi meu molho de chaves."], ["Réstia", "Coletivo de alhos/cebolas trançados", "Comprou uma réstia de alho na feira."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'coletivo', aliases: ["coletivos"], description: 'Coletivo de animais e coisas',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '👥 *SUBSTANTIVO COLETIVO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $coletivo lobo pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
