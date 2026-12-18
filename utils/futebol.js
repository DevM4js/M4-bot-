// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Sistema de FUTEBOL do M4: Ultimate Team (time, packs, loja de
// jogadores), pênalti PVP com botões clicáveis e partida com foto
// de GOL. Tudo no grupo, na mesma tela/mensagem do jogo, marcando
// a pessoa da vez. A escolha é no botão; o resultado aparece na
// mesma tela (o clique é apagado do grupo quando o bot é ADM,
// pra não poluir com "quero bater pra esquerda").
// Moeda própria do futebol (não mexe na economia do RPG).
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { responder } = require('./header');
const config = require('../config');
const { idDoRemetente, normalizarJid, mesmoNumeroDigitos, digitosDe,
  idsDoRemetente, mesmoUsuario, expandirIds } = require('./identidade');
const { enviarHtml, escaparHtml, nomeBot } = require('./html');
const { criarSorteador, preencher } = require('./lances');

const DB = path.join(__dirname, '..', 'database', 'futebol.json');
function lerDb() {
  try { const d = JSON.parse(fs.readFileSync(DB, 'utf8')); if (d && d.times) { if (!d.campeonatos) d.campeonatos = {}; if (!d.ligas) d.ligas = {}; return d; } } catch (e) {}
  return { times: {}, campeonatos: {}, ligas: {} };
}
function salvarDb(d) {
  try { fs.mkdirSync(path.dirname(DB), { recursive: true }); fs.writeFileSync(DB, JSON.stringify(d, null, 1)); } catch (e) { console.log('Erro futebol db:', e.message); }
}

// ── Base de jogadores ─────────────────────────────────────────────
// [nome, posição, overall, país] — raridade pelo overall:
// 88+ lenda, 80-87 ouro, 72-79 prata, abaixo bronze.
const CRAQUES = [
  // LENDAS
  ['Pelé','ATA',98,'Brasil'],['Maradona','MEI',97,'Argentina'],['Ronaldo Fenômeno','ATA',96,'Brasil'],
  ['Messi','ATA',95,'Argentina'],['Cristiano Ronaldo','ATA',95,'Portugal'],['Zidane','MEI',94,'França'],
  ['Ronaldinho Gaúcho','MEI',94,'Brasil'],['Cruyff','ATA',93,'Holanda'],['Beckenbauer','DEF',93,'Alemanha'],
  ['Maldini','DEF',92,'Itália'],['Xavi','MEI',92,'Espanha'],['Iniesta','MEI',92,'Espanha'],
  ['Romário','ATA',92,'Brasil'],['Garrincha','ATA',92,'Brasil'],['Yashin','GOL',92,'Rússia'],
  ['Buffon','GOL',91,'Itália'],['Roberto Carlos','DEF',90,'Brasil'],['Cafu','DEF',90,'Brasil'],
  ['Kaká','MEI',90,'Brasil'],['Neymar','ATA',90,'Brasil'],['Mbappé','ATA',91,'França'],
  ['Haaland','ATA',91,'Noruega'],['Vinícius Júnior','ATA',90,'Brasil'],['De Bruyne','MEI',90,'Bélgica'],
  ['Salah','ATA',89,'Egito'],['Kane','ATA',89,'Inglaterra'],['Lewandowski','ATA',89,'Polônia'],
  ['Benzema','ATA',89,'França'],['Modric','MEI',89,'Croácia'],['Van Dijk','DEF',89,'Holanda'],
  ['Alisson','GOL',89,'Brasil'],['Courtois','GOL',89,'Bélgica'],
  // OURO
  ['Yuri Alberto','ATA',84,'Brasil'],['Endrick','ATA',82,'Brasil'],['Estêvão','ATA',83,'Brasil'],
  ['Rodrygo','ATA',86,'Brasil'],['Raphinha','ATA',87,'Brasil'],['Gabriel Martinelli','ATA',84,'Brasil'],
  ['Bruno Guimarães','MEI',85,'Brasil'],['Casemiro','MEI',84,'Brasil'],['Marquinhos','DEF',86,'Brasil'],
  ['Gabriel Magalhães','DEF',86,'Brasil'],['Ederson','GOL',87,'Brasil'],['Pedro','ATA',83,'Brasil'],
  ['Arrascaeta','MEI',85,'Uruguai'],['Gerson','MEI',83,'Brasil'],['Hulk','ATA',82,'Brasil'],
  ['Gabigol','ATA',81,'Brasil'],['Veiga','MEI',81,'Brasil'],['Calleri','ATA',80,'Argentina'],
  ['Lamine Yamal','ATA',88,'Espanha'],['Bellingham','MEI',88,'Inglaterra'],['Saka','ATA',87,'Inglaterra'],
  ['Palmer','MEI',86,'Inglaterra'],['Foden','MEI',86,'Inglaterra'],['Rice','MEI',86,'Inglaterra'],
  ['Musiala','MEI',87,'Alemanha'],['Wirtz','MEI',87,'Alemanha'],['Kimmich','MEI',86,'Alemanha'],
  ['Valverde','MEI',87,'Uruguai'],['Lautaro Martínez','ATA',88,'Argentina'],['Julián Álvarez','ATA',86,'Argentina'],
  ['Mac Allister','MEI',85,'Argentina'],['Son','ATA',86,'Coreia do Sul'],['Osimhen','ATA',87,'Nigéria'],
  ['Kvaratskhelia','ATA',86,'Geórgia'],['Leão','ATA',85,'Portugal'],['Bernardo Silva','MEI',86,'Portugal'],
  ['Bruno Fernandes','MEI',86,'Portugal'],['Rúben Dias','DEF',87,'Portugal'],['Saliba','DEF',86,'França'],
  ['Griezmann','ATA',86,'França'],['Dembélé','ATA',86,'França'],['Pedri','MEI',86,'Espanha'],
  ['Rodri','MEI',88,'Espanha'],['Cubarsí','DEF',82,'Espanha'],['Donnarumma','GOL',87,'Itália'],
  ['Barella','MEI',86,'Itália'],['Hakimi','DEF',86,'Marrocos'],['Alexander-Arnold','DEF',85,'Inglaterra'],
  ['Dias','DEF',84,'Brasil'],['Militão','DEF',85,'Brasil'],['Bremer','DEF',84,'Brasil'],
  ['André','MEI',80,'Brasil'],['João Gomes','MEI',81,'Brasil'],['Luiz Henrique','ATA',82,'Brasil'],
  ['Igor Jesus','ATA',81,'Brasil'],['Savinho','ATA',82,'Brasil'],['Vitor Roque','ATA',80,'Brasil'],
  ['Marcos Leonardo','ATA',81,'Brasil'],['Evanilson','ATA',80,'Brasil'],['João Pedro','ATA',83,'Brasil'],
  ['Matheus Cunha','ATA',83,'Brasil'],['Paquetá','MEI',82,'Brasil'],['Andreas Pereira','MEI',80,'Brasil'],
  ['Weverton','GOL',81,'Brasil'],['Bento','GOL',80,'Brasil'],['John','GOL',80,'Brasil'],
  ['Arana','DEF',80,'Brasil'],['Wesley','DEF',80,'Brasil'],['Murillo','DEF',82,'Brasil'],
  ['Léo Pereira','DEF',80,'Brasil'],['Fabrício Bruno','DEF',80,'Brasil'],['Ayrton Lucas','DEF',80,'Brasil'],
  ['Paulinho','ATA',81,'Brasil'],['Tiquinho Soares','ATA',80,'Brasil'],['Flaco López','ATA',80,'Argentina'],
  ['Cano','ATA',80,'Argentina'],['Suárez','ATA',83,'Uruguai'],['De La Cruz','MEI',82,'Uruguai'],
  ['Piquerez','DEF',80,'Uruguai'],['Varela','DEF',80,'Uruguai'],['Rossi','GOL',80,'Argentina'],
  ['Memphis Depay','ATA',82,'Holanda'],['Gakpo','ATA',84,'Holanda'],['De Jong','MEI',85,'Holanda'],
  ['Xavi Simons','MEI',83,'Holanda'],['Isak','ATA',86,'Suécia'],['Gyökeres','ATA',85,'Suécia'],
  ['Odegaard','MEI',87,'Noruega'],['Sorloth','ATA',83,'Noruega'],['Hojlund','ATA',81,'Dinamarca'],
  ['Eriksen','MEI',81,'Dinamarca'],['Hjulmand','MEI',81,'Dinamarca'],['Kubo','ATA',82,'Japão'],
  ['Mitoma','ATA',83,'Japão'],['Endo','MEI',80,'Japão'],['Kim Min-jae','DEF',84,'Coreia do Sul'],
  ['Kang-in Lee','MEI',81,'Coreia do Sul'],['Pulisic','ATA',84,'Estados Unidos'],['McKennie','MEI',81,'Estados Unidos'],
  ['Davies','DEF',83,'Canadá'],['David','ATA',83,'Canadá'],['Lozano','ATA',80,'México'],
  ['Giménez','ATA',82,'México'],['Davinson Sánchez','DEF',80,'Colômbia'],['Luis Díaz','ATA',85,'Colômbia'],
  ['James Rodríguez','MEI',81,'Colômbia'],['Caicedo','MEI',84,'Equador'],['Pacho','DEF',82,'Equador'],
  ['Estupiñán','DEF',80,'Equador'],['Almirón','ATA',80,'Paraguai'],['Enciso','ATA',80,'Paraguai'],
  ['Darwin Núñez','ATA',82,'Uruguai'],['Bentancur','MEI',81,'Uruguai'],['Ugarte','MEI',82,'Uruguai'],
  ['Araújo','DEF',85,'Uruguai'],['Vina','DEF',80,'Uruguai'],['Kudus','MEI',83,'Gana'],
  ['Partey','MEI',82,'Gana'],['Mbeumo','ATA',83,'Camarões'],['Anguissa','MEI',82,'Camarões'],
  ['Lookman','ATA',83,'Nigéria'],['Iwobi','MEI',80,'Nigéria'],['Salah','ATA',89,'Egito'],
  ['Marmoush','ATA',84,'Egito'],['Hakimi','DEF',86,'Marrocos'],['Brahim Díaz','MEI',83,'Marrocos'],
  ['En-Nesyri','ATA',81,'Marrocos'],['Mahrez','ATA',83,'Argélia'],['Bennacer','MEI',81,'Argélia'],
  ['Sarr','ATA',80,'Senegal'],['Mané','ATA',83,'Senegal'],['Jackson','ATA',81,'Senegal'],
  ['Oblak','GOL',87,'Eslovênia'],['Sesko','ATA',83,'Eslovênia'],['Modric','MEI',89,'Croácia'],
  ['Gvardiol','DEF',85,'Croácia'],['Kovacic','MEI',82,'Croácia'],['Perisic','ATA',81,'Croácia'],
  ['Vlahovic','ATA',83,'Sérvia'],['Mitrovic','ATA',82,'Sérvia'],['Milinkovic-Savic','MEI',83,'Sérvia'],
  ['Zielinski','MEI',82,'Polônia'],['Szczesny','GOL',83,'Polônia'],['Schick','ATA',82,'Tchéquia'],
  ['Soucek','MEI',81,'Tchéquia'],['Hlozek','ATA',80,'Tchéquia'],['Szoboszlai','MEI',84,'Hungria'],
  ['Kerkez','DEF',81,'Hungria'],['Hakan Calhanoglu','MEI',85,'Turquia'],['Arda Güler','MEI',83,'Turquia'],
  ['Kenan Yildiz','ATA',82,'Turquia'],['Kvaratskhelia','ATA',86,'Geórgia'],['Mamardashvili','GOL',83,'Geórgia'],
  ['Mikautadze','ATA',80,'Geórgia'],['Dovbyk','ATA',82,'Ucrânia'],['Zinchenko','DEF',81,'Ucrânia'],
  ['Sudakov','MEI',80,'Ucrânia'],['Trubin','GOL',81,'Ucrânia'],['Dragusin','DEF',80,'Romênia'],
  ['Ratiu','DEF',80,'Romênia'],['Pavlidis','ATA',81,'Grécia'],['Tsimikas','DEF',80,'Grécia'],
  ['Ioannidis','ATA',80,'Grécia'],['Lunin','GOL',81,'Ucrânia'],['Alaba','DEF',83,'Áustria'],
  ['Sabitzer','MEI',81,'Áustria'],['Laimer','MEI',81,'Áustria'],['Baumgartner','MEI',80,'Áustria'],
  ['Xhaka','MEI',83,'Suíça'],['Akanji','DEF',83,'Suíça'],['Embolo','ATA',80,'Suíça'],
  ['Kobel','GOL',84,'Suíça'],['De Ketelaere','MEI',82,'Bélgica'],['Doku','ATA',83,'Bélgica'],
  ['Tielemans','MEI',82,'Bélgica'],['Onana','MEI',81,'Bélgica'],['Openda','ATA',82,'Bélgica'],
  ['Lukaku','ATA',82,'Bélgica'],['Trossard','ATA',83,'Bélgica'],['Robertson','DEF',83,'Escócia'],
  ['McTominay','MEI',83,'Escócia'],['Gilmour','MEI',80,'Escócia'],['Ferguson','MEI',80,'Escócia'],
  ['Bale','ATA',84,'País de Gales'],['Johnson','ATA',81,'País de Gales'],['Wilson','ATA',80,'País de Gales'],
  ['Kelleher','GOL',81,'Irlanda'],['Collins','DEF',80,'Irlanda'],['Ferguson','ATA',80,'Irlanda'],
  ['Guirassy','ATA',84,'Guiné'],['Duran','ATA',81,'Colômbia'],['Rios','MEI',80,'Colômbia'],
  ['Arias','ATA',80,'Colômbia'],['Vargas','GOL',80,'Colômbia'],['Mina','DEF',80,'Colômbia'],
];
// Prata/bronze: nomes próprios do mundo todo (desconhecidos de verdade
// no espírito do Ultimate Team), gerados de forma fixa/determinística.
const NOMES = ['Lucas','Miguel','Arthur','Gabriel','Rafael','Enzo','Matheus','Pedro','Thiago','Felipe',
 'João','Carlos','André','Bruno','Diego','Igor','Kaique','Leandro','Marcelo','Nathan','Otávio','Paulo',
 'Renan','Samuel','Victor','Wesley','Yuri','Alan','Breno','Caio','Danilo','Eduardo','Fabio','Gustavo',
 'Henrique','Ivan','Jonas','Kevin','Leonardo','Marcos','Nicolas','Osvaldo','Patrick','Ramon','Sandro',
 'Tales','Uelton','Vinicius','Wagner','Alex','Bryan','Cristian','Davi','Erick','Fernando','Giovanni',
 'Hugo','Iago','Jorge','Kleber','Luciano','Murilo','Nelson','Orlando','Pablo','Ricardo','Sergio',
 'Tomas','Uriel','Vagner','Wallace','Yago','Zeca','Adriano','Betinho','Cícero','Dênis','Edson','Fabrício',
 'Gilberto','Heitor','Icaro','Jeferson','Kauan','Luan','Márcio','Natan','Odair','Péricles','Rian','Silas'];
const SOBRENOMES = ['Silva','Santos','Oliveira','Souza','Costa','Pereira','Almeida','Ferreira','Rodrigues',
 'Gomes','Martins','Araújo','Ribeiro','Carvalho','Teixeira','Moreira','Correia','Cardoso','Rocha','Dias',
 'Nascimento','Andrade','Freitas','Barbosa','Pinto','Cavalcanti','Monteiro','Fernandes','Barros','Vieira',
 'Melo','Campos','Farias','Sales','Peixoto','Macedo','Batista','Ramos','Reis','Moraes','Azevedo',
 'Kowalski','Novak','Horvat','Nagy','Popov','Ivanov','Petrov','Smirnov','Kovac','Toth','Balik','Dube',
 'Okafor','Mensah','Diallo','Traore','Keita','Sow','Bah','Camara','Ndiaye','Fall','Sarr','Gueye',
 'Tanaka','Sato','Suzuki','Takahashi','Watanabe','Yamamoto','Nakamura','Kobayashi','Ito','Kato',
 'Kim','Lee','Park','Choi','Kang','Cho','Yoon','Shin','Han','Kwon','Garcia','Martinez','Lopez',
 'Gonzalez','Perez','Rodriguez','Sanchez','Ramirez','Torres','Flores','Rivera','Vasquez','Reyes',
 'Muller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Hoffmann','Schulz',
 'Rossi','Russo','Ferrari','Greco','Marino','Moretti','Conti','Fitzgerald','OBrien','Murphy','Kelly',
 'Dubois','Moreau','Laurent','Simon','Michel','Lefebvre','Leroy','Roux','David','Bertrand'];
const PAISES = ['Brasil','Argentina','Uruguai','Colômbia','Chile','Peru','Paraguai','Equador','México',
 'Estados Unidos','Canadá','Portugal','Espanha','França','Alemanha','Itália','Inglaterra','Holanda',
 'Bélgica','Croácia','Polônia','Turquia','Japão','Coreia do Sul','Nigéria','Gana','Senegal','Marrocos',
 'Egito','Camarões','Austrália','Nova Zelândia','Índia','China','Indonésia','Vietnã','Tailândia','Filipinas'];
const POSICOES = ['GOL','DEF','DEF','DEF','DEF','MEI','MEI','MEI','MEI','ATA','ATA','ATA'];
function raridade(overall) { return overall >= 88 ? 'lenda' : overall >= 80 ? 'ouro' : overall >= 72 ? 'prata' : 'bronze'; }
const JOGADORES = [];
{
  const vistos = new Set();
  for (const [nome, pos, ov, pais] of CRAQUES) {
    if (vistos.has(nome)) continue; vistos.add(nome);
    JOGADORES.push({ id: 'j' + JOGADORES.length, nome, pos, overall: ov, pais, raridade: raridade(ov) });
  }
  // 420 desconhecidos: prata (72-79) e bronze (58-71)
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 420; i++) {
    let nome;
    do { nome = NOMES[Math.floor(rnd() * NOMES.length)] + ' ' + SOBRENOMES[Math.floor(rnd() * SOBRENOMES.length)]; }
    while (vistos.has(nome));
    vistos.add(nome);
    const prata = i < 180;
    const ov = prata ? 72 + Math.floor(rnd() * 8) : 58 + Math.floor(rnd() * 14);
    JOGADORES.push({ id: 'j' + JOGADORES.length, nome, pos: POSICOES[Math.floor(rnd() * POSICOES.length)],
      overall: ov, pais: PAISES[Math.floor(rnd() * PAISES.length)], raridade: raridade(ov) });
  }
  // 90 bem fracos (overall 48-64): é com eles que o time já nasce
  // preenchido no $criartime — formação completa, mas fraquinha,
  // pra pessoa ir melhorando nos packs grátis e substituições.
  // Vão no FIM da base pra não mudar o ID de ninguém já salvo.
  for (let i = 0; i < 90; i++) {
    let nome;
    do { nome = NOMES[Math.floor(rnd() * NOMES.length)] + ' ' + SOBRENOMES[Math.floor(rnd() * SOBRENOMES.length)]; }
    while (vistos.has(nome));
    vistos.add(nome);
    const ov = 48 + Math.floor(rnd() * 17);
    JOGADORES.push({ id: 'j' + JOGADORES.length, nome, pos: POSICOES[i % POSICOES.length],
      overall: ov, pais: PAISES[Math.floor(rnd() * PAISES.length)], raridade: raridade(ov) });
  }
}
// ── Packs de time (loja, preço alto) ─────────────────────────────
// Elenco de cada clube grande: quem já existe na base só ganha a
// marca do clube (ID não muda, nada salvo quebra); quem falta entra
// no FIM da base. Comprar o pack entrega TODOS os jogadores do time.
const CLUBES = [
  { chave: 'barcelona', nome: 'Barcelona', emoji: '🔵🔴', preco: 30000, jogadores: [
    ['Ter Stegen','GOL',87,'Alemanha'],['Szczesny','GOL',83,'Polônia'],['Cubarsí','DEF',82,'Espanha'],
    ['Araújo','DEF',85,'Uruguai'],['Koundé','DEF',85,'França'],['Balde','DEF',82,'Espanha'],
    ['Pedri','MEI',86,'Espanha'],['De Jong','MEI',85,'Holanda'],['Gavi','MEI',83,'Espanha'],
    ['Dani Olmo','MEI',84,'Espanha'],['Fermín López','MEI',82,'Espanha'],['Lamine Yamal','ATA',88,'Espanha'],
    ['Raphinha','ATA',87,'Brasil'],['Lewandowski','ATA',89,'Polônia'],['Ferran Torres','ATA',82,'Espanha'],
    ['Rashford','ATA',83,'Inglaterra'] ] },
  { chave: 'realmadrid', nome: 'Real Madrid', emoji: '⚪👑', preco: 30000, jogadores: [
    ['Courtois','GOL',89,'Bélgica'],['Lunin','GOL',81,'Ucrânia'],['Militão','DEF',85,'Brasil'],
    ['Rüdiger','DEF',86,'Alemanha'],['Huijsen','DEF',82,'Espanha'],['Alexander-Arnold','DEF',85,'Inglaterra'],
    ['Carreras','DEF',81,'Espanha'],['Bellingham','MEI',88,'Inglaterra'],['Valverde','MEI',87,'Uruguai'],
    ['Tchouaméni','MEI',84,'França'],['Arda Güler','MEI',83,'Turquia'],['Vinícius Júnior','ATA',90,'Brasil'],
    ['Mbappé','ATA',91,'França'],['Rodrygo','ATA',86,'Brasil'],['Endrick','ATA',82,'Brasil'],
    ['Brahim Díaz','MEI',83,'Marrocos'] ] },
  { chave: 'mancity', nome: 'Manchester City', emoji: '🩵', preco: 25000, jogadores: [
    ['Donnarumma','GOL',87,'Itália'],['Trafford','GOL',80,'Inglaterra'],['Rúben Dias','DEF',87,'Portugal'],
    ['Gvardiol','DEF',85,'Croácia'],['Stones','DEF',83,'Inglaterra'],['Lewis','DEF',80,'Inglaterra'],
    ['Rodri','MEI',88,'Espanha'],['Reijnders','MEI',84,'Holanda'],['Bernardo Silva','MEI',86,'Portugal'],
    ['Foden','MEI',86,'Inglaterra'],['Cherki','MEI',83,'França'],['Doku','ATA',83,'Bélgica'],
    ['Haaland','ATA',91,'Noruega'],['Marmoush','ATA',84,'Egito'],['Savinho','ATA',82,'Brasil'],
    ['Bobb','ATA',80,'Noruega'] ] },
  { chave: 'corinthians', nome: 'Corinthians', emoji: '⚫⚪', preco: 15000, jogadores: [
    ['Hugo Souza','GOL',81,'Brasil'],['Felipe Longo','GOL',74,'Brasil'],['Gustavo Henrique','DEF',78,'Brasil'],
    ['André Ramalho','DEF',77,'Brasil'],['Matheuzinho','DEF',78,'Brasil'],['Angileri','DEF',76,'Argentina'],
    ['Raniele','MEI',77,'Brasil'],['Breno Bidon','MEI',78,'Brasil'],['Carrillo','MEI',79,'Peru'],
    ['Rodrigo Garro','MEI',81,'Argentina'],['Memphis Depay','ATA',82,'Holanda'],['Yuri Alberto','ATA',84,'Brasil'],
    ['Romero','ATA',78,'Paraguai'],['Talles Magno','ATA',77,'Brasil'],['Gui Negão','ATA',76,'Brasil'],
    ['Vitinho','ATA',77,'Brasil'] ] },
  { chave: 'flamengo', nome: 'Flamengo', emoji: '🔴⚫', preco: 15000, jogadores: [
    ['Rossi','GOL',80,'Argentina'],['Dyogo Alves','GOL',72,'Brasil'],['Léo Pereira','DEF',80,'Brasil'],
    ['Léo Ortiz','DEF',81,'Brasil'],['Varela','DEF',80,'Uruguai'],['Ayrton Lucas','DEF',80,'Brasil'],
    ['Pulgar','MEI',80,'Chile'],['De La Cruz','MEI',82,'Uruguai'],['Arrascaeta','MEI',85,'Uruguai'],
    ['Saúl','MEI',80,'Espanha'],['Samuel Lino','ATA',81,'Brasil'],['Pedro','ATA',83,'Brasil'],
    ['Bruno Henrique','ATA',80,'Brasil'],['Luiz Araújo','ATA',80,'Brasil'],['Cebolinha','ATA',79,'Brasil'],
    ['Plata','ATA',80,'Equador'] ] },
  { chave: 'palmeiras', nome: 'Palmeiras', emoji: '🟢⚪', preco: 15000, jogadores: [
    ['Weverton','GOL',81,'Brasil'],['Carlos Miguel','GOL',79,'Brasil'],['Gustavo Gómez','DEF',82,'Paraguai'],
    ['Murilo','DEF',81,'Brasil'],['Piquerez','DEF',80,'Uruguai'],['Giay','DEF',77,'Argentina'],
    ['Aníbal Moreno','MEI',79,'Argentina'],['Andreas Pereira','MEI',80,'Brasil'],['Veiga','MEI',81,'Brasil'],
    ['Maurício','MEI',80,'Brasil'],['Felipe Anderson','MEI',80,'Brasil'],['Paulinho','ATA',81,'Brasil'],
    ['Vitor Roque','ATA',80,'Brasil'],['Flaco López','ATA',80,'Argentina'],['Ramón Sosa','ATA',79,'Paraguai'],
    ['Allan','ATA',78,'Brasil'] ] },
  { chave: 'bayern', nome: 'Bayern de Munique', emoji: '🔴⚪', preco: 28000, jogadores: [
    ['Neuer','GOL',87,'Alemanha'],['Urbig','GOL',76,'Alemanha'],['Upamecano','DEF',84,'França'],
    ['Kim Min-jae','DEF',84,'Coreia do Sul'],['Davies','DEF',83,'Canadá'],['Laimer','DEF',82,'Áustria'],
    ['Kimmich','MEI',86,'Alemanha'],['Goretzka','MEI',83,'Alemanha'],['Musiala','MEI',87,'Alemanha'],
    ['Pavlovic','MEI',80,'Alemanha'],['Olise','ATA',85,'França'],['Kane','ATA',89,'Inglaterra'],
    ['Luis Díaz','ATA',85,'Colômbia'],['Gnabry','ATA',83,'Alemanha'],['Jackson','ATA',81,'Senegal'],
    ['Karl','ATA',77,'Alemanha'] ] },
  { chave: 'dortmund', nome: 'Borussia Dortmund', emoji: '🟡⚫', preco: 22000, jogadores: [
    ['Kobel','GOL',85,'Suíça'],['Meyer','GOL',75,'Alemanha'],['Schlotterbeck','DEF',84,'Alemanha'],
    ['Anton','DEF',81,'Alemanha'],['Ryerson','DEF',80,'Noruega'],['Bensebaini','DEF',80,'Argélia'],
    ['Sabitzer','MEI',82,'Áustria'],['Nmecha','MEI',81,'Alemanha'],['Brandt','MEI',83,'Alemanha'],
    ['Bellingham Jobe','MEI',80,'Inglaterra'],['Adeyemi','ATA',83,'Alemanha'],['Guirassy','ATA',85,'Guiné'],
    ['Beier','ATA',81,'Alemanha'],['Duranville','ATA',77,'Bélgica'],['Silva Fábio','ATA',80,'Portugal'],
    ['Gross','MEI',81,'Alemanha'] ] },
  { chave: 'saopaulo', nome: 'São Paulo', emoji: '🔴⚪⚫', preco: 15000, jogadores: [
    ['Rafael','GOL',80,'Brasil'],['Jandrei','GOL',74,'Brasil'],['Arboleda','DEF',79,'Equador'],
    ['Alan Franco','DEF',78,'Argentina'],['Ferraresi','DEF',77,'Venezuela'],['Cédric','DEF',75,'Portugal'],
    ['Alisson','MEI',78,'Brasil'],['Pablo Maia','MEI',78,'Brasil'],['Marcos Antônio','MEI',78,'Brasil'],
    ['Lucas Moura','MEI',80,'Brasil'],['Oscar','MEI',80,'Brasil'],['Calleri','ATA',80,'Argentina'],
    ['Luciano','ATA',79,'Brasil'],['Ferreira','ATA',77,'Brasil'],['André Silva','ATA',77,'Brasil'],
    ['Tapia','ATA',76,'Peru'] ] },
];

for (const clube of CLUBES) {
  clube.elenco = clube.jogadores.map(([nome, pos, ov, pais]) => {
    let j = JOGADORES.find(x => x.nome === nome);
    if (!j) {
      j = { id: 'j' + JOGADORES.length, nome, pos, overall: ov, pais, raridade: raridade(ov) };
      JOGADORES.push(j);
    }
    j.clube = clube.nome;
    return j;
  });
}

// Mais craques na base (pedido do dono): entram no FIM, ID novo,
// sem mudar o ID de ninguem ja salvo no elenco das pessoas.
const EXTRAS_BASE = [
  ['Wirtz Florian','MEI',87,'Alemanha'],['Sane','ATA',84,'Alemanha'],['Havertz','ATA',84,'Alemanha'],
  ['Watkins','ATA',84,'Inglaterra'],['Bowen','ATA',83,'Inglaterra'],['Eze','MEI',83,'Inglaterra'],
  ['Maddison','MEI',83,'Inglaterra'],['Grealish','ATA',83,'Inglaterra'],['Toney','ATA',82,'Inglaterra'],
  ['Rashford Marcus','ATA',83,'Inglaterra'],['Mount','MEI',82,'Inglaterra'],['Mainoo','MEI',80,'Inglaterra'],
  ['Yamal Lamine','ATA',88,'Espanha'],['Nico Williams','ATA',85,'Espanha'],['Zubimendi','MEI',84,'Espanha'],
  ['Baena','MEI',82,'Espanha'],['Morata','ATA',81,'Espanha'],['Oyarzabal','ATA',82,'Espanha'],
  ['Barcola','ATA',84,'França'],['Doué','ATA',83,'França'],['Thuram','ATA',84,'França'],
  ['Kolo Muani','ATA',82,'França'],['Camavinga','MEI',83,'França'],['Zaïre-Emery','MEI',81,'França'],
  ['Leao Rafael','ATA',85,'Portugal'],['Neto','ATA',83,'Portugal'],['Conceição','ATA',81,'Portugal'],
  ['Vitinha','MEI',86,'Portugal'],['Neves João','MEI',83,'Portugal'],['Inácio','DEF',82,'Portugal'],
  ['Lautaro','ATA',88,'Argentina'],['Dybala','ATA',85,'Argentina'],['MacAllister','MEI',85,'Argentina'],
  ['Enzo Fernández','MEI',85,'Argentina'],['Romero Cuti','DEF',85,'Argentina'],['Martínez Dibu','GOL',87,'Argentina'],
  ['Valverde Fede','MEI',87,'Uruguai'],['Núñez','ATA',83,'Uruguai'],['Ugarte','MEI',82,'Uruguai'],
  ['Bentancur','MEI',82,'Uruguai'],['Araujo Ronald','DEF',85,'Uruguai'],['Olivera','DEF',79,'Uruguai'],
  ['Vini Jr','ATA',90,'Brasil'],['Endrick Felipe','ATA',82,'Brasil'],['Estevao','ATA',83,'Brasil'],
  ['Luiz Henrique BH','ATA',82,'Brasil'],['Igor Thiago','ATA',81,'Brasil'],['Joao Pedro Brighton','ATA',83,'Brasil'],
  ['Murillo Nottingham','DEF',82,'Brasil'],['Berald','DEF',79,'Brasil'],['Andre Santos','MEI',79,'Brasil'],
  ['Gabriel Sara','MEI',79,'Brasil'],['Danilo Palmeiras','MEI',78,'Brasil'],['Wesley Flamengo','DEF',80,'Brasil'],
  ['Gerson Zenit','MEI',83,'Brasil'],['Everton Cebolinha','ATA',79,'Brasil'],['Kaio Jorge','ATA',80,'Brasil'],
  ['Matheus Pereira','MEI',79,'Brasil'],['Veiga Raphael','MEI',81,'Brasil'],['Hulk Paraíba','ATA',82,'Brasil'],
  ['Son Heungmin','ATA',86,'Coreia do Sul'],['Kubo Takefusa','ATA',82,'Japão'],['Mitoma Kaoru','ATA',83,'Japão'],
  ['Osimhen Victor','ATA',87,'Nigéria'],['Lookman','ATA',83,'Nigéria'],['Kudus','MEI',83,'Gana'],
  ['Partey','MEI',82,'Gana'],['Sarr Ismaila','ATA',80,'Senegal'],['Mane','ATA',84,'Senegal'],
  ['Mahrez','ATA',84,'Argélia'],['Salah Mohamed','ATA',89,'Egito'],['Marmoush Omar','ATA',84,'Egito'],
  ['Gyokeres','ATA',85,'Suécia'],['Isak Alexander','ATA',86,'Suécia'],['Odegaard Martin','MEI',87,'Noruega'],
  ['Sorloth Alexander','ATA',83,'Noruega'],['Hojlund Rasmus','ATA',81,'Dinamarca'],['Damsgaard','MEI',80,'Dinamarca'],
  ['Pulisic Christian','ATA',84,'Estados Unidos'],['Reyna','MEI',79,'Estados Unidos'],['David Jonathan','ATA',83,'Canadá'],
  ['Lozano Hirving','ATA',80,'México'],['Gimenez Santiago','ATA',82,'México'],['Davies Alphonso','DEF',83,'Canadá'],
  ['Luis Diaz Liverpool','ATA',85,'Colômbia'],['James Rodríguez','MEI',81,'Colômbia'],['Arias Jhon','ATA',80,'Colômbia'],
  ['Caicedo','MEI',85,'Equador'],['Hincapié','DEF',83,'Equador'],['Estupiñán','DEF',81,'Equador'],
  ['Enciso','ATA',80,'Paraguai'],['Almirón','ATA',80,'Paraguai'],['Gómez Gustavo','DEF',82,'Paraguai'],
  ['Vidal','MEI',79,'Chile'],['Sánchez Alexis','ATA',80,'Chile'],['Pulgar Erick','MEI',80,'Chile'],
  ['Guerrero','ATA',77,'Peru'],['Lapadula','ATA',77,'Peru'],['Carrillo André','MEI',79,'Peru'],
];
for (const [nome, pos, ov, pais] of EXTRAS_BASE) {
  if (JOGADORES.some(x => x.nome === nome)) continue;
  JOGADORES.push({ id: 'j' + JOGADORES.length, nome, pos, overall: ov, pais, raridade: raridade(ov) });
}
const POR_ID = new Map(JOGADORES.map(j => [j.id, j]));
const PRECO = { bronze: 100, prata: 400, ouro: 1500, lenda: 6000 };
const PRECO_PACK = { prata: 500, ouro: 2000, lenda: 8000 };
const LIMITE_ELENCO = 30, LIMITE_PRINCIPAL = 11, LIMITE_RESERVA = 7;
function precoJogador(j) { return Math.round(PRECO[j.raridade] * (0.7 + (j.overall % 10) / 20)); }
function sortear(rar, excluir) {
  let pool = JOGADORES.filter(j => j.raridade === rar && !(excluir && excluir.has(j.id)));
  if (!pool.length) pool = JOGADORES.filter(j => !(excluir && excluir.has(j.id)));
  return pool[Math.floor(Math.random() * pool.length)];
}
function emojiRar(r) { return { lenda: '👑', ouro: '🥇', prata: '🥈', bronze: '🥉' }[r] || '⚽'; }
const VALOR_RAR = { bronze: 1, prata: 2, ouro: 3, lenda: 4 };
function rotuloRar(r) { return { lenda: 'LENDA', ouro: 'OURO', prata: 'PRATA', bronze: 'BRONZE' }[r] || r; }
// Pack com raridade de verdade: pack melhor = chance de vir acima.
// Lenda garante 1 lenda; ouro pode vir lenda; prata pode vir ouro.
// excluir: ids que a pessoa ja tem (ou que ja sairam neste pack) —
// jogador repetido no elenco nao pode: o sorteio foge deles.
function sortearPack(rar, excluir) {
  const usados = new Set(excluir || []);
  const pegar = r2 => { const j = sortear(r2, usados); usados.add(j.id); return j; };
  const r = Math.random;
  if (rar === 'lenda') return [pegar('lenda'), pegar('ouro'), pegar('ouro')];
  if (rar === 'ouro') return [r() < 0.18 ? pegar('lenda') : pegar('ouro'), pegar('ouro'),
    r() < 0.5 ? pegar('ouro') : pegar('prata')];
  return [r() < 0.15 ? pegar('ouro') : pegar('prata'), pegar('prata'),
    r() < 0.4 ? pegar('prata') : pegar('bronze')];
}

// ── Foto/cartão em PNG desenhado no código (sem biblioteca) ──────
const FONTE = {
A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',
C:'01110 10001 10000 10000 10000 10001 01110',D:'11100 10010 10001 10001 10001 10010 11100',
E:'11111 10000 10000 11110 10000 10000 11111',F:'11111 10000 10000 11110 10000 10000 10000',
G:'01110 10001 10000 10111 10001 10001 01111',H:'10001 10001 10001 11111 10001 10001 10001',
I:'01110 00100 00100 00100 00100 00100 01110',J:'00111 00010 00010 00010 00010 10010 01100',
K:'10001 10010 10100 11000 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',
M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10011 10001 10001 10001',
O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',
Q:'01110 10001 10001 10001 10101 10010 01101',R:'11110 10001 10001 11110 10100 10010 10001',
S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',
U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 10001 01010 00100',
W:'10001 10001 10001 10101 10101 11011 10001',X:'10001 01010 00100 00100 00100 01010 10001',
Y:'10001 01010 00100 00100 00100 00100 00100',Z:'11111 00001 00010 00100 01000 10000 11111',
'0':'01110 10001 10011 10101 11001 10001 01110','1':'00100 01100 00100 00100 00100 00100 01110',
'2':'01110 10001 00001 00110 01000 10000 11111','3':'11111 00010 00100 00010 00001 10001 01110',
'4':'00010 00110 01010 10010 11111 00010 00010','5':'11111 10000 11110 00001 00001 10001 01110',
'6':'00110 01000 10000 11110 10001 10001 01110','7':'11111 00001 00010 00100 01000 01000 01000',
'8':'01110 10001 10001 01110 10001 10001 01110','9':'01110 10001 10001 01111 00001 00010 01100',
' ':'00000 00000 00000 00000 00000 00000 00000','-':'00000 00000 00000 01110 00000 00000 00000',
'.':'00000 00000 00000 00000 00000 01100 01100',':':'00000 01100 01100 00000 01100 01100 00000',
"'":'00100 00100 01000 00000 00000 00000 00000','!':'00100 00100 00100 00100 00100 00000 00100',
'/':'00001 00010 00010 00100 01000 01000 10000','+':'00000 00100 00100 01110 00100 00100 00000',
'(':'00010 00100 01000 01000 01000 00100 00010',')':'01000 00100 00010 00010 00010 00100 01000',
};
function semAcento(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); }
const CRC_T = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xFFFFFFFF; for (const b of buf) c = CRC_T[(c ^ b) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function chunk(tipo, dados) {
  const len = Buffer.alloc(4); len.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo), dados]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([len, corpo, crc]);
}
function tela(w, h) {
  const px = new Uint8Array(w * h * 3);
  const api = { w, h, px,
    ret(x, y, rw, rh, cor) { for (let j = Math.max(0, y); j < Math.min(h, y + rh); j++) for (let i = Math.max(0, x); i < Math.min(w, x + rw); i++) { const o = (j * w + i) * 3; px[o] = cor[0]; px[o + 1] = cor[1]; px[o + 2] = cor[2]; } },
    circ(cx, cy, r, cor) { for (let j = cy - r; j <= cy + r; j++) for (let i = cx - r; i <= cx + r; i++) if ((i - cx) ** 2 + (j - cy) ** 2 <= r * r && i >= 0 && j >= 0 && i < w && j < h) { const o = (j * w + i) * 3; px[o] = cor[0]; px[o + 1] = cor[1]; px[o + 2] = cor[2]; } },
    texto(txt, x, y, escala, cor) {
      let cx = x;
      for (const ch of semAcento(txt)) {
        const g = FONTE[ch] || FONTE[' '];
        g.split(' ').forEach((linha, ly) => { [...linha].forEach((bit, lx) => { if (bit === '1') api.ret(cx + lx * escala, y + ly * escala, escala, escala, cor); }); });
        cx += 6 * escala;
      }
      return cx - x;
    },
    textoCentro(txt, y, escala, cor) { const larg = semAcento(txt).length * 6 * escala - escala; api.texto(txt, Math.round((w - larg) / 2), y, escala, cor); },
    png() {
      const raw = Buffer.alloc(h * (1 + w * 3));
      for (let j = 0; j < h; j++) { raw[j * (1 + w * 3)] = 0; Buffer.from(px.buffer, j * w * 3, w * 3).copy(raw, j * (1 + w * 3) + 1); }
      const ihdr = Buffer.alloc(13);
      ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
      return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
        chunk('IDAT', zlib.deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0))]);
    } };
  return api;
}
const VERDE = [18, 120, 52], VERDE2 = [24, 150, 66], BRANCO = [255, 255, 255], OURO = [255, 196, 0], PRETO = [12, 24, 18];
function fotoTime(time) {
  const t = tela(720, 900);
  for (let i = 0; i < 12; i++) t.ret(0, i * 75, 720, 75, i % 2 ? VERDE : VERDE2);
  t.ret(0, 0, 720, 120, PRETO);
  t.textoCentro(time.nome.slice(0, 22), 26, 5, OURO);
  t.textoCentro('TECNICO: ' + time.treinador.slice(0, 24), 78, 3, BRANCO);
  garantirElenco(time);
  let elenco = jogadoresPapel(time, 'principal');
  if (elenco.length < 5) elenco = time.jogadores.map(id => POR_ID.get(id)).filter(Boolean).sort((a, b) => b.overall - a.overall);
  elenco = elenco.slice().sort((a, b) => b.overall - a.overall);
  const overall = forcaTime(time);
  t.circ(360, 210, 62, OURO); t.circ(360, 210, 54, PRETO);
  t.textoCentro(String(overall), 186, 7, OURO);
  t.textoCentro('OVERALL DO TIME', 288, 3, BRANCO);
  let y = 340;
  for (const j of elenco.slice(0, 11)) {
    t.ret(60, y - 6, 600, 42, [10, 60, 32]);
    t.texto(j.pos, 76, y, 3, OURO);
    t.texto(j.nome.slice(0, 26), 170, y, 3, BRANCO);
    t.texto(String(j.overall), 620, y, 3, OURO);
    y += 48;
  }
  if (!elenco.length) t.textoCentro('SEM JOGADORES AINDA', 420, 4, BRANCO);
  t.textoCentro((config.botName + ' ULTIMATE TEAM').toUpperCase(), 852, 3, BRANCO);
  return t.png();
}
function fotoGol(jogador, minuto, placar) {
  const t = tela(720, 720);
  for (let i = 0; i < 10; i++) t.ret(0, i * 72, 720, 72, i % 2 ? VERDE : VERDE2);
  t.circ(360, 250, 150, BRANCO); t.circ(360, 250, 150, BRANCO);
  for (const [x, y] of [[360, 250], [270, 180], [450, 180], [270, 330], [450, 330]]) t.circ(x, y, 42, PRETO);
  t.textoCentro('GOOOL!', 440, 11, OURO);
  t.textoCentro(jogador.slice(0, 24), 540, 5, BRANCO);
  t.textoCentro('AOS ' + minuto + " MINUTOS", 600, 4, BRANCO);
  t.textoCentro(placar.slice(0, 30), 656, 3, OURO);
  return t.png();
}

// ── Cartão com botões clicáveis (quick_reply) ────────────────────
// Botões lado a lado estilo Telegram: o WhatsApp não tem grade de
// botões como o Telegram; os quick_reply aparecem um embaixo do
// outro na mesma mensagem. É o mais perto que dá no WhatsApp.
async function enviarCartao(sock, jid, msg, { titulo, corpo, botoes, mentions }) {
  const { proto, generateWAMessageFromContent } = require('baileys');
  const IM = proto.Message.InteractiveMessage;
  const conteudo = { viewOnceMessage: { message: {
    messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
    interactiveMessage: IM.create({
      header: IM.Header.create({ title: titulo, hasMediaAttachment: false }),
      body: IM.Body.create({ text: corpo }),
      footer: IM.Footer.create({ text: '⚽ ' + config.botName + ' Futebol • Vinícius (M4)' }),
      contextInfo: mentions && mentions.length ? { mentionedJid: mentions } : undefined,
      nativeFlowMessage: IM.NativeFlowMessage.create({ buttons: (botoes || []).map(b => ({
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: b.texto, id: b.id }),
      })) }),
    }),
  } } };
  const userJid = sock.user && sock.user.id;
  const waMsg = generateWAMessageFromContent(jid, conteudo, { userJid, quoted: msg });
  await sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id,
    additionalNodes: [{ tag: 'biz', attrs: {}, content: [{ tag: 'interactive', attrs: { type: 'native_flow', v: '1' },
      content: [{ tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }] }] }] });
  return waMsg.key;
}
// Edita a MESMA mensagem do jogo (sem mandar mensagem nova).
async function editarCartao(sock, jid, chave, { titulo, corpo, botoes, mentions }) {
  const { proto, generateWAMessageFromContent } = require('baileys');
  const IM = proto.Message.InteractiveMessage;
  const editado = { viewOnceMessage: { message: {
    messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
    interactiveMessage: IM.create({
      header: IM.Header.create({ title: titulo, hasMediaAttachment: false }),
      body: IM.Body.create({ text: corpo }),
      footer: IM.Footer.create({ text: '⚽ ' + config.botName + ' Futebol • Vinícius (M4)' }),
      contextInfo: mentions && mentions.length ? { mentionedJid: mentions } : undefined,
      nativeFlowMessage: IM.NativeFlowMessage.create({ buttons: (botoes || []).map(b => ({
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: b.texto, id: b.id }),
      })) }),
    }),
  } } };
  const userJid = sock.user && sock.user.id;
  const waMsg = generateWAMessageFromContent(jid, { protocolMessage: {
    key: chave, type: 14, editedMessage: editado,
  } }, { userJid });
  await sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id,
    additionalNodes: [{ tag: 'biz', attrs: {}, content: [{ tag: 'interactive', attrs: { type: 'native_flow', v: '1' },
      content: [{ tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }] }] }] });
  return true;
}
// Mostra/atualiza a tela do jogo: edita se já existe, senão cria.
// Se o WhatsApp bloquear botão/edição, cai pra texto (sem travar).
async function telaJogo(sock, jid, msg, estado, cartao) {
  try {
    // cartao.novo: manda cartão NOVO em vez de editar o antigo.
    // Edição de cartão interativo nem sempre aparece no WhatsApp
    // da pessoa — o jogo parecia travado na tela velha.
    if (estado.chave && !cartao.novo) { await editarCartao(sock, jid, estado.chave, cartao); return 'editou'; }
    estado.chave = await enviarCartao(sock, jid, msg, cartao);
    return 'criou';
  } catch (e) {
    console.log('Futebol: cartão interativo falhou, texto:', e.message);
    const botoesTxt = (cartao.botoes || []).map(b => '👉 ' + b.texto).join('  ');
    await sock.sendMessage(jid, { text: cartao.titulo + '\n' + cartao.corpo + (botoesTxt ? '\n' + botoesTxt : ''),
      mentions: cartao.mentions || [] }, { quoted: msg });
    estado.chave = null;
    return 'texto';
  }
}

// ── Times (Ultimate Team) ────────────────────────────────────────
function chaveDono(id) { return digitosDe(id) || String(id || ''); }
function acharTime(db, id) {
  const k = chaveDono(id);
  if (db.times[k]) return db.times[k];
  for (const t of Object.values(db.times)) if (mesmoNumeroDigitos(t.dono, k)) return t;
  return null;
}
function overallTime(time) { return forcaTime(time); }
// Posição detalhada (compatibilidade): ponta esquerda, centroavante,
// volante, lateral etc. — fixa por jogador (hash do nome+id).
const POS_DETALHADA = { ATA: ['PE', 'CA', 'PD'], MEI: ['VOL', 'MC', 'MEI'], DEF: ['LE', 'ZAG', 'LD'], GOL: ['GOL'] };
const NOME_POS = { PE: 'ponta esquerda', CA: 'centroavante', PD: 'ponta direita', VOL: 'volante',
  MC: 'meia central', MEI: 'meia ofensivo', LE: 'lateral esquerdo', ZAG: 'zagueiro', LD: 'lateral direito', GOL: 'goleiro' };
function hashJogador(j) { let h = 0; const t = j.id + j.nome; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
function posDetalhada(j) { const lista = POS_DETALHADA[j.pos] || [j.pos]; return lista[hashJogador(j) % lista.length]; }
// Build do jogador: atributos derivados do overall + posição (fixos).
function atributos(j) {
  const h = hashJogador(j);
  const v = (n, base) => Math.max(30, Math.min(99, Math.round(base + ((h >> n) % 11) - 5)));
  const ov = j.overall;
  const perfil = { ATA: [8, 6, 0, 7, -28, 0], MEI: [0, 0, 8, 7, -10, -2],
    DEF: [-2, -22, 0, -8, 8, 6], GOL: [-30, -40, -5, -25, 8, 4] }[j.pos] || [0,0,0,0,0,0];
  return { Velocidade: v(0, ov + perfil[0]), Finalizacao: v(3, ov + perfil[1]), Passe: v(6, ov + perfil[2]),
    Drible: v(9, ov + perfil[3]), Defesa: v(12, ov + perfil[4]), Fisico: v(15, ov + perfil[5]) };
}
function pontosFortes(j) {
  const at = atributos(j);
  const ordenados = Object.entries(at).sort((a, b) => b[1] - a[1]);
  const rotulo = { Velocidade: 'velocidade ⚡', Finalizacao: 'finalização 🎯', Passe: 'passe 🎩',
    Drible: 'drible 🪄', Defesa: 'defesa 🛡️', Fisico: 'físico 💪' };
  return ordenados.slice(0, 2).map(([nome, valor]) => rotulo[nome] + ' (' + valor + ')').join(' e ');
}
function linhaJogador(j) { return emojiRar(j.raridade) + ' *' + j.nome + '* (' + j.pos + '/' + posDetalhada(j) + ' • ' + j.overall + ' • ' + rotuloRar(j.raridade) + ' • ' + j.pais + (j.clube ? ' • 🏟️ ' + j.clube : '') + ')'; }

// Time já nasce PREENCHIDO: formação completa 4-3-3 (1 GOL, 4 DEF,
// 3 MEI, 3 ATA) com jogadores fracos (overall 48-64) e UM de
// overall ~80 pra ser o craque do time. A pessoa gira nos packs
// grátis e vai montando/melhorando aos poucos com substituições
// ($escalar monta os melhores, $titular troca na mão). São só os
// 11 do principal: os 18 dos packs grátis cabem no limite de 30.
function elencoInicial() {
  const usados = new Set();
  const pegar = (pos, min, max) => {
    const pool = JOGADORES.filter(j => j.pos === pos && j.overall >= min && j.overall <= max && !usados.has(j.id));
    const j = pool[Math.floor(Math.random() * pool.length)];
    usados.add(j.id);
    return j;
  };
  const formacao = ['GOL', 'DEF', 'DEF', 'DEF', 'DEF', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'];
  const elenco = formacao.map(pos => ({ id: pegar(pos, 48, 64).id, papel: 'principal' }));
  // O craque inicial: troca um atacante fraco por um de overall ~80.
  const craque = pegar('ATA', 80, 82);
  const idxAta = elenco.findIndex((e, i) => formacao[i] === 'ATA');
  elenco[idxAta] = { id: craque.id, papel: 'principal' };
  return elenco;
}
// Time RECRIADO ($recriartime, uma vez só): pra quem ficou só com
// jogador de pack ou com o time quebrado. Vem já formado e
// preenchido: principal 4-3-3 + 7 reservas, jogadores DIFERENTES
// (sem repetir nenhum), mistura de ruim (48-64), médio (65-79) e
// um bom de overall ~80 como craque.
function elencoRecriado() {
  const usados = new Set();
  const pegar = (pos, min, max) => {
    let pool = JOGADORES.filter(j => j.pos === pos && j.overall >= min && j.overall <= max && !usados.has(j.id));
    if (!pool.length) pool = JOGADORES.filter(j => j.pos === pos && j.overall >= min - 12 && j.overall <= max + 6 && !usados.has(j.id));
    const j = pool[Math.floor(Math.random() * pool.length)];
    usados.add(j.id);
    return j;
  };
  // [posição, faixa] — F fraco, M médio, B bom (craque)
  const F = [48, 64], M = [65, 79], B = [80, 82];
  const principal = [['GOL', M], ['DEF', F], ['DEF', M], ['DEF', F], ['DEF', F],
    ['MEI', M], ['MEI', F], ['MEI', M], ['ATA', B], ['ATA', M], ['ATA', F]];
  const reserva = [['GOL', F], ['DEF', F], ['DEF', M], ['MEI', F], ['MEI', M], ['ATA', F], ['ATA', M]];
  return [
    ...principal.map(([pos, faixa]) => ({ id: pegar(pos, faixa[0], faixa[1]).id, papel: 'principal' })),
    ...reserva.map(([pos, faixa]) => ({ id: pegar(pos, faixa[0], faixa[1]).id, papel: 'reserva' })),
  ];
}
async function cmdRecriarTime(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Você ainda não tem time. Crie com *$criartime <nome>* e ganhe packs grátis! 🎁');
  if (time.recriou) return responder(sock, jid, msg,
    '⚠️ *Você já reiniciou seu time!* O *$recriartime* só pode usar uma vez.\n' +
    'Melhore o elenco com packs (*$abrirpack todos*), loja (*$lojajogador*) e *$iatime* monta os melhores. ⚽');
  garantirElenco(time);
  const elenco = elencoRecriado();
  time.elenco = elenco;
  time.jogadores = elenco.map(e => e.id);
  time.lesionados = {};
  time.recriou = true;
  salvarDb(db);
  const ordemPos = ['GOL', 'DEF', 'MEI', 'ATA'];
  const bloco = (titulo, papel) => titulo + '\n' + ordemPos.flatMap(pos =>
    elenco.filter(e => e.papel === papel).map(e => POR_ID.get(e.id)).filter(j => j && j.pos === pos)
      .sort((a, b) => b.overall - a.overall)
      .map(j => '  ' + posDetalhada(j) + ' — ' + linhaJogador(j))).join('\n');
  await sock.sendMessage(jid, { image: fotoTime(time),
    caption: '🔄⚽ *TIME RECRIADO: ' + time.nome + '*\n👔 Treinador: ' + time.treinador +
      '\n⭐ Time já formado e preenchido (força ' + forcaTime(time) + '), jogadores diferentes, mistura de ruim, médio e um bom:\n' +
      bloco('⭐ *PRINCIPAL (4-3-3)*', 'principal') + '\n' + bloco('🪑 *RESERVAS*', 'reserva') +
      '\n📦 Seus packs e GOLD continuam: 🥈' + time.packs.prata + ' 🥇' + time.packs.ouro + ' 👑' + time.packs.lenda + ' • 🪙 ' + time.moedas +
      '\n🎁 Abra tudo de uma vez com *$abrirpack todos* e monte os melhores com *$iatime*.' +
      '\n⚠️ O *$recriartime* era uma vez só — já foi usado.' }, { quoted: msg });
}
async function cmdCriarTime(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = args.join(' ').trim().slice(0, 30);
  if (!nome) return responder(sock, jid, msg, '⚽ *CRIAR TIME*\nUse: *$criartime <nome do time>*\nEx: $criartime M4 FC');
  const db = lerDb();
  const dono = idDoRemetente(msg, sock);
  if (acharTime(db, dono)) return responder(sock, jid, msg, '⚠️ Você já tem um time! Veja com *$meutime*.');
  const elenco = elencoInicial();
  const time = { nome, treinador: msg.pushName || 'Treinador', dono: chaveDono(dono),
    jogadores: elenco.map(e => e.id), elenco, packs: { prata: 3, ouro: 2, lenda: 1 },
    moedas: 2500, vitorias: 0, empates: 0, derrotas: 0, trofeus: 0, lesionados: {} };
  db.times[chaveDono(dono)] = time; salvarDb(db);
  const ordemPos = ['GOL', 'DEF', 'MEI', 'ATA'];
  const titulares = elenco.map(e => POR_ID.get(e.id)).filter(Boolean);
  const lista = ordemPos.flatMap(pos => titulares.filter(j => j.pos === pos)
    .sort((a, b) => b.overall - a.overall)
    .map(j => '  ' + posDetalhada(j) + ' — ' + linhaJogador(j))).join('\n');
  await sock.sendMessage(jid, { image: fotoTime(time),
    caption: '🎉 *TIME CRIADO: ' + nome + '*\n👔 Treinador: ' + time.treinador +
      '\n⭐ Seu time já veio *preenchido* na formação 4-3-3 (força ' + forcaTime(time) + '), fraquinho pra começar:\n' + lista +
      '\n🎁 Você ganhou *3 packs prata + 2 packs ouro + 1 pack lenda* e *2.500 de GOLD* do futebol!' +
      '\n📦 Abra os packs com *$abrirpack prata* (ou ouro/lenda) e vai melhorando o time: *$escalar* monta os melhores, *$titular <nome>* troca na mão.' +
      '\n⚽ Já dá pra jogar: *$jogar* • Menu: *$menufutebol*' }, { quoted: msg });
}
async function cmdMeuTime(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Você ainda não tem time. Crie com *$criartime <nome>* e ganhe packs grátis! 🎁');
  garantirElenco(time); salvarDb(db);
  const setor = (lista, pos) => { const x = lista.filter(j => j.pos === pos).slice(0, 4);
    return x.length ? Math.round(x.reduce((a, j) => a + j.overall, 0) / x.length) : 0; };
  const principal = jogadoresPapel(time, 'principal');
  const baseForca = principal.length >= 5 ? principal
    : time.jogadores.map(id => POR_ID.get(id)).filter(Boolean).sort((a, b) => b.overall - a.overall).slice(0, 11);
  const forca = '💪 *FORÇA DO TIME:* ' + forcaTime(time) +
    ' (ATA ' + setor(baseForca, 'ATA') + ' • MEI ' + setor(baseForca, 'MEI') + ' • DEF ' + setor(baseForca, 'DEF') + ' • GOL ' + setor(baseForca, 'GOL') + ')';
  const bloco = (titulo, papel) => {
    const lista = jogadoresPapel(time, papel);
    if (!lista.length) return titulo + ' (0)\n— ninguém aqui —';
    let out = titulo + ' (' + lista.length + ')';
    for (const pos of ['ATA', 'MEI', 'DEF', 'GOL']) {
      const doSetor = lista.filter(j => j.pos === pos).sort((a, b) => b.overall - a.overall);
      if (doSetor.length) out += '\n' + ({ ATA: '⚔️ Atacantes', MEI: '🎯 Meio-campo', DEF: '🛡️ Defesa', GOL: '🧤 Goleiro' })[pos] +
        ':\n' + doSetor.slice(0, 15).map(j => '  ' + linhaJogador(j)).join('\n') +
        (doSetor.length > 15 ? '\n  … e mais ' + (doSetor.length - 15) + ' jogadores' : '');
    }
    return out;
  };
  await sock.sendMessage(jid, { image: fotoTime(time),
    caption: '⚽ *' + time.nome + '*\n' + forca + '\n👔 Treinador: ' + time.treinador +
      '\n🪙 *GOLD:* ' + time.moedas + ' • 📦 Packs: 🥈' + time.packs.prata + ' 🥇' + time.packs.ouro + ' 👑' + time.packs.lenda +
      '\n🏆 ' + time.vitorias + 'V ' + time.empates + 'E ' + time.derrotas + 'D' +
      (time.trofeus ? ' • 🏆 Troféus: ' + time.trofeus : '') +
      '\n━━━━━━━━━━━━━━━\n' + bloco('⭐ *TIME PRINCIPAL*', 'principal') +
      '\n━━━━━━━━━━━━━━━\n' + bloco('🪑 *RESERVAS*', 'reserva') +
      '\n━━━━━━━━━━━━━━━\n' + bloco('📋 *NÃO RELACIONADOS*', 'nao') +
      '\n\nMover: *$titular <nome>* • *$reserva <nome>* • Vender: *$venderjogador <nome>*' }, { quoted: msg });
}
// Abrir TODOS os packs guardados de uma vez ($abrirpack todos):
// abre do melhor pro mais fraco (lenda, ouro, prata). Se o elenco
// não couber tudo (limite 30), abre o que cabe e o resto fica
// guardado, avisando — pack nenhum é perdido.
async function cmdAbrirTodosPacks(sock, msg, time, db) {
  const jid = msg.key.remoteJid;
  const total = time.packs.prata + time.packs.ouro + time.packs.lenda;
  if (!total) return responder(sock, jid, msg, '⚠️ Você não tem nenhum pack guardado. Compre com *$packjogador prata/ouro/lenda*.');
  const cabem = Math.floor((LIMITE_ELENCO - time.elenco.length) / 3);
  if (cabem <= 0)
    return responder(sock, jid, msg, '⚠️ *Seu elenco bateu a meta* (' + time.elenco.length + '/' + LIMITE_ELENCO + ')!\nVende ou descarta algum jogador (*$venderjogador <nome>* / *$descartar*) antes de abrir os packs. Veja: *$menutime*');
  const abertos = [], ganhos = [];
  for (const rar of ['lenda', 'ouro', 'prata']) {
    while (time.packs[rar] > 0 && abertos.length < cabem) {
      time.packs[rar]--; abertos.push(rar);
      for (const j of sortearPack(rar, new Set(time.elenco.map(e => e.id)))) ganhos.push({ j, papel: adicionarJogador(time, j.id) });
    }
  }
  salvarDb(db);
  ganhos.sort((a, b) => VALOR_RAR[b.j.raridade] - VALOR_RAR[a.j.raridade] || b.j.overall - a.j.overall);
  const lista = ganhos.map(({ j, papel }) => linhaJogador(j) + ' → ' + nomePapel(papel)).join('\n');
  const restam = time.packs.prata + time.packs.ouro + time.packs.lenda;
  const resumo = '📦 *' + abertos.length + (abertos.length === 1 ? ' PACK ABERTO' : ' PACKS ABERTOS') + ' DE UMA VEZ!* 🎉\n' +
    '👑' + abertos.filter(r => r === 'lenda').length + ' lenda • 🥇' + abertos.filter(r => r === 'ouro').length +
    ' ouro • 🥈' + abertos.filter(r => r === 'prata').length + ' prata\n━━━━━━━━━━━━━━━\n' + lista +
    (restam ? '\n\n⚠️ Não coube tudo no elenco (' + time.elenco.length + '/' + LIMITE_ELENCO + '): ficaram guardados 🥈' +
      time.packs.prata + ' 🥇' + time.packs.ouro + ' 👑' + time.packs.lenda + '. Vende/descarta alguém e abre o resto com *$abrirpack todos*.' : '') +
    '\n\n⭐ Monte os melhores com *$iatime* • Veja o time: *$menutime*';
  const melhor = ganhos[0] && ganhos[0].j;
  if (melhor && (melhor.raridade === 'lenda' || melhor.raridade === 'ouro')) {
    await sock.sendMessage(jid, { image: fotoCarta(melhor),
      caption: (melhor.raridade === 'lenda' ? '👑✨ *LENDAAA! WALKOUT!* ✨👑\n' : '🥇🔥 *JOGADOR OURO!* 🔥🥇\n') + resumo }, { quoted: msg });
  } else {
    await responder(sock, jid, msg, resumo);
  }
}
async function cmdAbrirPack(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const rar = (args[0] || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  if (rar === 'todos' || rar === 'tudo') return cmdAbrirTodosPacks(sock, msg, time, db);
  if (!['prata', 'ouro', 'lenda'].includes(rar))
    return responder(sock, jid, msg, '📦 *ABRIR PACK*\nUse: *$abrirpack prata* | *ouro* | *lenda* | *todos* (abre todos de uma vez)\nVocê tem: 🥈' + time.packs.prata + ' 🥇' + time.packs.ouro + ' 👑' + time.packs.lenda);
  if (!time.packs[rar]) return responder(sock, jid, msg, '⚠️ Você não tem pack ' + rar + '. Compre com *$packjogador ' + rar + '* (' + PRECO_PACK[rar] + ' de GOLD).');
  if (time.elenco.length + 3 > LIMITE_ELENCO)
    return responder(sock, jid, msg, '⚠️ *Seu elenco bateu a meta* (' + time.elenco.length + '/' + LIMITE_ELENCO + ')!\nVende algum jogador com *$venderjogador <nome>* antes de abrir pack. Veja: *$menutime*');
  time.packs[rar]--;
  const ganhos = sortearPack(rar, new Set(time.elenco.map(e => e.id))).sort((a, b) => VALOR_RAR[b.raridade] - VALOR_RAR[a.raridade] || b.overall - a.overall);
  const papeis = ganhos.map(j => adicionarJogador(time, j.id));
  salvarDb(db);
  const melhor = ganhos[0];
  const lista = ganhos.map((j, i) => linhaJogador(j) + ' → ' + nomePapel(papeis[i])).join('\n');
  // Revelação especial conforme a raridade do melhor jogador do pack.
  if (melhor.raridade === 'lenda') {
    await sock.sendMessage(jid, { image: fotoCarta(melhor),
      caption: '👑✨ *LENDAAA! WALKOUT!* ✨👑\n━━━━━━━━━━━━━━━\n' +
        '🔥 Veio *' + melhor.nome + '* (' + melhor.overall + ' de overall) no seu pack!\n\n' + lista +
        '\n\n⭐ Escale com *$escalar* (monta o principal) ou *$titular <nome>*\n⚽ Veja seu time: *$menutime*' }, { quoted: msg });
  } else if (melhor.raridade === 'ouro') {
    await sock.sendMessage(jid, { image: fotoCarta(melhor),
      caption: '🥇🔥 *JOGADOR OURO!* 🔥🥇\n━━━━━━━━━━━━━━━\n' +
        '⭐ *' + melhor.nome + '* (' + melhor.overall + ') chegou pra reforçar seu time!\n\n' + lista +
        '\n\n⭐ Escale com *$escalar* (monta o principal) ou *$titular <nome>*\n⚽ Veja seu time: *$menutime*' }, { quoted: msg });
  } else if (melhor.raridade === 'prata') {
    await responder(sock, jid, msg, '🥈✨ *PACK PRATA ABERTO!* ✨🥈\n━━━━━━━━━━━━━━━\n' + lista + '\n\n⭐ Escale com *$escalar* (monta o principal) ou *$titular <nome>*\n⚽ Veja seu time: *$menutime*');
  } else {
    await responder(sock, jid, msg, '🥉 *PACK ABERTO*\n━━━━━━━━━━━━━━━\n' + lista + '\n\n⭐ Escale com *$escalar* (monta o principal) ou *$titular <nome>*\n⚽ Veja seu time: *$menutime*');
  }
}
async function cmdPackJogador(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const rar = (args[0] || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  if (!PRECO_PACK[rar]) return responder(sock, jid, msg, '📦 *PACKS DE JOGADOR*\n🥈 $packjogador prata — ' + PRECO_PACK.prata + ' GOLD\n🥇 $packjogador ouro — ' + PRECO_PACK.ouro + ' GOLD\n👑 $packjogador lenda — ' + PRECO_PACK.lenda + ' GOLD\n🪙 Seu GOLD: ' + time.moedas);
  if (time.moedas < PRECO_PACK[rar]) return responder(sock, jid, msg, '⚠️ GOLD insuficiente! Pack ' + rar + ' custa ' + PRECO_PACK[rar] + ' e você tem ' + time.moedas + '. Jogue partidas com *$jogar* pra ganhar GOLD.');
  time.moedas -= PRECO_PACK[rar]; time.packs[rar]++; salvarDb(db);
  await responder(sock, jid, msg, '✅ Pack ' + rar + ' comprado! Abra com *$abrirpack ' + rar + '* 📦');
}
async function cmdLojaJogador(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  const busca = args.join(' ').toLowerCase();
  let lista = JOGADORES.filter(j => !busca || j.nome.toLowerCase().includes(busca));
  lista = lista.sort((a, b) => b.overall - a.overall).slice(0, 12);
  if (!lista.length) return responder(sock, jid, msg, '🔎 Nenhum jogador com esse nome na base.');
  await responder(sock, jid, msg, '🛒 *LOJA DE JOGADORES* • 🪙 GOLD: ' + time.moedas + '\n━━━━━━━━━━━━━━━\n' +
    lista.map(j => linhaJogador(j) + ' — ' + precoJogador(j) + ' GOLD').join('\n') +
    '\n\nContrate: *$contratarjogador <nome>*\nBusque: *$lojajogador <nome>*\n🏟️ Pack com o time inteiro: *$packtime*');
}
async function cmdContratarJogador(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const busca = args.join(' ').trim().toLowerCase();
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  if (!busca) return responder(sock, jid, msg, 'Use: *$contratarjogador <nome>* — veja a loja com *$lojajogador*.');
  const j = JOGADORES.filter(x => x.nome.toLowerCase().includes(busca)).sort((a, b) => b.overall - a.overall)[0];
  if (!j) return responder(sock, jid, msg, '🔎 Jogador não encontrado na base. Busque com *$lojajogador <nome>*.');
  garantirElenco(time);
  if (time.elenco.some(e => e.id === j.id))
    return responder(sock, jid, msg, '⚠️ Você *já tem* o *' + j.nome + '* no seu elenco! Jogador repetido não entra. Veja: *$elenco*');
  if (time.elenco.length >= LIMITE_ELENCO)
    return responder(sock, jid, msg, '⚠️ *Seu elenco bateu a meta* (' + LIMITE_ELENCO + '/' + LIMITE_ELENCO + ')!\nVende algum jogador com *$venderjogador <nome>* antes de contratar. Veja: *$menutime*');
  const preco = precoJogador(j);
  if (time.moedas < preco) return responder(sock, jid, msg, '⚠️ GOLD insuficiente! ' + j.nome + ' custa ' + preco + ' e você tem ' + time.moedas + '.');
  time.moedas -= preco; const papel = adicionarJogador(time, j.id); salvarDb(db);
  await responder(sock, jid, msg, '✅ *CONTRATADO!* ' + linhaJogador(j) + ' → ' + nomePapel(papel) + '\n🪙 Restam ' + time.moedas + ' de GOLD. Veja: *$menutime*');
}

// ── Pack de time: pacote com TODOS os jogadores do clube ────────
// Preço alto na loja do futebol. Entrega o elenco inteiro do time
// (não relacionado: quem escala é o treinador). Precisa caber no
// limite do elenco — sem vaga, avisa pra vender antes (não debita).
async function cmdPackTime(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  const busca = semAcento(args.join(' ')).toLowerCase().replace(/\s/g, '');
  const listaPacks = '🏟️ *PACKS DE TIME* — o elenco inteiro do clube!\n━━━━━━━━━━━━━━━\n' +
    CLUBES.map(c => c.emoji + ' *$packtime ' + c.chave + '* — ' + c.nome + ' (' + c.elenco.length +
      ' jogadores) • ' + c.preco.toLocaleString('pt-BR') + ' GOLD').join('\n') +
    '\n━━━━━━━━━━━━━━━\n🪙 Seu GOLD: ' + (time ? time.moedas.toLocaleString('pt-BR') : '0 (crie seu time: *$criartime <nome>*)') +
    '\n⚠️ O pack entrega *todos* os jogadores do time de uma vez: precisa ter vaga no elenco (limite ' + LIMITE_ELENCO + ').';
  if (!busca) return responder(sock, jid, msg, listaPacks);
  const clube = CLUBES.find(c => c.chave === busca || semAcento(c.nome).toLowerCase().replace(/\s/g, '') === busca) ||
    CLUBES.find(c => c.chave.includes(busca) || semAcento(c.nome).toLowerCase().includes(busca));
  if (!clube) return responder(sock, jid, msg, '🔎 Não tem pack desse time na loja.\n\n' + listaPacks);
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  // Jogador repetido nao entra: quem ja esta no elenco fica de
  // fora do pack e o preco cai proporcional (nao paga duas vezes).
  const jaTem = clube.elenco.filter(j => time.elenco.some(e => e.id === j.id));
  const novos = clube.elenco.filter(j => !time.elenco.some(e => e.id === j.id));
  if (!novos.length)
    return responder(sock, jid, msg, '⚠️ Você *já tem todos* os jogadores do pack do *' + clube.nome + '*! Jogador repetido não entra — nada foi debitado.');
  const precoPack = Math.round(clube.preco * novos.length / clube.elenco.length);
  if (time.moedas < precoPack)
    return responder(sock, jid, msg, '⚠️ GOLD insuficiente! O pack do *' + clube.nome + '* custa ' +
      precoPack.toLocaleString('pt-BR') + ' de GOLD e você tem ' + time.moedas.toLocaleString('pt-BR') +
      '. Junte GOLD jogando com *$jogar*, na liga e nos campeonatos! ⚽');
  if (time.elenco.length + novos.length > LIMITE_ELENCO)
    return responder(sock, jid, msg, '⚠️ *Não cabe o pack inteiro!* Seu elenco tem ' + time.elenco.length + '/' + LIMITE_ELENCO +
      ' e o pack do *' + clube.nome + '* traz ' + novos.length + ' jogadores novos.\n' +
      'Vende alguns com *$venderjogador <nome>* pra abrir vaga (precisa de ' + novos.length + ' vagas livres). Veja: *$elenco*');
  time.moedas -= precoPack;
  for (const j of novos) adicionarJogador(time, j.id);
  salvarDb(db);
  const lista = novos.slice().sort((a, b) => b.overall - a.overall)
    .map(j => '  ' + linhaJogador(j)).join('\n');
  await responder(sock, jid, msg,
    clube.emoji + ' *PACK DO ' + clube.nome.toUpperCase() + ' ABERTO!* ' + clube.emoji +
    '\n━━━━━━━━━━━━━━━\nChegaram *' + novos.length + ' jogadores* pro seu time:\n' + lista +
    (jaTem.length ? '\n♻️ ' + jaTem.length + ' você já tinha (não repetiu e o preço caiu pra ' + precoPack.toLocaleString('pt-BR') + ' GOLD).' : '') +
    '\n━━━━━━━━━━━━━━━\n🪙 Restam ' + time.moedas.toLocaleString('pt-BR') + ' de GOLD • 👥 Elenco: ' +
    time.elenco.length + '/' + LIMITE_ELENCO +
    '\n📋 Entraram como não relacionados — monta o principal com *$escalar* ⚽');
}

// ── Comando ESCONDIDO do dono (não aparece em menu nenhum) ───────
// Só o dono do bot (e o próprio número do bot) usa: pegar TODOS os
// jogadores da base, pegar GOLD, mandar jogador e mandar GOLD pra
// outra pessoa. Sem limite de elenco e sem pagar nada.
function timeDoDono(db, msg, sock) {
  const eu = idDoRemetente(msg, sock);
  let time = acharTime(db, eu);
  if (!time) {
    const elenco = elencoInicial();
    time = { nome: 'M4 FC', treinador: msg.pushName || 'Dono', dono: chaveDono(eu),
      jogadores: elenco.map(e => e.id), elenco, packs: { prata: 3, ouro: 2, lenda: 1 },
      moedas: 2500, vitorias: 0, empates: 0, derrotas: 0, trofeus: 0, lesionados: {} };
    db.times[chaveDono(eu)] = time;
  }
  garantirElenco(time);
  return time;
}
async function cmdDonoFut(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { ehDono } = require('./grupo');
  if (!ehDono(msg, sock))
    return responder(sock, jid, msg, '🔒 Esse comando é só do dono do bot 👑');
  const sub = semAcento(args[0] || '').toLowerCase();
  const resto = args.slice(1);
  const ajuda = '👑 *DONO DO FUTEBOL* (escondido)\n━━━━━━━━━━━━━━━\n' +
    '⭐ *$donofut todos* — pega TODOS os jogadores da base\n' +
    '⚽ *$donofut jogador <nome>* — pega um jogador específico\n' +
    '🪙 *$donofut gold <valor>* — pega GOLD (ex: 1kk)\n' +
    '🧹 *$donofut tirargold <valor>* — tira GOLD da sua conta (ex: 1kk)\n' +
    '🎁 *$donofut mandarjogador <nome> @pessoa* — manda jogador pra pessoa\n' +
    '💸 *$donofut mandargold @pessoa <valor>* — manda GOLD pra pessoa';
  if (!sub) return responder(sock, jid, msg, ajuda);
  const db = lerDb();
  const time = timeDoDono(db, msg, sock);
  if (sub === 'todos') {
    // Elenco inteiro da base, sem limite: principal = melhores na
    // formação 4-3-3, reservas = próximos 7, resto não relacionado.
    const tetoSetor = { GOL: 1, DEF: 4, MEI: 3, ATA: 3 };
    const ordenados = JOGADORES.slice().sort((a, b) => b.overall - a.overall);
    const noSetor = { GOL: 0, DEF: 0, MEI: 0, ATA: 0 };
    let reservas = 0;
    time.elenco = ordenados.map(j => {
      let papel = 'nao';
      if (noSetor[j.pos] < tetoSetor[j.pos]) { papel = 'principal'; noSetor[j.pos]++; }
      else if (reservas < LIMITE_RESERVA) { papel = 'reserva'; reservas++; }
      return { id: j.id, papel };
    });
    time.jogadores = time.elenco.map(e => e.id);
    salvarDb(db);
    return responder(sock, jid, msg,
      '👑⭐ *TODOS OS JOGADORES SÃO SEUS, DONO!*\n━━━━━━━━━━━━━━━\n' +
      '⚽ *' + JOGADORES.length + ' jogadores* no elenco do *' + time.nome + '* (força ' + forcaTime(time) + ')\n' +
      '⭐ Principal: ' + contarPapel(time, 'principal') + ' • 🪑 Reservas: ' + contarPapel(time, 'reserva') +
      ' • 📋 Não relacionados: ' + contarPapel(time, 'nao') +
      '\nAjusta do seu jeito: *$escalar* • *$titular <nome>* • *$elenco*');
  }
  if (sub === 'jogador') {
    const busca = resto.join(' ').trim().toLowerCase();
    if (!busca) return responder(sock, jid, msg, ajuda);
    const j = JOGADORES.filter(x => x.nome.toLowerCase().includes(busca))
      .sort((a, b) => b.overall - a.overall)[0];
    if (!j) return responder(sock, jid, msg, '🔎 Jogador não encontrado na base.');
    if (time.elenco.some(e => e.id === j.id))
      return responder(sock, jid, msg, '👑 *' + j.nome + '* já está no seu elenco, dono!');
    time.elenco.push({ id: j.id, papel: 'nao' });
    time.jogadores = time.elenco.map(e => e.id);
    salvarDb(db);
    return responder(sock, jid, msg, '👑✅ *PEGUEI!* ' + linhaJogador(j) +
      ' entrou no *' + time.nome + '* como não relacionado. Escala com *$titular ' + j.nome + '* ⭐');
  }
  if (sub === 'gold' || sub === 'dinheiro') {
    const valor = parseValor(resto[0]);
    if (valor == null) return responder(sock, jid, msg, ajuda);
    time.moedas += valor;
    salvarDb(db);
    return responder(sock, jid, msg, '👑🪙 *+' + valor.toLocaleString('pt-BR') + ' de GOLD* pro *' + time.nome +
      '*!\n🪙 Saldo: ' + time.moedas.toLocaleString('pt-BR') + ' de GOLD');
  }
  if (sub === 'tirargold' || sub === 'tirardinheiro' || sub === 'removergold') {
    const valor = parseValor(resto[0]);
    if (valor == null) return responder(sock, jid, msg, ajuda);
    const saldoAtual = Number.isFinite(Number(time.moedas)) ? Math.max(0, Number(time.moedas)) : 0;
    const removido = Math.min(valor, saldoAtual);
    time.moedas = saldoAtual - removido;
    salvarDb(db);
    return responder(sock, jid, msg, '👑🧹 *-' + removido.toLocaleString('pt-BR') + ' de GOLD* da conta do *' + time.nome +
      '*!\n🪙 Saldo: ' + time.moedas.toLocaleString('pt-BR') + ' de GOLD');
  }
  if (sub === 'mandargold' || sub === 'mandardinheiro') {
    const mencao = mencaoDaMsg(msg);
    const valor = parseValor(resto.filter(t => !/^@\d+$/.test(t)).pop());
    if (!mencao || valor == null) return responder(sock, jid, msg, ajuda);
    const pessoa = await resolverPessoaGrupo(sock, jid, [mencao]);
    const outro = idTelefone(idsComDono(pessoa.ids));
    const timeDele = acharTimePorIds(db, pessoa.ids);
    const nomeDele = pessoa.nome || (timeDele && timeDele.treinador) || 'Jogador';
    if (!timeDele)
      return sock.sendMessage(jid, { text: '⚠️ ' + rotuloPessoa(outro, nomeDele) + ' ainda não tem time. Ele cria com *$criartime <nome>* ⚽', mentions: [outro] }, { quoted: msg });
    garantirElenco(timeDele);
    timeDele.moedas += valor;
    salvarDb(db);
    return sock.sendMessage(jid, {
      text: '👑💸 *O DONO MANDOU GOLD!*\n━━━━━━━━━━━━━━━\n' + rotuloPessoa(outro, nomeDele) +
        ', você ganhou *' + valor.toLocaleString('pt-BR') + ' de GOLD* pro *' + timeDele.nome +
        '*!\n🪙 Saldo: ' + timeDele.moedas.toLocaleString('pt-BR') + ' de GOLD ⚽',
      mentions: [outro],
    }, { quoted: msg });
  }
  if (sub === 'mandarjogador') {
    const mencao = mencaoDaMsg(msg);
    const busca = resto.filter(t => !/^@\d+$/.test(t)).join(' ').trim().toLowerCase();
    if (!mencao || !busca) return responder(sock, jid, msg, ajuda);
    const j = JOGADORES.filter(x => x.nome.toLowerCase().includes(busca))
      .sort((a, b) => b.overall - a.overall)[0];
    if (!j) return responder(sock, jid, msg, '🔎 Jogador não encontrado na base.');
    const pessoa = await resolverPessoaGrupo(sock, jid, [mencao]);
    const outro = idTelefone(idsComDono(pessoa.ids));
    const timeDele = acharTimePorIds(db, pessoa.ids);
    const nomeDele = pessoa.nome || (timeDele && timeDele.treinador) || 'Jogador';
    if (!timeDele)
      return sock.sendMessage(jid, { text: '⚠️ ' + rotuloPessoa(outro, nomeDele) + ' ainda não tem time. Ele cria com *$criartime <nome>* ⚽', mentions: [outro] }, { quoted: msg });
    garantirElenco(timeDele);
    if (timeDele.elenco.some(e => e.id === j.id))
      return responder(sock, jid, msg, '👑 *' + j.nome + '* já está no elenco de ' + nomeDele + ', dono! Jogador repetido não entra.');
    timeDele.elenco.push({ id: j.id, papel: 'nao' });
    timeDele.jogadores = timeDele.elenco.map(e => e.id);
    salvarDb(db);
    return sock.sendMessage(jid, {
      text: '👑🎁 *O DONO MANDOU UM JOGADOR!*\n━━━━━━━━━━━━━━━\n' + rotuloPessoa(outro, nomeDele) +
        ', chegou no *' + timeDele.nome + '*:\n' + linhaJogador(j) +
        '\n📋 Entrou como não relacionado — escala com *$titular ' + j.nome + '* ⭐',
      mentions: [outro],
    }, { quoted: msg });
  }
  return responder(sock, jid, msg, ajuda);
}

// ── Pênalti PVP em HTML (só no grupo) ────────────────────────────
// Tela HTML jogável: batedor clica no canto (esquerda/meio/
// direita), goleiro clica onde defende, animação do chute/defesa
// na tela. Como o HTML não devolve o clique, cada canto da tela
// gera um CÓDIGO opaco de uso único (igual à urna): clicar mostra
// $penaltipvp <código> pra mandar no grupo — o código não revela
// o canto (escolha secreta), só vale pra pessoa da vez e morre
// depois de usado. CINCO cobranças de cada um; empatou, morte
// súbita em pares até desempatar. Aceite sim/não mantido.
const penaltis = new Map(); // jid -> estado
const CANTOS = ['esquerda', 'meio', 'direita'];
const BOTAO_CANTO = { esquerda: '⬅️ Esquerda', meio: '⏺️ Meio', direita: '➡️ Direita' };
function nomeDe(estado, id) { return estado.nomes[id] || 'Jogador'; }
// Identidade do pênalti: comparar só os dígitos de um ID único foi
// o bug que travava a eleição (menção salva como LID, resposta
// vindo como telefone, ou o contrário) — o desafiado respondia
// "sim" e o bot ignorava, a escolha do canto não contava. Aqui
// cada jogador guarda TODOS os IDs conhecidos (LID + telefone,
// par aprendido) e a conferência aceita qualquer um. Os dois
// números do dono (pessoal e do bot) são a mesma pessoa.
function idsComDono(ids) {
  const saida = new Set(expandirIds(ids || []));
  const dono = normalizarJid(String(config.ownerNumber || '').replace(/[^0-9]/g, '') + '@s.whatsapp.net');
  const bot = normalizarJid(String(config.botNumber || '').replace(/[^0-9]/g, '') + '@s.whatsapp.net');
  const ehDono = [...saida].some(id => [dono, bot].some(d => d && mesmoUsuario([id], [d])));
  if (ehDono) { if (dono) saida.add(dono); if (bot) saida.add(bot); }
  return [...saida];
}
function idsDaMensagem(msg, sock) { return idsComDono(idsDoRemetente(msg, sock)); }
function idsDoJogador(e, id) { return (e.ids && e.ids[id]) || [id]; }
function ehJogador(e, id, msg, sock) {
  return mesmoUsuario(idsDaMensagem(msg, sock), idsComDono(idsDoJogador(e, id)));
}
// ID pra marcar a pessoa: telefone quando houver (menção bonita),
// senão o ID guardado.
function idMencao(e, id) {
  return idsDoJogador(e, id).find(x => x.endsWith('@s.whatsapp.net')) || id;
}
function temPenaltiAtivo(jid) {
  const e = penaltis.get(jid);
  return !!(e && !e.fim);
}
function placarPenalti(e) {
  const linha = id => nomeDe(e, id) + ': ' + e.historico[id].map(g => g ? '⚽' : '❌').join('') +
    ' (' + e.gols[id] + ')';
  return linha(e.jogadores[0]) + '\n' + linha(e.jogadores[1]);
}
function botoesCanto() { return CANTOS.map(c => ({ texto: BOTAO_CANTO[c], id: 'fut_pen_' + c })); }
function cobradoresDoTime(idPessoa) {
  const db = lerDb(); const time = acharTime(db, idPessoa);
  if (!time) return [];
  garantirElenco(time);
  return jogadoresPapel(time, 'principal')
    .filter(j => j.pos !== 'GOL' && !estaLesionado(time, j.id))
    .sort((a, b) => atributos(b).Finalizacao - atributos(a).Finalizacao)
    .slice(0, 4);
}
async function telaEscolhaCobrador(sock, jid, msg, e, extra) {
  // Direto pro canto: o melhor finalizador do time bate sozinho.
  // A etapa de escolher cobrador travava a disputa (botão que não
  // respondia = jogo parado); agora aceitou, já escolhe o canto.
  const opcoes = cobradoresDoTime(e.batedor);
  e.cobrador = opcoes.length ? { id: opcoes[0].id, nome: opcoes[0].nome } : null;
  e.fase = 'chute';
  const aviso = e.cobrador ? '⚽ Quem bate é *' + e.cobrador.nome + '* (melhor finalizador do time)!' : null;
  return telaPenalti(sock, jid, msg, e, [extra, aviso].filter(Boolean).join('\n'));
  // (código antigo da escolha manual fica abaixo, inalcançável)
  e.fase = 'cobrador';
  const corpo = '━━━━━━━━━━━━━━━\n' + placarPenalti(e) + '\n━━━━━━━━━━━━━━━\n' +
    (extra ? extra + '\n' : '') +
    '⚽ @' + digitosDe(idMencao(e, e.batedor)) + ' (' + nomeDe(e, e.batedor) + '), quem do seu time vai bater o pênalti?\n' +
    opcoes.map(j => '• ' + linhaJogador(j) + ' • finalização ' + atributos(j).Finalizacao).join('\n') +
    '\n\nToca num botão, manda *$penaltipvp jogador <nome>* ou *$penaltipvp direto* pra ir direto pra tela do canto 👇';
  await telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP — QUEM BATE?', corpo,
    novo: true, botoes: opcoes.map(j => ({ texto: '⚽ ' + j.nome.slice(0, 20), id: 'fut_pen_jog_' + j.id }))
      .concat([{ texto: '🎯 Bater direto', id: 'fut_pen_direto' }]),
    mentions: [idMencao(e, e.batedor)] });
}
async function escolhaCobrador(sock, msg, idOuNome) {
  const jid = msg.key.remoteJid;
  const e = penaltis.get(jid);
  if (!e || e.fim || e.fase !== 'cobrador') return false;
  if (!ehJogador(e, e.batedor, msg, sock)) return false;
  if (idOuNome === 'direto') {
    e.cobrador = null; e.fase = 'chute';
    await telaPenalti(sock, jid, msg, e, null);
    return true;
  }
  const opcoes = cobradoresDoTime(e.batedor);
  const j = opcoes.find(x => x.id === idOuNome) ||
    opcoes.find(x => x.nome.toLowerCase().includes(String(idOuNome).toLowerCase()));
  if (!j) return false;
  e.cobrador = { id: j.id, nome: j.nome };
  e.fase = 'chute';
  await telaPenalti(sock, jid, msg, e, '⚽ Quem bate é *' + j.nome + '* (' + j.pos + '/' + posDetalhada(j) + ')!');
  return true;
}
// Códigos opacos do turno: um por canto, uso único, só pra
// pessoa da vez. O comando gerado não revela o canto escolhido.
function gerarCodigosTurno(e) {
  const codigos = {};
  const usados = new Set();
  for (const canto of CANTOS) {
    let codigo;
    do { codigo = String(Math.floor(1000 + Math.random() * 9000)); } while (usados.has(codigo));
    usados.add(codigo);
    codigos[codigo] = canto;
  }
  e.codigosTurno = codigos;
  return codigos;
}
function htmlPenalti(e, codigos) {
  const vez = e.fase === 'chute' ? e.batedor : e.goleiro;
  const porCanto = {};
  for (const [codigo, canto] of Object.entries(codigos)) porCanto[canto] = codigo;
  const rotulo = { esquerda: '⬅️ ESQUERDA', meio: '⏺️ MEIO', direita: '➡️ DIREITA' };
  const botoes = CANTOS.map(c =>
    '<button class="canto" data-codigo="' + porCanto[c] + '" data-rotulo="' + rotulo[c] + '">' + rotulo[c] + '</button>').join('');
  // O próprio gol é clicável por terços: tocar no canto do gol
  // escolhe aquele canto (os botões embaixo são a reserva).
  const zonas = CANTOS.map(c =>
    '<div class="zona" data-codigo="' + porCanto[c] + '" data-rotulo="' + rotulo[c] + '"></div>').join('');
  const historico = id => e.historico[id].map(g => g ? '⚽' : '❌').join('') || '—';
  const cobranca = Math.min(e.historico[e.batedor].length + 1, 5);
  const morteSubita = e.historico[e.jogadores[0]].length >= 5 && e.historico[e.jogadores[1]].length >= 5;
  // Cor da camisa de cada um (se tiver time) do lado do nome.
  const db = lerDb();
  const camisa = id => {
    const t = acharTime(db, id);
    const cor = corCamisa(t, null);
    return cor ? '<span class="camisa" style="background:' + cor.hex + '"></span>' : '';
  };
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}' +
    'body{margin:0;background:#0b3d1e;color:#fff;padding:12px}' +
    '.campo{background:linear-gradient(#1a7a3c,#0e5c2a);border:3px solid #fff;border-radius:16px;padding:14px;text-align:center}' +
    '.cab{font-weight:900;letter-spacing:1px;font-size:17px}' +
    '.placar{background:rgba(0,0,0,.35);border-radius:10px;padding:8px;margin:10px 0;font-size:15px;line-height:1.5}' +
    '.vez{font-size:16px;font-weight:800;margin:6px 0}' +
    '.gol{border:4px solid #fff;border-bottom:0;border-radius:8px 8px 0 0;height:130px;position:relative;margin:12px 4px 0;display:flex;background:repeating-linear-gradient(0deg,rgba(255,255,255,.14) 0 2px,transparent 2px 16px),repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 2px,transparent 2px 16px)}' +
    '.zona{flex:1;cursor:pointer;position:relative;z-index:2}' +
    '.zona:active{background:rgba(255,213,74,.45)}' +
    '.goleiro{font-size:56px;position:absolute;left:50%;bottom:6px;transform:translateX(-50%);animation:ginga .55s ease-in-out infinite alternate;pointer-events:none}' +
    '@keyframes ginga{from{transform:translateX(-62%)}to{transform:translateX(-38%)}}' +
    '.bola{font-size:36px;margin:6px 0;animation:quica .7s ease-in-out infinite alternate}' +
    '@keyframes quica{from{transform:translateY(0)}to{transform:translateY(-7px)}}' +
    '.camisa{display:inline-block;width:14px;height:14px;border-radius:4px;border:2px solid #fff;vertical-align:-2px;margin-right:5px}' +
    '.rodada{font-weight:900;color:#ffd54a;letter-spacing:1px}' +
    '.cantos{display:flex;gap:8px;margin-top:12px}' +
    '.canto{flex:1;border:0;border-radius:12px;padding:16px 4px;font-size:15px;font-weight:900;cursor:pointer;background:#ffd54a;color:#17301f}' +
    '.canto:active{background:#ffca28;transform:scale(.97)}' +
    '.fim{display:none;padding:14px 4px}.fim .big{font-size:34px;font-weight:900;letter-spacing:2px;color:#ffd54a}' +
    '.fim p{font-size:15px;line-height:1.45}' +
    '</style></head><body><div class="campo">' +
    '<div class="cab">⚽ PÊNALTI PVP ' + nomeBot() + '</div>' +
    '<div class="rodada">' + (morteSubita ? '☠️ MORTE SÚBITA!' : '🎯 COBRANÇA ' + cobranca + ' DE 5') + '</div>' +
    '<div class="placar">' + camisa(e.jogadores[0]) + escaparHtml(nomeDe(e, e.jogadores[0])) + ': ' + historico(e.jogadores[0]) + ' (' + e.gols[e.jogadores[0]] + ')<br>' +
    camisa(e.jogadores[1]) + escaparHtml(nomeDe(e, e.jogadores[1])) + ': ' + historico(e.jogadores[1]) + ' (' + e.gols[e.jogadores[1]] + ')</div>' +
    '<div id="jogar">' +
    '<div class="vez">' + (e.fase === 'chute'
      ? '🎯 ' + escaparHtml(nomeDe(e, e.batedor)) + ', escolha o canto pra BATER!'
      : '🧤 ' + escaparHtml(nomeDe(e, e.goleiro)) + ', escolha onde o goleiro vai DEFENDER!') + '</div>' +
    '<div class="gol">' + zonas + '<div class="goleiro">🧤</div></div><div class="bola">⚽</div>' +
    '<p style="opacity:.9;font-size:13px;margin:2px 0">👆 Toca direto no canto do gol ou num botão:</p>' +
    '<div class="cantos">' + botoes + '</div>' +
    '<p style="opacity:.85;font-size:13px">Escolha secreta 🤫 — ninguém vê seu canto.</p></div>' +
    '<div class="fim" id="fim"><div style="font-size:40px">✅</div>' +
    '<p id="escolhido"></p><p><b>Pra valer de verdade</b>, manda este comando lá no grupo:</p>' +
    '<div class="big" id="comando"></div>' +
    '<p>O código não revela seu canto. Um uso só!</p></div>' +
    '</div><script>' +
    'function escolher(codigo,rotulo){document.getElementById("jogar").style.display="none";' +
    'document.getElementById("fim").style.display="block";' +
    'document.getElementById("escolhido").textContent="Você escolheu: "+rotulo;' +
    'document.getElementById("comando").textContent="$penaltipvp "+codigo}' +
    'document.querySelectorAll("[data-codigo]").forEach(function(el){' +
    'el.addEventListener("click",function(){escolher(el.getAttribute("data-codigo"),el.getAttribute("data-rotulo"))});' +
    'el.addEventListener("touchstart",function(ev){ev.preventDefault();escolher(el.getAttribute("data-codigo"),el.getAttribute("data-rotulo"))},{passive:false});});' +
    '</script></body></html>';
}
// Animação HTML do chute/defesa depois que os dois escolheram.
function htmlAnimacaoPenalti(e, chute, defesa, gol, quemBateu) {
  const pos = { esquerda: '12%', meio: '50%', direita: '88%' };
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}' +
    'body{margin:0;background:#0b3d1e;color:#fff;padding:12px}' +
    '.campo{background:linear-gradient(#1a7a3c,#0e5c2a);border:3px solid #fff;border-radius:16px;padding:14px;text-align:center;overflow:hidden}' +
    '.cab{font-weight:900;letter-spacing:1px;font-size:17px}' +
    '.gol{border:4px solid #fff;border-bottom:0;border-radius:8px 8px 0 0;height:150px;position:relative;margin:14px 4px 0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.14) 0 2px,transparent 2px 16px),repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 2px,transparent 2px 16px)}' +
    '.goleiro{font-size:72px;position:absolute;bottom:4px;left:50%;transform:translateX(-50%);filter:drop-shadow(0 8px 5px rgba(0,0,0,.45));animation:pula 1.15s cubic-bezier(.2,.8,.3,1) .35s forwards}' +
    '@keyframes pula{45%{bottom:58px}to{left:' + pos[defesa] + ';bottom:34px;transform:translateX(-50%) rotate(' + (defesa === 'esquerda' ? '-72' : defesa === 'direita' ? '72' : '0') + 'deg) scale(1.12)}}' +
    '.bola{font-size:36px;position:absolute;bottom:-64px;left:50%;transform:translateX(-50%);animation:chuta 1.1s ease .35s forwards}' +
    (gol ? '@keyframes chuta{to{bottom:96px;left:' + pos[chute] + ';transform:translateX(-50%) scale(.72)}}' : '@keyframes chuta{72%{bottom:96px;left:' + pos[chute] + ';transform:translateX(-50%) scale(.8)}to{bottom:34px;left:' + (chute === 'esquerda' ? '2%' : chute === 'direita' ? '98%' : '50%') + ';transform:translateX(-50%) scale(.9) rotate(240deg)}}') +
    '.resultado{font-size:27px;font-weight:900;margin-top:74px;color:#ffd54a;animation:aparece .4s ease 1.5s both}' +
    '@keyframes aparece{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}' +
    '.batedor{font-size:44px;margin-top:2px}' +
    '.detalhe{font-size:15px;margin-top:6px}' +
    '.placar{background:rgba(0,0,0,.35);border-radius:10px;padding:8px;margin-top:10px;font-size:15px}' +
    '.confete{position:absolute;top:-12px;width:9px;height:14px;opacity:0;animation:cai 2.2s ease-in 1.45s forwards}' +
    '@keyframes cai{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:.9;transform:translateY(340px) rotate(560deg)}}' +
    '</style></head><body><div class="campo">' +
    '<div class="cab">⚽ PÊNALTI PVP ' + nomeBot() + '</div>' +
    (gol ? Array.from({ length: 26 }, (_, i) =>
      '<div class="confete" style="left:' + (4 + (i * 37) % 92) + '%;background:' +
      ['#ffd54a', '#4fc3f7', '#ec407a', '#aed581', '#fff'][i % 5] +
      ';animation-delay:' + (1.45 + (i % 7) * 0.09).toFixed(2) + 's"></div>').join('') : '') +
    '<div class="gol"><div class="goleiro">🧤</div><div class="bola">⚽</div></div><div class="batedor">🏃</div>' +
    '<div class="resultado">' + (gol ? '⚽ GOOOL!' : '🧤 DEFENDEU!') + '</div>' +
    '<div class="detalhe">' + escaparHtml(quemBateu) + ' bateu na ' + chute +
    ', goleiro foi pra ' + defesa + '.</div>' +
    '<div class="placar">' + escaparHtml(nomeDe(e, e.jogadores[0])) + ' <b>' + e.gols[e.jogadores[0]] +
    ' x ' + e.gols[e.jogadores[1]] + '</b> ' + escaparHtml(nomeDe(e, e.jogadores[1])) + '</div>' +
    '</div></body></html>';
}
async function telaPenalti(sock, jid, msg, e, extra) {
  const vez = e.fase === 'chute' ? e.batedor : e.goleiro;
  e.atualizadoEm = Date.now();
  const corpo = '━━━━━━━━━━━━━━━\n' + placarPenalti(e) + '\n━━━━━━━━━━━━━━━\n' +
    (extra ? extra + '\n' : '') +
    (e.fim ? '🏆 *' + nomeDe(e, e.vencedor) + ' venceu a disputa de pênaltis!*'
      : e.fase === 'chute'
        ? '🎯 Agora é pênalti pro @' + digitosDe(idMencao(e, e.batedor)) + ' (' + nomeDe(e, e.batedor) + ')!\nEscolha seu canto pra BATER: toca num botão aqui 👇 ou na tela HTML e manda o comando que ela mostrar (escolha secreta 🤫).\nSem botão/tela? Manda *$penaltipvp esquerda*, *meio* ou *direita*.'
        : '🧤 Agora escolha seu canto pra DEFENDER, @' + digitosDe(idMencao(e, e.goleiro)) + ' (' + nomeDe(e, e.goleiro) + ')!\nToca num botão aqui 👇 ou na tela HTML e manda o comando que ela mostrar (escolha secreta 🤫).\nSem botão/tela? Manda *$penaltipvp esquerda*, *meio* ou *direita*.');
  if (e.fim) {
    e.codigosTurno = null;
    return telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP', corpo, novo: true,
      botoes: [{ texto: '🔄 Revanche', id: 'fut_pen_revanche' }], mentions: [idMencao(e, e.vencedor)] });
  }
  // Tela HTML clicável do turno, com códigos opacos por canto.
  // O cartão vai JUNTO com botões de reserva: o relay da tela
  // HTML pode "dar certo" e mesmo assim o WhatsApp da pessoa não
  // desenhar a página — sem reserva, o jogo travava esperando
  // uma tela que nunca apareceu. Botão clicado é apagado do
  // grupo pelo index (bot ADM), igual antes.
  const codigos = gerarCodigosTurno(e);
  await telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP', corpo, novo: true,
    botoes: botoesCanto(), mentions: [idMencao(e, vez)] });
  try {
    await enviarHtml(sock, jid, htmlPenalti(e, codigos));
  } catch (err) {
    console.log('Futebol: tela HTML do pênalti recusada, botões do cartão valem:', err.message);
  }
}
function avisoSemTime(db, id, nome) {
  const t = acharTime(db, id);
  if (!t) return '⚠️ ' + nome + ' ainda não tem time (cria com *$criartime <nome>*), mas pode disputar o pênalti mesmo assim.';
  garantirElenco(t);
  if (!t.elenco.length) return '⚠️ O time de ' + nome + ' ainda não tem jogadores (abre pack com *$abrirpack prata*), mas pode disputar o pênalti mesmo assim.';
  return null;
}
async function telaDesafioPenalti(sock, jid, msg, e) {
  const db = lerDb();
  const avisos = [avisoSemTime(db, e.jogadores[0], nomeDe(e, e.jogadores[0])),
    avisoSemTime(db, e.jogadores[1], nomeDe(e, e.jogadores[1]))].filter(Boolean);
  const corpo = '🥅 *' + nomeDe(e, e.jogadores[0]) + '* desafiou @' + digitosDe(idMencao(e, e.jogadores[1])) +
    ' (' + nomeDe(e, e.jogadores[1]) + ') pra uma disputa de pênaltis!\n' +
    '5 cobranças de cada um, alternando batedor e goleiro. Empatou, morte súbita.\n\n' +
    '@' + digitosDe(idMencao(e, e.jogadores[1])) + ', topa? Responde *sim* ou *não* (sem prefixo) ou toca num botão 👇\n' +
    '⏳ Expira em 5 minutos.' + (avisos.length ? '\n\n' + avisos.join('\n') : '');
  await telaJogo(sock, jid, msg, e, { titulo: '⚽ DESAFIO DE PÊNALTI PVP', corpo, novo: true,
    botoes: [{ texto: '✅ Aceitar', id: 'fut_pen_aceitar' }, { texto: '❌ Recusar', id: 'fut_pen_recusar' }],
    mentions: [idMencao(e, e.jogadores[1])] });
}
function limparTimerPenalti(e) { if (e && e.timer) { clearTimeout(e.timer); e.timer = null; } }
async function criarDesafioPenalti(sock, jid, msg, eu, rival, nomes, chave, ids) {
  const e = { jogadores: [eu, rival], nomes, ids: ids || { [eu]: [eu], [rival]: [rival] },
    gols: { [eu]: 0, [rival]: 0 }, historico: { [eu]: [], [rival]: [] },
    batedor: eu, goleiro: rival, fase: 'aceite', chute: null, rodada: 1,
    fim: false, vencedor: null, chave: chave || null, atualizadoEm: Date.now(),
    expiraEm: Date.now() + 5 * 60 * 1000, timer: null };
  penaltis.set(jid, e);
  e.timer = setTimeout(async () => {
    if (penaltis.get(jid) === e && e.fase === 'aceite') {
      penaltis.delete(jid);
      try { await telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP',
        corpo: '⏰ O desafio de pênalti pra @' + digitosDe(idMencao(e, rival)) + ' (' + nomeDe(e, rival) + ') expirou sem resposta.',
        botoes: [], mentions: [idMencao(e, rival)] }); } catch (err) {}
    }
  }, 5 * 60 * 1000);
  if (e.timer.unref) e.timer.unref();
  await telaDesafioPenalti(sock, jid, msg, e);
  return e;
}
// Aceite/recusa do desafio: só quem foi desafiado responde.
async function responderDesafioPenalti(sock, msg, aceitou) {
  const jid = msg.key.remoteJid;
  const e = penaltis.get(jid);
  if (!e || e.fase !== 'aceite') return false;
  if (!ehJogador(e, e.jogadores[1], msg, sock)) return false;
  limparTimerPenalti(e);
  if (Date.now() > e.expiraEm) {
    penaltis.delete(jid);
    await telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP',
      corpo: '⏰ O desafio já tinha expirado. Desafia de novo com *$penaltipvp @pessoa*.', botoes: [], mentions: [] });
    return true;
  }
  if (!aceitou) {
    penaltis.delete(jid);
    await telaJogo(sock, jid, msg, e, { titulo: '⚽ PÊNALTI PVP',
      corpo: '❌ @' + digitosDe(idMencao(e, e.jogadores[1])) + ' (' + nomeDe(e, e.jogadores[1]) + ') recusou o desafio de pênalti. Fica pra próxima! 🥅',
      botoes: [], mentions: [idMencao(e, e.jogadores[1])] });
    return true;
  }
  await telaEscolhaCobrador(sock, jid, msg, e, '✅ *' + nomeDe(e, e.jogadores[1]) + ' topou!* Que comece a disputa! 🔥');
  return true;
}
// "sim"/"não" sem prefixo, igual ao namoro (só o desafiado).
async function processarRespostaFutebol(sock, msg, body) {
  const jid = msg.key.remoteJid;
  const txt = String(body || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const sim = ['sim', 'aceito', 'aceito sim', 'topo', 'quero', 'bora'].includes(txt);
  const nao = ['nao', 'recuso', 'nao quero', 'nao aceito'].includes(txt);
  if (!sim && !nao) return false;
  const e = penaltis.get(jid);
  if (e && e.fase === 'aceite' && await responderDesafioPenalti(sock, msg, sim)) return true;
  if (convitesJogo.has(jid) && await responderConviteJogo(sock, msg, sim)) return true;
  if (await confirmarJogoPendente(sock, msg, sim)) return true;
  // Proposta de negociar/trocar carta: só quem recebeu responde.
  if (propostas.has(jid)) return responderProposta(sock, msg, sim);
  return false;
}
async function cmdPenaltiPvp(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us'))
    return responder(sock, jid, msg, '⚽ O *$penaltipvp* é só no *grupo*, na mesma tela do jogo. Chama a galera lá! 👥');
  const eu = idDoRemetente(msg, sock);
  const euIds = idsDaMensagem(msg, sock);
  const arg = (args[0] || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const atual = penaltis.get(jid);
  // Disputa travada (ninguém jogou por 10 min) não bloqueia o
  // grupo pra sempre: expira e libera um desafio novo.
  if (atual && !atual.fim && atual.fase !== 'aceite' &&
      Date.now() - (atual.atualizadoEm || 0) > 10 * 60 * 1000) {
    limparTimerPenalti(atual); penaltis.delete(jid);
  }
  // código da tela HTML: $penaltipvp <código> (não revela o canto)
  // A mensagem da escolha é apagada do grupo (bot ADM): ninguém
  // copia o código nem vê o canto de quem escolheu por texto.
  if (/^\d{4}$/.test(arg) || CANTOS.includes(arg)) {
    try { await sock.sendMessage(jid, { delete: msg.key }); } catch (e) {}
    return /^\d{4}$/.test(arg) ? escolhaPenaltiCodigo(sock, msg, arg) : escolhaPenalti(sock, msg, arg);
  }
  if (arg === 'jogador') return escolhaCobrador(sock, msg, args.slice(1).join(' '));
  if (arg === 'direto') return escolhaCobrador(sock, msg, 'direto');
  if (arg === 'aceitar' || arg === 'sim') return responderDesafioPenalti(sock, msg, true);
  if (arg === 'recusar' || arg === 'nao') return responderDesafioPenalti(sock, msg, false);
  if (arg === 'cancelar') {
    const e = penaltis.get(jid);
    if (!e || e.fim) return responder(sock, jid, msg, '⚽ Não tem disputa de pênaltis rolando neste grupo.');
    if (!e.jogadores.some(j => ehJogador(e, j, msg, sock)))
      return responder(sock, jid, msg, '⚽ Só quem tá na disputa pode cancelar ela.');
    limparTimerPenalti(e); penaltis.delete(jid);
    return responder(sock, jid, msg, '🗑️ Disputa de pênaltis cancelada. Desafia de novo com *$penaltipvp @pessoa*.');
  }
  const mencao = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  let rival = normalizarJid(mencao);
  let rivalIds = rival ? idsComDono([rival]) : [];
  const anterior = penaltis.get(jid);
  if (!rival && anterior && anterior.fim &&
      anterior.jogadores.some(j => mesmoUsuario(euIds, idsComDono(idsDoJogador(anterior, j))))) {
    rival = anterior.jogadores.find(j => !mesmoUsuario(euIds, idsComDono(idsDoJogador(anterior, j))));
    if (rival) rivalIds = idsComDono(idsDoJogador(anterior, rival));
  }
  if (!rival) return responder(sock, jid, msg, '⚽ *PÊNALTI PVP*\nUse: *$penaltipvp @pessoa*\nA pessoa precisa topar (responder *sim*). 5 cobranças de cada um, alternando batedor e goleiro. Empatou, morte súbita!\nTravou? *$penaltipvp cancelar*');
  // IDs do rival pelos participantes do grupo: a menção pode vir
  // como LID e a resposta como telefone (ou o contrário) — guarda
  // os dois pra reconhecer a pessoa em qualquer formato.
  let nomeRival = 'Rival';
  try { const meta = await sock.groupMetadata(jid);
    const p = (meta.participants || []).find(x => {
      const idsP = [x.id, x.phoneNumber, x.lid].map(normalizarJid).filter(Boolean);
      return mesmoUsuario(idsP, rivalIds);
    });
    if (p) {
      nomeRival = p.name || p.notify || nomeRival;
      rivalIds = idsComDono(rivalIds.concat([p.id, p.phoneNumber, p.lid].map(normalizarJid).filter(Boolean)));
      rival = rivalIds.find(x => x.endsWith('@s.whatsapp.net')) || rival;
    }
  } catch (e) {}
  if (mesmoUsuario(euIds, rivalIds))
    return responder(sock, jid, msg, '😅 Você não pode disputar pênalti contra você mesmo!');
  if (penaltis.has(jid) && !penaltis.get(jid).fim)
    return responder(sock, jid, msg, '⚠️ Já tem uma disputa de pênaltis rolando neste grupo. Termina ela ou cancela com *$penaltipvp cancelar* (só quem tá jogando).');
  const nomeAnterior = id => {
    if (!anterior) return null;
    const chave = anterior.jogadores.find(j => mesmoUsuario(idsComDono(idsDoJogador(anterior, j)),
      id === eu ? euIds : rivalIds));
    return chave ? anterior.nomes[chave] : null;
  };
  const nomes = { [eu]: nomeAnterior(eu) || msg.pushName || 'Jogador 1',
                  [rival]: nomeAnterior(rival) || nomeRival };
  await criarDesafioPenalti(sock, jid, msg, eu, rival, nomes,
    anterior && anterior.fim ? anterior.chave : null, { [eu]: euIds, [rival]: rivalIds });
}
// Escolha pelo código da tela HTML: só vale pra pessoa da vez,
// neste turno, uma vez só — código dos outros/inventado não conta.
async function escolhaPenaltiCodigo(sock, msg, codigo) {
  const jid = msg.key.remoteJid;
  const e = penaltis.get(jid);
  if (!e || e.fim || e.fase === 'aceite' || e.fase === 'cobrador') return;
  const canto = e.codigosTurno && e.codigosTurno[codigo];
  if (!canto) {
    return responder(sock, jid, msg, '⚽ Esse código não é da tela atual do pênalti! Clica no canto na tela mais recente e manda o comando que ela mostrar.');
  }
  const vez = e.fase === 'chute' ? e.batedor : e.goleiro;
  if (!ehJogador(e, vez, msg, sock))
    return responder(sock, jid, msg, '⚽ Não é sua vez! Agora é a vez de @' + digitosDe(idMencao(e, vez)) + ' (' + nomeDe(e, vez) + ').');
  e.codigosTurno = null; // uso único: os códigos do turno morrem
  return escolhaPenalti(sock, msg, canto);
}
async function escolhaPenalti(sock, msg, canto) {
  const jid = msg.key.remoteJid;
  const e = penaltis.get(jid);
  if (!e || e.fim || e.fase === 'aceite')
    return responder(sock, jid, msg, '⚽ Não tem disputa de pênaltis esperando escolha neste grupo. Desafia com *$penaltipvp @pessoa*.');
  if (e.processando)
    return responder(sock, jid, msg, '⏳ Calma, a cobrança anterior ainda tá sendo mostrada!');
  // Na fase de escolher o cobrador, mandar o canto já vale como
  // "bater direto": não trava o jogo esperando botão.
  if (e.fase === 'cobrador') {
    if (!ehJogador(e, e.batedor, msg, sock)) return;
    e.cobrador = null; e.fase = 'chute';
  }
  const vez = e.fase === 'chute' ? e.batedor : e.goleiro;
  if (!ehJogador(e, vez, msg, sock))
    return responder(sock, jid, msg, '⚽ Não é sua vez! Agora é a vez de @' + digitosDe(idMencao(e, vez)) + ' (' + nomeDe(e, vez) + ').');
  e.atualizadoEm = Date.now();
  e.processando = true;
  if (e.fase === 'chute') {
    e.chute = canto; e.fase = 'defesa'; e.codigosTurno = null;
    // Escolha SECRETA: não mostra o canto até os dois escolherem.
    try {
      await telaPenalti(sock, jid, msg, e, '✅ @' + digitosDe(idMencao(e, e.batedor)) + ' (' + nomeDe(e, e.batedor) + ') escolheu o canto dele pra bater (secreto 🤫).');
    } finally { e.processando = false; }
    return;
  }
  // defesa escolhida: resolve
  const chuteFeito = e.chute;
  const gol = canto !== chuteFeito;
  e.historico[e.batedor].push(gol);
  if (gol) e.gols[e.batedor]++;
  const quemBateu = e.cobrador ? e.cobrador.nome + ' (' + nomeDe(e, e.batedor) + ')' : nomeDe(e, e.batedor);
  const resultado = gol
    ? '⚽ *GOOOL de ' + quemBateu + '!* Bateu na ' + chuteFeito + ', goleiro foi pra ' + canto + '.'
    : '🧤 *DEFENDEU, ' + nomeDe(e, e.goleiro) + '!* ' + quemBateu + ' bateu na ' + chuteFeito + ' e o goleiro adivinhou!';
  // Fim: CINCO cobranças de cada um; empatou, morte súbita em
  // pares (os dois batem; desempatou no par, acabou).
  const [a, b] = e.jogadores;
  const ca = e.historico[a].length, cb = e.historico[b].length;
  if (ca >= 5 && cb >= 5 && ca === cb && e.gols[a] !== e.gols[b]) {
    e.fim = true; e.vencedor = e.gols[a] > e.gols[b] ? a : b;
  } else {
    const tmp = e.batedor; e.batedor = e.goleiro; e.goleiro = tmp;
    e.fase = 'chute'; e.chute = null; e.cobrador = null; e.rodada++;
  }
  // Animação do resultado: GIF gerado no código (goleiro pulando
  // no canto dele / bola entrando no canto do chute) é a que
  // aparece de verdade; a tela HTML é a reserva se o GIF falhar.
  const animou = await enviarAnimacaoPenalti(sock, jid, msg, chuteFeito, canto);
  if (!animou) {
    try { await enviarHtml(sock, jid, htmlAnimacaoPenalti(e, chuteFeito, canto, gol, quemBateu)); }
    catch (err) { /* resultado já vai no cartão abaixo */ }
  }
  try {
    if (e.fim) await telaPenalti(sock, jid, msg, e, resultado);
    else await telaEscolhaCobrador(sock, jid, msg, e, resultado);
  } finally { e.processando = false; }
}

// ── Cor da camisa do time ($corcamisa) ───────────────────────────
// A cor escolhida aparece nos jogadores na tela HTML do jogo.
const CORES_CAMISA = {
  vermelho: '#e53935', azul: '#1e88e5', azulclaro: '#4fc3f7', verde: '#43a047',
  amarelo: '#fdd835', preto: '#263238', branco: '#eceff1', roxo: '#8e24aa',
  rosa: '#ec407a', laranja: '#fb8c00', cinza: '#757575', dourado: '#c9a227',
  marrom: '#6d4c41', vinho: '#880e4f',
};
function corCamisa(time, padrao) {
  const c = time && time.corCamisa;
  if (c && c.hex) return c;
  return padrao || { nome: 'azul', hex: CORES_CAMISA.azul };
}
const EMOJI_COR = { vermelho: '🟥', azul: '🟦', azulclaro: '🩵', verde: '🟩', amarelo: '🟨',
  preto: '⬛', branco: '⬜', roxo: '🟪', rosa: '🩷', laranja: '🟧', cinza: '🩶',
  dourado: '🟨', marrom: '🟫', vinho: '🟥' };
function uniforme(time, padrao) {
  const c = corCamisa(time, padrao);
  return (EMOJI_COR[c.nome] || '👕') + ' camisa ' + c.nome;
}
async function cmdCorCamisa(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  const busca = semAcento(args.join(' ')).toLowerCase().replace(/\s/g, '');
  const atual = corCamisa(time);
  if (!busca)
    return responder(sock, jid, msg, '👕 *COR DA CAMISA — ' + time.nome + '*\nCor atual: *' + atual.nome + '*\n\nEscolha: *$corcamisa <cor>*\n' +
      Object.keys(CORES_CAMISA).map(c => '• ' + c).join('\n') +
      '\n\nOu manda o código da cor: *$corcamisa #ff00aa*\nA camisa muda na tela do *$jogar* ⚽');
  let cor = null;
  if (/^#[0-9a-f]{6}$/i.test(busca)) cor = { nome: busca.toLowerCase(), hex: busca.toLowerCase() };
  else if (CORES_CAMISA[busca]) cor = { nome: busca, hex: CORES_CAMISA[busca] };
  if (!cor)
    return responder(sock, jid, msg, '🎨 Não conheço essa cor. Escolha uma: ' + Object.keys(CORES_CAMISA).join(', ') +
      ' — ou manda o código tipo *$corcamisa #ff00aa*');
  time.corCamisa = cor;
  salvarDb(db);
  return responder(sock, jid, msg, '👕✅ Camisa do *' + time.nome + '* agora é *' + cor.nome + '*!\n' +
    'Na próxima partida com *$jogar* seu time entra em campo vestindo ela ⚽');
}

// ── Partida rolando em HTML (tela animada, sem apertar nada) ─────
// O bot simula a partida ANTES, embute a linha do tempo inteira na
// página e manda os eventos no grupo no MESMO ritmo do relógio da
// tela: o que acontece na tela (gol, falta, cartão, defesa) é o
// que sai no grupo, com o placar batendo dos dois lados.
// Jogo dura 1 minuto cada tempo: 45 minutos de jogo = 1 minuto
// real (~1,33s por minuto de jogo), 2 minutos a partida inteira.
// M4_MS_POR_MINUTO só pros testes internos acelerarem o relógio.
const MS_POR_MINUTO = Math.max(1, parseInt(process.env.M4_MS_POR_MINUTO, 10) || 1333);
function titularesHtml(time) {
  garantirElenco(time);
  let lista = jogadoresPapel(time, 'principal');
  if (lista.length < 5)
    lista = time.jogadores.map(id => POR_ID.get(id)).filter(Boolean)
      .sort((a, b) => b.overall - a.overall).slice(0, 11);
  return lista.slice(0, 11).map(j => ({ nome: j.nome, pos: j.pos }));
}
// Tela da partida viva: posse de bola, toque de pé em pé, drible,
// marcação e corrida — ninguém fica parado com a bola no centro.
const SCRIPT_PARTIDA = `// Partida viva: posse de bola, toque de pé em pé, drible, marcação,
// corrida e comemoração — os jogadores nunca ficam parados no centro.
var cv = document.getElementById("campo"), ctx = cv.getContext("2d");
var W = 640, H = 420;
var formacao = [[0.055,0.5],[0.19,0.14],[0.165,0.38],[0.165,0.62],[0.19,0.86],
  [0.37,0.24],[0.345,0.5],[0.37,0.76],[0.55,0.16],[0.575,0.5],[0.55,0.84]];
var peles = ["#f2c79b","#e0ac7e","#c68642","#8d5524","#ffdbac","#a0663a"];
var cabelos = ["#1a1a1a","#3b2a1a","#6b4a2b","#111111","#8a8a8a","#d9b36c","#222222"];
function monta(tit, lado) {
  return tit.map(function (j, i) {
    var f = formacao[i % 11];
    var bx = lado === "A" ? f[0] : 1 - f[0];
    return { nome: j.nome, pos: j.pos, lado: lado, idx: i, bx: bx, by: f[1],
      x: bx, y: f[1], vx: 0, vy: 0, tx: bx, ty: f[1], dir: lado === "A" ? 1 : -1,
      fase: Math.random() * 6.28, corrida: Math.random() * 6.28,
      pele: peles[(i * 2 + (lado === "B" ? 3 : 0)) % peles.length],
      cabelo: cabelos[(i * 3 + (lado === "B" ? 2 : 0)) % cabelos.length],
      num: i + 1, vel: 0.085 + Math.random() * 0.045, comemora: 0, mergulho: 0, mergulhoY: 0.5 };
  });
}
var jogadores = monta(D.titA, "A").concat(monta(D.titB, "B"));
function doLado(lado) { return jogadores.filter(function (j) { return j.lado === lado; }); }
function goleiro(lado) { return doLado(lado)[0]; }
function dirAtaque(lado) { return lado === "A" ? 1 : -1; }
function golX(lado) { return lado === "A" ? 0.995 : 0.005; } // gol que o lado ataca
var posse = "A";
var portador = doLado("A")[6] || jogadores[0];
portador.x = 0.5; portador.y = 0.5;
var bola = { x: 0.5, y: 0.5, z: 0, giro: 0, modo: "pe", alvo: null, deX: 0.5, deY: 0.5,
  paraX: 0.5, paraY: 0.5, t0: 0, dur: 1, altura: 0, depois: null };
var confetes = [];
// Relógio ancorado no horário REAL de início da partida (D.inicio,
// marcado pelo bot): sair da mensagem e voltar NÃO reinicia o
// jogo — a tela retoma no minuto e placar certos.
var minuto = 0, ga = 0, gb = 0, evIdx = 0, t0 = D.inicio || Date.now(), ultimoFrame = Date.now();
var proximaDecisao = Date.now() + 700, pausaAte = 0, fimDeJogo = false;
var passes = 0, dribles = 0, roubadas = 0;
function agora() { return Date.now(); }
function limita(v, a, b) { return Math.max(a, Math.min(b, v)); }
function dist(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }
function maisPerto(lista, x, y, exceto) {
  var melhor = null, bd = 9;
  lista.forEach(function (j) { if (j === exceto) return;
    var d = dist(j.x, j.y, x, y); if (d < bd) { bd = d; melhor = j; } });
  return melhor;
}
function voa(paraX, paraY, dur, altura, depois) {
  bola.modo = "voo"; bola.deX = bola.x; bola.deY = bola.y;
  bola.paraX = paraX; bola.paraY = paraY; bola.t0 = agora();
  bola.dur = Math.max(120, dur); bola.altura = altura || 0; bola.depois = depois || null;
}
function confete(lado) {
  var cores = ["#ffd54a", "#4fc3f7", "#ec407a", "#aed581", "#ffffff"];
  for (var i = 0; i < 80; i++) confetes.push({ x: lado === "A" ? 606 : 34, y: 210,
    vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 280 - 70,
    cor: cores[i % 5], t0: agora(), giro: Math.random() * 6.28 });
}
function banner(txt, classe) {
  // Só o lance atual na telinha: chegou lance novo, substitui o
  // anterior no banner (nada de lista acumulando e enchendo a tela).
  var b = document.getElementById("banner");
  b.textContent = txt; b.className = "banner" + (classe ? " " + classe : "");
}
// ── Posicionamento: bloco do time anda junto com a bola ──────────
function alvosTaticos(t) {
  var comBola = posse;
  jogadores.forEach(function (j) {
    if (j === portador && bola.modo === "pe") return; // portador decide sozinho
    if (bola.modo === "voo" && bola.alvo === j) { j.tx = bola.paraX; j.ty = bola.paraY; return; }
    var meuTime = j.lado === comBola;
    var avanco = (bola.x - 0.5) * (meuTime ? 0.42 : 0.30);
    var tx = j.bx + avanco, ty = j.by + (bola.y - 0.5) * 0.22;
    // respiro individual: ninguém fica congelado
    tx += Math.sin(t / 1600 + j.fase) * 0.016;
    ty += Math.cos(t / 1300 + j.fase * 1.7) * 0.022;
    if (j.idx === 0) { // goleiro acompanha a bola na linha do gol
      tx = j.lado === "A" ? 0.045 : 0.955;
      ty = 0.5 + (bola.y - 0.5) * 0.45;
    }
    j.tx = limita(tx, 0.03, 0.97); j.ty = limita(ty, 0.06, 0.94);
  });
  // marcação: os dois mais perto do portador pressionam
  if (bola.modo === "pe" && portador) {
    var defensores = doLado(posse === "A" ? "B" : "A")
      .filter(function (j) { return j.idx !== 0; })
      .sort(function (a, b) { return dist(a.x, a.y, portador.x, portador.y) - dist(b.x, b.y, portador.x, portador.y); });
    if (defensores[0]) { defensores[0].tx = portador.x - dirAtaque(posse) * 0.035; defensores[0].ty = portador.y; }
    if (defensores[1]) { defensores[1].tx = portador.x + dirAtaque(posse) * 0.07;
      defensores[1].ty = portador.y + (defensores[1].y < portador.y ? -0.09 : 0.09); }
    // companheiro mais perto oferece opção de passe curta
    var apoio = maisPerto(doLado(posse).filter(function (j) { return j.idx !== 0; }),
      portador.x, portador.y, portador);
    if (apoio) { apoio.tx = limita(portador.x - dirAtaque(posse) * 0.1, 0.04, 0.96);
      apoio.ty = limita(portador.y + (apoio.y < 0.5 ? -0.17 : 0.17), 0.07, 0.93); }
  }
}
function moveJogadores(dt, t) {
  jogadores.forEach(function (j) {
    var dx = j.tx - j.x, dy = j.ty - j.y, d = Math.sqrt(dx * dx + dy * dy);
    var ehPortador = j === portador && bola.modo === "pe";
    var vmax = j.vel * (j.mergulho > 0 ? 2.6 : ehPortador ? 0.82 : 1.15);
    var desejadoX = 0, desejadoY = 0;
    if (d > 0.004) { var v = Math.min(vmax, d * 2.6); desejadoX = dx / d * v; desejadoY = dy / d * v; }
    j.vx += (desejadoX - j.vx) * Math.min(1, dt * 5);
    j.vy += (desejadoY - j.vy) * Math.min(1, dt * 5);
    j.x = limita(j.x + j.vx * dt, 0.02, 0.98);
    j.y = limita(j.y + j.vy * dt, 0.045, 0.955);
    var vel = Math.sqrt(j.vx * j.vx + j.vy * j.vy);
    if (Math.abs(j.vx) > 0.008) j.dir = j.vx > 0 ? 1 : -1;
    j.corrida += dt * (4 + vel * 95);
    if (j.comemora > 0) j.comemora -= dt;
    if (j.mergulho > 0) j.mergulho -= dt;
  });
}
// ── Decisões com a bola: tocar, driblar, virar o jogo, roubar ────
// Chegou na cara do gol, FINALIZA: chute de verdade com defesa do
// goleiro ou pra fora. Lance ambiente da tela — nunca vira gol
// (gol só o da linha do tempo, que sai igual no grupo), então o
// placar da tela nunca dessincroniza do grupo.
function finalizar() {
  var dir = dirAtaque(posse), gx = golX(posse);
  var gk = goleiro(posse === "A" ? "B" : "A");
  var alvoY = 0.5 + (Math.random() - 0.5) * 0.2;
  bola.alvo = null;
  if (Math.random() < 0.58) { // defesa do goleiro, que fica com a bola
    gk.mergulho = 1.4; gk.mergulhoY = alvoY; gk.ty = alvoY;
    gk.tx = posse === "A" ? 0.965 : 0.035;
    voa(gx - dir * 0.035, alvoY, 480, 0.03, function () {
      posse = gk.lado; portador = gk; bola.modo = "pe";
      proximaDecisao = agora() + 1000; // goleiro repõe a bola
    });
  } else { // pra fora, raspando a trave; tiro de meta do goleiro
    var foraY = Math.random() < 0.5 ? 0.355 : 0.645;
    gk.mergulho = 1.2; gk.mergulhoY = foraY; gk.ty = foraY;
    gk.tx = posse === "A" ? 0.965 : 0.035;
    voa(gx, foraY, 520, 0.04, function () {
      posse = gk.lado; portador = gk;
      bola.x = gk.x; bola.y = gk.y; bola.modo = "pe";
      proximaDecisao = agora() + 1100;
    });
  }
  pausaAte = agora() + 650;
  proximaDecisao = agora() + 999999; // espera o chute terminar
}
function naCaraDoGol() {
  if (!portador) return false;
  var dir = dirAtaque(posse);
  var avancado = dir > 0 ? portador.x > 0.79 : portador.x < 0.21;
  return avancado && Math.abs(portador.y - 0.5) < 0.36;
}
function tocarBola() {
  var time = doLado(posse), dir = dirAtaque(posse);
  if (naCaraDoGol()) { finalizar(); return; }
  var opcoes = time.filter(function (j) { return j !== portador && j.idx !== 0; });
  if (!opcoes.length) return;
  var pressionado = maisPerto(doLado(posse === "A" ? "B" : "A"), portador.x, portador.y, null);
  var sobPressao = pressionado && dist(pressionado.x, pressionado.y, portador.x, portador.y) < 0.085;
  var sorteio = Math.random();
  if (sobPressao && sorteio < 0.11) { // roubada! posse troca de lado
    posse = posse === "A" ? "B" : "A"; portador = pressionado; roubadas++;
    proximaDecisao = agora() + 650 + Math.random() * 700; return;
  }
  if (sorteio < (sobPressao ? 0.48 : 0.34)) { // drible: arranca pra frente desviando
    dribles++;
    portador.tx = limita(portador.x + dir * (0.13 + Math.random() * 0.1), 0.05, 0.95);
    portador.ty = limita(portador.y + (Math.random() - 0.5) * 0.3, 0.08, 0.92);
    proximaDecisao = agora() + 750 + Math.random() * 650; return;
  }
  // passe: prefere companheiro à frente e livre; às vezes recua ou vira o jogo
  var virada = Math.random() < 0.14;
  opcoes.sort(function (a, b) {
    function nota(j) {
      var avanco = (j.x - portador.x) * dir;
      var marcador = maisPerto(doLado(posse === "A" ? "B" : "A"), j.x, j.y, null);
      var livre = marcador ? Math.min(0.2, dist(marcador.x, marcador.y, j.x, j.y)) : 0.2;
      var n = avanco * 1.5 + livre * 1.2 - dist(j.x, j.y, portador.x, portador.y) * 0.35 + Math.random() * 0.14;
      if (virada) n += Math.abs(j.y - portador.y) * 0.9;
      return n;
    }
    return nota(b) - nota(a);
  });
  var receptor = opcoes[0];
  var enfiada = Math.random() < 0.3; // bola no espaço, na frente do companheiro
  var px = limita(receptor.x + (enfiada ? dir * 0.07 : 0), 0.03, 0.97);
  var py = limita(receptor.y + (Math.random() - 0.5) * 0.03, 0.05, 0.95);
  var d = dist(bola.x, bola.y, px, py);
  bola.alvo = receptor; passes++;
  voa(px, py, d / 0.62 * 1000, d > 0.3 ? 0.035 : 0.008, function () {
    portador = receptor; bola.modo = "pe"; bola.alvo = null;
    proximaDecisao = agora() + 420 + Math.random() * 950;
  });
  proximaDecisao = agora() + 999999; // espera o passe chegar
}
function conduzir(t) {
  if (!portador || bola.modo !== "pe") return;
  var dir = dirAtaque(posse);
  var marcador = maisPerto(doLado(posse === "A" ? "B" : "A"), portador.x, portador.y, null);
  var desvio = 0;
  if (marcador && dist(marcador.x, marcador.y, portador.x, portador.y) < 0.11)
    desvio = (portador.y < marcador.y ? -1 : 1) * 0.13; // sai do marcador driblando
  var alvoX = portador.x + dir * 0.16;
  // perto da área, corta pra dentro em vez de sair do campo
  if ((dir > 0 && portador.x > 0.8) || (dir < 0 && portador.x < 0.2)) alvoX = portador.x + dir * 0.05;
  portador.tx = limita(alvoX, 0.04, 0.96);
  portador.ty = limita(0.5 + Math.sin(t / 1100 + portador.fase) * 0.24 + desvio, 0.07, 0.93);
  // na cara do gol não fica enrolando: decide e chuta logo
  if (naCaraDoGol()) proximaDecisao = Math.min(proximaDecisao, agora() + 220);
  if (agora() >= proximaDecisao) tocarBola();
}
function atualizarBola(dt) {
  if (bola.modo === "pe" && portador) {
    var dir = dirAtaque(posse);
    var alvoX = portador.x + portador.dir * 0.021, alvoY = portador.y + 0.028;
    bola.x += (alvoX - bola.x) * Math.min(1, dt * 14);
    bola.y += (alvoY - bola.y) * Math.min(1, dt * 14);
    bola.z = 0; bola.giro += dt * 9;
  } else if (bola.modo === "voo") {
    var p = Math.min(1, (agora() - bola.t0) / bola.dur);
    var ease = 1 - Math.pow(1 - p, 1.6);
    bola.x = bola.deX + (bola.paraX - bola.deX) * ease;
    bola.y = bola.deY + (bola.paraY - bola.deY) * ease;
    bola.z = Math.sin(p * 3.1416) * bola.altura;
    bola.giro += dt * 16;
    if (p >= 1) { var dep = bola.depois; bola.depois = null; bola.z = 0;
      if (dep) dep(); else bola.modo = "solto"; }
  }
}
function saidaDeBola(ladoQueSai) {
  jogadores.forEach(function (j) { j.tx = j.bx; j.ty = j.by; j.comemora = 0; });
  posse = ladoQueSai;
  portador = doLado(ladoQueSai)[6] || doLado(ladoQueSai)[0];
  portador.x = 0.5; portador.y = 0.5; portador.tx = 0.5; portador.ty = 0.5;
  bola.modo = "pe"; bola.alvo = null; bola.x = 0.5; bola.y = 0.5; bola.z = 0;
  proximaDecisao = agora() + 900;
}
// ── Eventos da simulação (gol, defesa, trave…) ───────────────────
function autorEmCampo(e) {
  var time = doLado(e.lado);
  var achado = time.filter(function (j) { return j.nome === e.autor; })[0];
  if (achado) return achado;
  var atacantes = time.filter(function (j) { return j.idx >= 8; });
  return atacantes[Math.floor(Math.random() * atacantes.length)] || time[9] || time[0];
}
function chuteAoGol(e, destino, dur, altura, depois) {
  var autor = autorEmCampo(e), dir = dirAtaque(e.lado), gx = golX(e.lado);
  posse = e.lado; portador = autor;
  autor.x = limita(gx - dir * (e.anim === "penalti" ? 0.115 : e.anim === "bomba" ? 0.3 : 0.19), 0.05, 0.95);
  autor.y = limita(destino.y + (Math.random() - 0.5) * 0.1, 0.2, 0.8);
  autor.tx = autor.x; autor.ty = autor.y; autor.dir = dir;
  bola.x = autor.x + dir * 0.025; bola.y = autor.y + 0.03; bola.alvo = null;
  voa(destino.x, destino.y, dur, altura, depois);
}
function evento(e) {
  var dir = dirAtaque(e.lado), gx = golX(e.lado);
  var alvoY = 0.42 + Math.random() * 0.16;
  if (e.tipo === "gol") {
    if (e.lado === "A") ga++; else gb++;
    document.getElementById("ga").textContent = ga;
    document.getElementById("gb").textContent = gb;
    var dur = e.anim === "penalti" ? 600 : e.anim === "bomba" ? 520 :
      e.anim === "contraataque" ? 1300 : 900;
    var alt = e.anim === "falta" ? 0.085 : e.anim === "bicicleta" || e.anim === "cobertura" ? 0.13 :
      e.anim === "cabeca" ? 0.065 : 0.025;
    chuteAoGol(e, { x: gx, y: alvoY }, dur, alt, function () { bola.modo = "solto"; });
    var gk = goleiro(e.lado === "A" ? "B" : "A");
    gk.mergulho = 1.5; gk.mergulhoY = alvoY; gk.ty = alvoY; gk.tx = e.lado === "A" ? 0.965 : 0.035;
    doLado(e.lado).forEach(function (j) { j.comemora = 2.6; });
    confete(e.lado); banner(e.texto, "gol");
    pausaAte = agora() + 3000;
    setTimeout(function () { if (!fimDeJogo) saidaDeBola(e.lado === "A" ? "B" : "A"); }, 3000);
  } else if (e.tipo === "defesa") {
    chuteAoGol(e, { x: gx - dir * 0.035, y: alvoY }, 680, 0.03, function () {
      var gk = goleiro(e.lado === "A" ? "B" : "A");
      posse = gk.lado; portador = gk; bola.modo = "pe";
      proximaDecisao = agora() + 1100; // goleiro repõe a bola
    });
    var gk2 = goleiro(e.lado === "A" ? "B" : "A");
    gk2.mergulho = 1.4; gk2.mergulhoY = alvoY; gk2.ty = alvoY; gk2.tx = e.lado === "A" ? 0.965 : 0.035; banner(e.texto);
    pausaAte = agora() + 900;
  } else if (e.tipo === "trave") {
    var gk3 = goleiro(e.lado === "A" ? "B" : "A");
    gk3.mergulho = 1.3; gk3.mergulhoY = 0.405; gk3.ty = 0.405;
    gk3.tx = e.lado === "A" ? 0.965 : 0.035;
    chuteAoGol(e, { x: gx, y: 0.405 }, 620, 0.045, function () {
      var defensor = maisPerto(doLado(e.lado === "A" ? "B" : "A"), bola.x, bola.y, null);
      voa(limita(gx - dir * 0.24, 0.05, 0.95), 0.62, 750, 0.06, function () {
        if (defensor) { posse = defensor.lado; portador = defensor; bola.modo = "pe";
          proximaDecisao = agora() + 700; }
      });
    });
    banner(e.texto); pausaAte = agora() + 900;
  } else if (e.tipo === "escanteio") {
    posse = e.lado;
    var cobrador = doLado(e.lado)[8] || doLado(e.lado)[0];
    portador = cobrador; cobrador.x = gx - dir * 0.02; cobrador.y = 0.06;
    bola.x = cobrador.x; bola.y = cobrador.y; bola.modo = "pe";
    banner(e.texto); pausaAte = agora() + 700;
    proximaDecisao = agora() + 800;
  } else if (e.tipo === "relogio") {
    banner(e.texto);
    if (e.minuto === 45) { pausaAte = agora() + 1600;
      setTimeout(function () { if (!fimDeJogo) saidaDeBola("B"); }, 1600); }
  } else if (e.tipo === "penalti" || e.tipo === "penaltis" || e.tipo === "prorrogacao") {
    banner(e.texto);
    if (e.tipo === "prorrogacao") { pausaAte = agora() + 1400;
      setTimeout(function () { if (!fimDeJogo) saidaDeBola("A"); }, 1400); }
  } else {
    posse = e.lado || posse;
    var quem = autorEmCampo(e); portador = quem; bola.modo = "pe"; bola.alvo = null;
    bola.x = quem.x; bola.y = quem.y;
    banner(e.texto); proximaDecisao = agora() + 900;
  }
}
// ── Desenho ───────────────────────────────────────────────────────
function corEscura(hex) {
  var n = parseInt(hex.slice(1), 16);
  var r = Math.floor(((n >> 16) & 255) * 0.62), g = Math.floor(((n >> 8) & 255) * 0.62),
      b = Math.floor((n & 255) * 0.62);
  return "rgb(" + r + "," + g + "," + b + ")";
}
function desenhaCampo() {
  for (var i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? "#1d8544" : "#17753a";
    ctx.fillRect(i * 64, 0, 64, H); }
  ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 3;
  ctx.strokeRect(16, 16, W - 32, H - 32);
  ctx.beginPath(); ctx.moveTo(W / 2, 16); ctx.lineTo(W / 2, H - 16); ctx.stroke();
  ctx.beginPath(); ctx.arc(W / 2, H / 2, 54, 0, 6.29); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(W / 2, H / 2, 4, 0, 6.29); ctx.fill();
  ctx.strokeRect(16, 116, 78, 188); ctx.strokeRect(W - 94, 116, 78, 188);
  ctx.strokeRect(16, 162, 32, 96); ctx.strokeRect(W - 48, 162, 32, 96);
  ctx.beginPath(); ctx.arc(68, H / 2, 3.5, 0, 6.29); ctx.fill();
  ctx.beginPath(); ctx.arc(W - 68, H / 2, 3.5, 0, 6.29); ctx.fill();
  // gols com rede
  [2, W - 16].forEach(function (gx) {
    ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fillRect(gx, 172, 14, 76);
    ctx.strokeStyle = "rgba(30,30,30,.55)"; ctx.lineWidth = 1;
    for (var i = 1; i < 5; i++) { ctx.beginPath();
      ctx.moveTo(gx, 172 + i * 15); ctx.lineTo(gx + 14, 172 + i * 15); ctx.stroke(); }
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.strokeRect(gx, 172, 14, 76);
  });
}
function desenhaJogador(j, t) {
  var x = j.x * W, y = j.y * H;
  var vel = Math.sqrt(j.vx * j.vx + j.vy * j.vy);
  var correndo = Math.min(1, vel / 0.09);
  var passo = Math.sin(j.corrida) * (2 + correndo * 7);
  var quique = Math.abs(Math.sin(j.corrida)) * correndo * 2.2;
  var comemorando = j.comemora > 0;
  var pulo = comemorando ? Math.abs(Math.sin(t / 160 + j.fase)) * 9 : 0;
  var mergulhando = j.mergulho > 0;
  var cor = j.idx === 0 ? (j.lado === "A" ? "#ffd54a" : "#263238") : (j.lado === "A" ? D.corA : D.corB);
  var corCalcao = corEscura(j.lado === "A" ? D.corA : D.corB);
  // sombra
  ctx.beginPath(); ctx.ellipse(x, y + 19, 13, 4.5, 0, 0, 6.29);
  ctx.fillStyle = "rgba(0,0,0,.32)"; ctx.fill();
  if (j === portador && bola.modo === "pe") { // anel de quem está com a bola
    ctx.beginPath(); ctx.ellipse(x, y + 19, 17 + Math.sin(t / 180) * 2, 6, 0, 0, 6.29);
    ctx.strokeStyle = "rgba(255,213,74,.95)"; ctx.lineWidth = 2.4; ctx.stroke();
  }
  ctx.save();
  ctx.translate(x, y - quique - pulo);
  if (mergulhando) ctx.rotate(limita((j.mergulhoY - 0.5) * 2.6, -1.05, 1.05) * (j.lado === "A" ? 1 : -1) * -1);
  ctx.scale(j.dir, 1);
  ctx.lineCap = "round";
  // pernas: coxa (calção) + canela (meião) + chuteira
  [-1, 1].forEach(function (s) {
    var peX = s * 4 + passo * s, peY = 18 - Math.max(0, passo * s) * 0.45;
    ctx.strokeStyle = corCalcao; ctx.lineWidth = 5.4;
    ctx.beginPath(); ctx.moveTo(s * 3.4, 4); ctx.lineTo(s * 4 + passo * s * 0.55, 11); ctx.stroke();
    ctx.strokeStyle = j.pele; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(s * 4 + passo * s * 0.55, 11); ctx.lineTo(peX, peY - 3); ctx.stroke();
    ctx.strokeStyle = cor; ctx.lineWidth = 4.6; // meião
    ctx.beginPath(); ctx.moveTo(peX - passo * s * 0.12, peY - 6); ctx.lineTo(peX, peY - 2); ctx.stroke();
    ctx.fillStyle = "#161616"; // chuteira
    ctx.beginPath(); ctx.ellipse(peX + 2.6, peY, 4.6, 2.4, 0, 0, 6.29); ctx.fill();
  });
  // braços com manga da camisa
  [-1, 1].forEach(function (s) {
    var maoX, maoY;
    if (comemorando) { maoX = s * 11; maoY = -24; }
    else if (mergulhando) { maoX = 15; maoY = -8 + s * 5; }
    else { maoX = s * 9.5; maoY = 3 - passo * s * 0.75; }
    ctx.strokeStyle = cor; ctx.lineWidth = 5.6;
    ctx.beginPath(); ctx.moveTo(s * 6.4, -9); ctx.lineTo(s * 8.6, -4); ctx.stroke();
    ctx.strokeStyle = j.pele; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(s * 8.6, -4); ctx.lineTo(maoX, maoY); ctx.stroke();
    if (j.idx === 0) { ctx.beginPath(); ctx.arc(maoX, maoY, 3.6, 0, 6.29);
      ctx.fillStyle = "#fff"; ctx.fill(); } // luva do goleiro
  });
  // camisa com faixa e número
  ctx.fillStyle = cor;
  ctx.beginPath();
  ctx.moveTo(-8, -13); ctx.lineTo(8, -13); ctx.lineTo(7, 6); ctx.lineTo(-7, 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(-2.2, -13, 4.4, 19);
  ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = "900 9.5px Arial"; ctx.textAlign = "center";
  ctx.fillText(String(j.num), 0, 2.5);
  // calção
  ctx.fillStyle = corCalcao; ctx.fillRect(-7.4, 5, 14.8, 5.4);
  // cabeça, cabelo e olho
  ctx.beginPath(); ctx.arc(0, -20, 7, 0, 6.29); ctx.fillStyle = j.pele; ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -21.6, 7, 3.35, 6.05); ctx.lineTo(7, -20.5);
  ctx.lineTo(-7, -20.5); ctx.closePath(); ctx.fillStyle = j.cabelo; ctx.fill();
  ctx.beginPath(); ctx.arc(3.4, -19.6, 1.15, 0, 6.29); ctx.fillStyle = "#1a1a1a"; ctx.fill();
  ctx.restore();
  if (j === portador && bola.modo === "pe") { // nome de quem está com a bola
    ctx.font = "800 10px Arial"; ctx.textAlign = "center";
    var largura = ctx.measureText(j.nome).width + 12;
    ctx.fillStyle = "rgba(0,0,0,.62)";
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - largura / 2, y - 46 - pulo, largura, 15, 7); else ctx.rect(x - largura / 2, y - 46 - pulo, largura, 15); ctx.fill();
    ctx.fillStyle = "#ffd54a"; ctx.fillText(j.nome, x, y - 35 - pulo);
  }
}
function desenhaBola() {
  var x = bola.x * W, y = bola.y * H, alt = bola.z * H;
  ctx.beginPath(); ctx.ellipse(x, y + 7, 8.5 - Math.min(3, alt * 0.05), 3, 0, 0, 6.29);
  ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fill();
  var r = 7.6 + Math.min(3.4, alt * 0.055);
  ctx.beginPath(); ctx.arc(x, y - alt, r, 0, 6.29);
  ctx.fillStyle = "#ffffff"; ctx.fill();
  ctx.strokeStyle = "#222"; ctx.lineWidth = 1.7; ctx.stroke();
  ctx.fillStyle = "#222";
  for (var i = 0; i < 5; i++) {
    var a = bola.giro + i * 1.257;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r * 0.58, y - alt + Math.sin(a) * r * 0.58, r * 0.24, 0, 6.29);
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x, y - alt, r * 0.3, 0, 6.29); ctx.fill();
}
function desenha(t) {
  desenhaCampo();
  var ordenados = jogadores.slice().sort(function (a, b) { return a.y - b.y; });
  ordenados.forEach(function (j) { desenhaJogador(j, t); });
  desenhaBola();
  confetes = confetes.filter(function (c) { return t - c.t0 < 2600; });
  confetes.forEach(function (c) {
    var idade = (t - c.t0) / 1000;
    var cx = c.x + c.vx * idade, cy = c.y + c.vy * idade + 150 * idade * idade;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(c.giro + idade * 5);
    ctx.fillStyle = c.cor; ctx.fillRect(-3, -5, 6, 10); ctx.restore();
  });
}
function tick() {
  var t = agora();
  var dt = Math.min(0.05, (t - ultimoFrame) / 1000); ultimoFrame = t;
  minuto = Math.min(D.duracao, Math.floor((t - t0) / D.msMin));
  document.getElementById("min").textContent = minuto;
  document.getElementById("fase").textContent = minuto >= D.duracao ? "fim de jogo!" :
    minuto > 90 ? "prorrogação!" : minuto === 45 ? "intervalo!" : minuto > 45 ? "2º tempo" : "1º tempo";
  while (evIdx < D.eventos.length && D.eventos[evIdx].minuto <= minuto) {
    evento(D.eventos[evIdx]); evIdx++;
  }
  if (t >= pausaAte && !fimDeJogo) { alvosTaticos(t); conduzir(t); }
  else if (pausaAte > t) { // comemoração/pausa: time do gol pula, resto volta pra posição
    jogadores.forEach(function (j) { if (j.comemora <= 0) { j.tx = j.bx; j.ty = j.by; } });
  }
  moveJogadores(dt, t);
  atualizarBola(dt);
  desenha(t);
  if (minuto < D.duracao || evIdx < D.eventos.length) requestAnimationFrame(tick);
  else { fimDeJogo = true;
    banner("🏁 FIM DE JOGO! " + D.nomeA + " " + ga + " x " + gb + " " + D.nomeB, "gol");
    var vencedor = ga === gb ? null : (ga > gb ? "A" : "B");
    if (vencedor) doLado(vencedor).forEach(function (j) { j.comemora = 99; });
    var fim = agora() + 5000;
    (function comemora() { var tt = agora();
      moveJogadores(Math.min(0.05, (tt - ultimoFrame) / 1000), tt); ultimoFrame = tt;
      atualizarBola(0.016); desenha(tt);
      if (tt < fim) requestAnimationFrame(comemora); })();
  }
}
// Retomada: a tela pode ser (re)aberta no meio da partida (sair da
// mensagem e voltar). O estado vem do tempo decorrido desde o
// início real: placar, minuto e lances já acontecidos entram de
// uma vez, sem animação, e o jogo continua de onde estava.
function retomar() {
  var decorrido = Math.floor((agora() - t0) / D.msMin);
  if (decorrido <= 0) return;
  minuto = Math.min(D.duracao, decorrido);
  while (evIdx < D.eventos.length && D.eventos[evIdx].minuto <= minuto) {
    var e = D.eventos[evIdx++];
    if (e.tipo === "gol") { if (e.lado === "A") ga++; else gb++; }
    banner(e.texto, e.tipo === "gol" ? "gol" : "");
  }
  document.getElementById("ga").textContent = ga;
  document.getElementById("gb").textContent = gb;
  document.getElementById("min").textContent = minuto;
  if (minuto < D.duracao)
    banner("📺 Você voltou! Jogo em andamento: " + D.nomeA + " " + ga + " x " + gb +
      " " + D.nomeB + " — " + minuto + "' ⏱️");
}
retomar();
requestAnimationFrame(tick);
`;
function htmlPartida(meu, rival, sim, inicio) {
  const corA = corCamisa(meu, { nome: 'azul', hex: CORES_CAMISA.azul });
  let corB = corCamisa(rival, { nome: 'vermelho', hex: CORES_CAMISA.vermelho });
  if (corB.hex === corA.hex) corB = { nome: 'branco', hex: CORES_CAMISA.branco };
  const dados = {
    nomeA: meu.nome, nomeB: rival.nome, forcaA: sim.forcaA, forcaB: sim.forcaB,
    corA: corA.hex, corB: corB.hex, corNomeA: corA.nome, corNomeB: corB.nome,
    duracao: sim.duracao || 90, msMin: MS_POR_MINUTO, inicio: inicio || Date.now(),
    titA: titularesHtml(meu), titB: titularesHtml(rival),
    chance: sim.chance || { a: 40, empate: 25, b: 35 }, posseA: sim.posseA || 50,
    eventos: sim.eventos.map(e => ({ minuto: e.minuto, tipo: e.tipo, lado: e.lado,
      autor: e.autor || '', anim: e.anim || '', texto: e.texto.replace(/\*/g, '') })),
  };
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}' +
    'body{margin:0;background:#062b14;color:#fff;padding:10px}' +
    '.tv{background:linear-gradient(180deg,#10281a,#0a1f12);border:2px solid rgba(255,213,74,.65);border-radius:14px;padding:8px 10px 9px;margin-bottom:8px;box-shadow:0 4px 14px rgba(0,0,0,.45)}' +
    '.tvTopo{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:900;letter-spacing:1.4px;color:#ffd54a}' +
    '.vivo{display:inline-flex;align-items:center;gap:5px;color:#ff5252}' +
    '.ponto{width:9px;height:9px;border-radius:50%;background:#ff1744;animation:pulsa 1s ease-in-out infinite alternate}' +
    '@keyframes pulsa{from{opacity:1;transform:scale(1)}to{opacity:.35;transform:scale(.75)}}' +
    '.placar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:6px}' +
    '.time{flex:1;display:flex;align-items:center;gap:7px;font-weight:900;font-size:15px;line-height:1.15;min-width:0}' +
    '.time.dir{flex-direction:row-reverse;text-align:right}' +
    '.nomeTime{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.camisa{flex:0 0 auto;width:18px;height:18px;border-radius:5px;border:2px solid #fff}' +
    '.gols{flex:0 0 auto;background:#fff;color:#10281a;border-radius:10px;font-size:27px;font-weight:900;padding:1px 13px;letter-spacing:1px}' +
    '.relogio{flex:0 0 auto;background:#ffd54a;color:#17301f;border-radius:10px;font-weight:900;font-size:16px;padding:5px 10px;text-align:center;line-height:1.1}' +
    '.relogio small{display:block;font-size:9.5px;font-weight:800;letter-spacing:.4px}' +
    '.tvInfo{text-align:center;font-size:11.5px;opacity:.92;margin-top:6px}' +
    'canvas{width:100%;border:3px solid #fff;border-radius:14px;display:block}' +
    '.palco{position:relative}' +
    '.marca{position:absolute;top:10px;right:12px;font-size:12px;font-weight:900;letter-spacing:1.2px;color:rgba(255,255,255,.62);text-shadow:0 1px 4px rgba(0,0,0,.75);pointer-events:none}' +
    '.banner{min-height:52px;background:rgba(0,0,0,.45);border-radius:12px;padding:9px 12px;margin-top:8px;font-size:15px;line-height:1.4;text-align:center}' +
    '.banner.gol{background:#ffd54a;color:#17301f;font-weight:900;font-size:17px}' +
    '.chance{display:flex;height:20px;border-radius:10px;overflow:hidden;margin:4px 0 2px;font-size:11px;font-weight:900}' +
    '.chance div{display:flex;align-items:center;justify-content:center;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);min-width:34px}' +
    '.chanceRot{text-align:center;font-size:12px;opacity:.95;margin-bottom:6px}' +
    '</style></head><body>' +
    '<div class="tv"><div class="tvTopo"><span>⚽ ' + nomeBot() + ' FUTEBOL</span>' +
    '<span class="vivo"><span class="ponto"></span>AO VIVO</span></div>' +
    '<div class="placar"><div class="time"><span class="camisa" style="background:' + dados.corA + '"></span>' +
    '<span class="nomeTime">' + escaparHtml(meu.nome) + '</span></div>' +
    '<div class="gols"><span id="ga">0</span> x <span id="gb">0</span></div>' +
    '<div class="time dir"><span class="camisa" style="background:' + dados.corB + '"></span>' +
    '<span class="nomeTime">' + escaparHtml(rival.nome) + '</span></div>' +
    '<div class="relogio">⏱️ <span id="min">0</span>\'<small id="fase">começou o jogo!</small></div></div>' +
    '<div class="tvInfo">camisa ' + escaparHtml(corA.nome) + ' • força ' + sim.forcaA +
    ' &nbsp;|&nbsp; 1 min cada tempo &nbsp;|&nbsp; força ' + sim.forcaB + ' • camisa ' + escaparHtml(corB.nome) + '</div>' +
    '<div class="chance"><div style="background:' + dados.corA + ';width:' + dados.chance.a + '%">' + dados.chance.a + '%</div>' +
    '<div style="background:#616161;width:' + dados.chance.empate + '%">' + dados.chance.empate + '%</div>' +
    '<div style="background:' + dados.corB + ';width:' + dados.chance.b + '%">' + dados.chance.b + '%</div></div>' +
    '<div class="chanceRot">🎲 Chance de vencer: ' + escaparHtml(meu.nome) + ' ' + dados.chance.a +
    '% • empate ' + dados.chance.empate + '% • ' + escaparHtml(rival.nome) + ' ' + dados.chance.b +
    '% (zebra sempre pode acontecer!)</div></div>' +
    '<div class="palco"><canvas id="campo" width="640" height="420"></canvas>' +
    '<div class="marca">' + escaparHtml(nomeBot().replace(/\s*bot$/i, '')) + ' TV • AO VIVO</div></div>' +
    '<div class="banner" id="banner">🏟️ Bola rolando! Os dois times em campo…</div>' +
    '<script>var D=' + JSON.stringify(dados).replace(/</g, '\\u003c') + ';' + SCRIPT_PARTIDA +
    '</script></body></html>';
}

// ── Partida ($jogar) ─────────────────────────────────────────────
const partidas = new Map(); // jid -> { donoId, pendentes: [] } (substituições)
// Convite de partida: $jogar @pessoa convida, a pessoa confirma
// sim/nao antes de comecar (nao sai partida direta).
const convitesJogo = new Map(); // jid -> convite
async function responderConviteJogo(sock, msg, aceitou) {
  const jid = msg.key.remoteJid;
  const c = convitesJogo.get(jid);
  if (!c) return false;
  const euIds = idsDaMensagem(msg, sock);
  if (!mesmoUsuario(euIds, c.paraIds)) return false;
  convitesJogo.delete(jid);
  if (c.timer) clearTimeout(c.timer);
  if (Date.now() > c.expiraEm) {
    await responder(sock, jid, msg, '⏰ O convite de partida já tinha expirado. Convida de novo com *$jogar @pessoa*.');
    return true;
  }
  if (!aceitou) {
    await sock.sendMessage(jid, { text: '❌ @' + digitosDe(c.paraId) + ' (' + c.paraNome + ') recusou a partida contra @' +
      digitosDe(c.deId) + ' (' + c.deNome + '). Fica pra próxima! ⚽', mentions: [c.deId, c.paraId] }, { quoted: msg });
    return true;
  }
  await sock.sendMessage(jid, { text: '✅ *' + c.paraNome + ' topou!* Que comece a partida! 🔥⚽',
    mentions: [c.deId, c.paraId] }, { quoted: msg });
  // O oponente vai GUARDADO no convite (IDs + nome): reler a
  // menção da mensagem original perdia a pessoa (menção como LID,
  // time salvo pelo telefone) e a partida caía contra o bot.
  await cmdJogar(sock, c.msgOriginal, [], { confirmado: true,
    rivalId: c.paraId, rivalIds: c.paraIds, rivalNome: c.paraNome });
  return true;
}
// Confirmacao de jogo de liga/campeonato: os dois donos confirmam
// (sim/nao) antes da partida da rodada comecar.
async function confirmarJogoPendente(sock, msg, aceitou) {
  const jid = msg.key.remoteJid;
  const db = lerDb();
  const eu = chaveDono(idDoRemetente(msg, sock));
  const fontes = [];
  const liga = (db.ligas || {})[jid];
  if (liga && liga.iniciado && !liga.encerrada) fontes.push({ tipo: 'liga', comp: liga });
  const camp = campDoGrupo(db, jid);
  if (camp && camp.iniciado && !camp.encerrado) fontes.push({ tipo: 'camp', comp: camp });
  for (const { tipo, comp } of fontes) {
    const jogo = (comp.jogos || []).find(j => !j.jogado && j.aguardandoConfirmacao &&
      (mesmoNumeroDigitos(j.a, eu) || mesmoNumeroDigitos(j.b, eu)));
    if (!jogo) continue;
    const lado = mesmoNumeroDigitos(jogo.a, eu) ? 'a' : 'b';
    if (!aceitou) {
      jogo.aguardandoConfirmacao = false; jogo.confirmados = {};
      salvarDb(db);
      await responder(sock, jid, msg, '❌ Jogo *' + nomeTimeCamp(db, comp, jogo.a) + ' x ' +
        nomeTimeCamp(db, comp, jogo.b) + '* adiado — um dos dois não confirmou. ADM chama de novo com ' +
        (tipo === 'liga' ? '*$ligagrupo rodada*' : '*$rodadacamp*') + ' quando os dois estiverem prontos. ⚽');
      return true;
    }
    jogo.confirmados = jogo.confirmados || {};
    if (jogo.confirmados[lado]) {
      await responder(sock, jid, msg, '✅ Você já confirmou! Esperando o outro treinador confirmar pra bola rolar ⚽');
      return true;
    }
    jogo.confirmados[lado] = true;
    if (!(jogo.confirmados.a && jogo.confirmados.b)) {
      salvarDb(db);
      const outro = lado === 'a' ? jogo.b : jogo.a;
      await sock.sendMessage(jid, { text: '✅ *' + nomeTimeCamp(db, comp, eu) + ' confirmou!* Falta @' +
        outro + ' (' + nomeTimeCamp(db, comp, outro) + ') responder *sim* pra partida começar ⚽',
        mentions: [outro + '@s.whatsapp.net'] }, { quoted: msg });
      return true;
    }
    jogo.aguardandoConfirmacao = false;
    if (tipo === 'liga') await jogarUmJogoLiga(sock, jid, msg, db, comp, jogo);
    else await jogarUmJogoCamp(sock, jid, msg, db, comp, jogo);
    return true;
  }
  return false;
}
function timeBot() {
  const elenco = [];
  const usadosBot = new Set();
  for (let i = 0; i < 11; i++) { const j = sortear(i < 2 ? 'ouro' : 'prata', usadosBot); usadosBot.add(j.id); elenco.push(j.id); }
  return { nome: 'M4 United (bot)', treinador: 'Bot', jogadores: elenco, moedas: 0, vitorias: 0, empates: 0, derrotas: 0 };
}
// Todos os IDs de um participante do grupo (telefone, LID e
// variantes) — a menção pode vir num formato e o time estar
// salvo no outro; guardar só um foi o que fazia o $jogar @pessoa
// cair contra o bot em vez de contra a pessoa marcada.
function idsDoParticipante(part) {
  if (!part) return [];
  return [...new Set([part.id, part.phoneNumber, part.lid, part.participantAlt, part.jid]
    .map(normalizarJid).filter(Boolean))];
}
function acharTimePorIds(db, ids) {
  for (const id of expandirIds(ids || [])) {
    const t = acharTime(db, id);
    if (t) return t;
  }
  return null;
}
// Resolve a pessoa marcada pelos participantes do grupo: junta
// telefone + LID dela e o nome, pra achar o time de verdade.
async function resolverPessoaGrupo(sock, jid, ids) {
  const saida = { ids: [...new Set(expandirIds(ids || []))], nome: null };
  if (!jid || !jid.endsWith('@g.us') || !sock || !sock.groupMetadata) return saida;
  try {
    const meta = await sock.groupMetadata(jid);
    const part = (meta.participants || []).find(x =>
      mesmoUsuario(idsDoParticipante(x), saida.ids));
    if (part) {
      saida.ids = [...new Set([...saida.ids, ...idsDoParticipante(part)])];
      saida.nome = part.name || part.notify || null;
    }
  } catch (e) {}
  saida.ids = [...new Set(expandirIds(saida.ids))];
  return saida;
}
// Quem foi marcado no $jogar: menção em qualquer formato de
// mensagem (não só extendedTextMessage) ou a pessoa da mensagem
// respondida. Ignora o próprio remetente e o bot.
function mencaoDoJogar(msg, sock) {
  const ctx = require('./mencao').contextInfoDe(msg);
  const euIds = idsDaMensagem(msg, sock);
  const botId = normalizarJid(sock && sock.user && sock.user.id);
  const candidatos = [...(Array.isArray(ctx.mentionedJid) ? ctx.mentionedJid : []),
    ctx.participant].map(normalizarJid).filter(Boolean);
  for (const c of candidatos) {
    if (botId && mesmoUsuario([c], [botId])) continue;
    if (mesmoUsuario([c], euIds)) continue;
    return c;
  }
  return null;
}
async function cmdJogar(sock, msg, args, opcoes = {}) {
  const jid = msg.key.remoteJid;
  const arg0 = semAcento((args && args[0]) || '').toLowerCase();
  if (arg0 === 'aceitar' || arg0 === 'sim') return responderConviteJogo(sock, msg, true);
  if (arg0 === 'recusar' || arg0 === 'nao') return responderConviteJogo(sock, msg, false);
  if (partidas.has(jid)) return responder(sock, jid, msg, '⚠️ Já tem uma partida rolando neste chat!');
  const db = lerDb();
  let meu = acharTimePorIds(db, idsDaMensagem(msg, sock));
  let demonstracao = false;
  if (!meu && opcoes.assistir) {
    // $assistir é só pra ver o jogo rolando: sem time, dois times
    // do bot entram em campo e a partida roda do mesmo jeito.
    meu = timeBot(); meu.nome = 'M4 United'; meu.treinador = msg.pushName || 'Torcedor';
    demonstracao = true;
  }
  if (!meu) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>* — você ganha packs grátis! 🎁\nOu só assiste uma partida: *$assistir* 📺');
  garantirElenco(meu);
  if (meu.elenco.length < 5) return responder(sock, jid, msg, '⚠️ Seu time precisa de pelo menos 5 jogadores. Abra packs: *$abrirpack prata*');
  const mencao = opcoes.rivalId || mencaoDoJogar(msg, sock);
  // Convite: marcando pessoa, ela confirma sim/nao antes de comecar.
  if (mencao && !opcoes.confirmado && !opcoes.assistir && jid.endsWith('@g.us')) {
    const pessoa = await resolverPessoaGrupo(sock, jid, [mencao]);
    const paraId = pessoa.ids.find(x => x.endsWith('@s.whatsapp.net')) || normalizarJid(mencao);
    if (paraId && !mesmoUsuario(idsDaMensagem(msg, sock), pessoa.ids)) {
      if (convitesJogo.has(jid))
        return responder(sock, jid, msg, '⚠️ Já tem um convite de partida esperando resposta neste grupo!');
      const paraNome = pessoa.nome || 'Jogador';
      const convite = { deId: idDoRemetente(msg, sock), paraId,
        paraIds: idsComDono(pessoa.ids), deNome: msg.pushName || meu.treinador || 'Jogador',
        paraNome, msgOriginal: msg, expiraEm: Date.now() + 5 * 60 * 1000, timer: null };
      convite.timer = setTimeout(async () => {
        if (convitesJogo.get(jid) !== convite) return;
        convitesJogo.delete(jid);
        try { await sock.sendMessage(jid, { text: '⏰ O convite de partida pra @' + digitosDe(paraId) +
          ' (' + paraNome + ') expirou sem resposta.', mentions: [paraId] }); } catch (e) {}
      }, 5 * 60 * 1000);
      if (convite.timer.unref) convite.timer.unref();
      convitesJogo.set(jid, convite);
      const estadoConv = { chave: null };
      return telaJogo(sock, jid, msg, estadoConv, { titulo: '⚽ CONVITE DE PARTIDA',
        corpo: '🏟️ *' + meu.nome + '* (' + convite.deNome + ') convidou @' + digitosDe(paraId) +
          ' (' + paraNome + ') pra uma partida!\n\n@' + digitosDe(paraId) + ', topa jogar? Responde *sim* ou *não* (sem prefixo) ou toca num botão 👇\n⏳ Expira em 5 minutos.',
        botoes: [{ texto: '✅ Aceitar', id: 'fut_jogo_aceitar' }, { texto: '❌ Recusar', id: 'fut_jogo_recusar' }],
        mentions: [paraId] });
    }
  }
  let rival = null, rivalDono = null;
  if (mencao) {
    // Pessoa marcada/que aceitou o convite: resolve telefone+LID
    // pelos participantes e acha o time dela em qualquer formato.
    // NUNCA cai pro time do bot tendo pessoa marcada.
    const pessoa = await resolverPessoaGrupo(sock, jid,
      opcoes.rivalIds && opcoes.rivalIds.length ? opcoes.rivalIds : [mencao]);
    rivalDono = pessoa.ids.find(x => x.endsWith('@s.whatsapp.net')) || normalizarJid(mencao);
    rival = acharTimePorIds(db, pessoa.ids);
    if (rival && rival === meu)
      return responder(sock, jid, msg, '😅 Você marcou você mesmo! Marca outra pessoa: *$jogar @pessoa* — ou *$jogar* sozinho pra enfrentar o bot.');
    if (!rival) {
      // Adversário sem time não trava a partida: cria um time
      // básico preenchido pra ele na hora (mesmo começo do
      // $criartime, com packs e GOLD) e o jogo rola contra ELE.
      const nomeRival = pessoa.nome || opcoes.rivalNome || 'Jogador';
      const elenco = elencoInicial();
      rival = { nome: (nomeRival + ' FC').slice(0, 30), treinador: nomeRival, dono: chaveDono(rivalDono),
        jogadores: elenco.map(e => e.id), elenco, packs: { prata: 3, ouro: 2, lenda: 1 },
        moedas: 2500, vitorias: 0, empates: 0, derrotas: 0, trofeus: 0, lesionados: {} };
      db.times[chaveDono(rivalDono)] = rival;
      salvarDb(db);
      await sock.sendMessage(jid, {
        text: '⚽ @' + digitosDe(rivalDono) + ' (' + nomeRival + ') ainda não tinha time, então criei o *' +
          rival.nome + '* pra ele: time básico preenchido, 3 packs prata + 2 ouro + 1 lenda e 2.500 de GOLD 🎁\n' +
          'Depois ele melhora com *$abrirpack* e *$escalar*. Bora pro jogo!',
        mentions: [rivalDono],
      }, { quoted: msg });
    }
  }
  if (!rival) { rival = timeBot(); if (demonstracao) rival.nome = 'Real Madruga'; }
  garantirElenco(rival);
  const partida = { donoId: idDoRemetente(msg, sock), donoIds: idsDaMensagem(msg, sock),
    rivalId: rivalDono, rivalIds: opcoes.rivalIds || (rivalDono ? [rivalDono] : []),
    nomeA: meu.nome, nomeB: rival.nome, pendentes: [], encerrada: null, acordar: null };
  partida.promessaFim = new Promise(r => { partida.acordar = r; });
  partidas.set(jid, partida);
  const estado = { chave: null };
  // Jogo rolando SÓ na telinha HTML: simula a partida inteira
  // (lances variados: gol, falta, escanteio, impedimento, defesa,
  // cartão, trave, lesão) e embute a linha do tempo na tela
  // animada — cada lance aparece no banner da tela e o próximo
  // substitui. Nada de mensagem de lance no grupo (enchia e
  // bugava): no grupo só o começo e o fim de jogo. Se o WhatsApp
  // recusar a tela, aí sim os lances saem no grupo (reserva).
  const sim = simularPartida(meu, rival, { lances: true });
  let golsMeu = 0, golsRival = 0;
  const eventos = [];
  const placarTxt = () => meu.nome + ' ' + golsMeu + ' x ' + golsRival + ' ' + rival.nome;
  const dormir = ms => Promise.race([
    new Promise(r => setTimeout(r, ms)), partida.promessaFim]);
  try {
    await telaJogo(sock, jid, msg, estado, { titulo: '⚽ PARTIDA AO VIVO',
      corpo: '🏟️ *' + meu.nome + '* (força ' + sim.forcaA + ') x *' + rival.nome + '* (força ' + sim.forcaB + ')' +
        '\n🎲 *Chance de vencer:* ' + meu.nome + ' ' + sim.chance.a + '% • empate ' + sim.chance.empate +
        '% • ' + rival.nome + ' ' + sim.chance.b + '% — zebra sempre pode acontecer! 🦓' +
        '\n⏱️ Começou o jogo! *1 minuto cada tempo* — os lances rolam só na telinha animada 👇 (cada lance novo substitui o anterior). Aqui no grupo só aviso o fim de jogo.',
      botoes: [], mentions: [] });
    // Linha do tempo ancorada no horário real de início: a tela
    // conta o relógio a partir daqui e mostra cada lance no seu
    // minuto. O bot só espera o relógio pra fechar o jogo (e
    // aplicar substituição/lesão) — sem mandar lance no grupo.
    const inicio = Date.now();
    let telaHtml = true;
    try { await enviarHtml(sock, jid, htmlPartida(meu, rival, sim, inicio)); }
    catch (e) { telaHtml = false; console.log('Futebol: tela HTML da partida recusada, só grupo:', e.message); }
    if (!telaHtml)
      await responder(sock, jid, msg, '📺 A tela animada não abriu neste WhatsApp, mas o jogo rola aqui no grupo mesmo, lance a lance! ⚽');
    let minutoAtual = 0;
    const aplicarPendentes = async () => {
      // Substituições pedidas entram na próxima parada do jogo:
      // quem sai vai pra reserva, quem entra vai pro principal e
      // os lances futuros já são com o time novo.
      while (partida.pendentes.length) {
        const sub = partida.pendentes.shift();
        const sai = acharNoElenco(meu, sub.sai), entra = acharNoElenco(meu, sub.entra);
        if (sai && entra && sai.e.papel === 'principal' && entra.e.papel !== 'principal' &&
            !estaLesionado(meu, entra.j.id)) {
          sai.e.papel = 'reserva'; entra.e.papel = 'principal';
          meu.jogadores = meu.elenco.map(e => e.id);
          for (const ev of sim.eventos)
            if (ev.minuto > minutoAtual && ev.autorId === sai.j.id) { ev.autor = entra.j.nome; ev.autorId = entra.j.id;
              ev.texto = ev.texto.replace(sai.j.nome, entra.j.nome); }
          const textoSub = minutoAtual + "' 🔄 *SUBSTITUIÇÃO no " + meu.nome + ':* sai ' + sai.j.nome + ', entra ' + entra.j.nome + '!';
          eventos.push(textoSub);
          salvarDb(db);
          if (!telaHtml) await sock.sendMessage(jid, { text: textoSub }, { quoted: msg });
        }
      }
    };
    for (const ev of sim.eventos) {
      await dormir(Math.max(0, inicio + ev.minuto * MS_POR_MINUTO - Date.now()));
      if (partida.encerrada) break;
      minutoAtual = ev.minuto;
      await aplicarPendentes();
      eventos.push(ev.texto);
      if (ev.tipo === 'gol') {
        if (ev.lado === 'A') golsMeu++; else golsRival++;
      }
      // Com a telinha no ar, o lance aparece SÓ nela (banner que
      // substitui o anterior). Mensagem de lance no grupo só na
      // reserva, quando o WhatsApp recusou a tela HTML.
      if (!telaHtml) {
        if (ev.tipo === 'gol') {
          await sock.sendMessage(jid, { image: fotoGol(ev.autor, ev.minuto, placarTxt()),
            caption: ev.texto + '\n🏟️ *' + placarTxt() + '*' }, { quoted: msg });
        } else {
          await sock.sendMessage(jid, { text: ev.texto }, { quoted: msg });
        }
      }
    }
    if (!partida.encerrada)
      await dormir(Math.max(0, inicio + (sim.duracao || 90) * MS_POR_MINUTO - Date.now()));
    if (!partida.encerrada) {
      minutoAtual = sim.duracao || 90;
      await aplicarPendentes();
      aplicarLesoes(meu, (sim.lesoes || []).filter(l => l.lado === 'A'));
      if (rivalDono) aplicarLesoes(rival, (sim.lesoes || []).filter(l => l.lado === 'B'));
      golsMeu = sim.golsA; golsRival = sim.golsB;
    }
    // $sairpartida: quem abandonou perde por W.O., o outro vence
    // com o placar que estava (sem inventar gol depois da saída).
    const abandono = partida.encerrada;
    const venci = abandono ? abandono.lado === 'B' : golsMeu > golsRival;
    const empate = !abandono && golsMeu === golsRival;
    const premio = demonstracao ? 0 : venci ? 600 : empate ? 250 : 100;
    meu.moedas += premio;
    if (venci) meu.vitorias++; else if (empate) meu.empates++; else meu.derrotas++;
    if (rivalDono && rival !== meu) {
      if (!venci && !empate) { rival.moedas += 600; rival.vitorias++; }
      else if (empate) { rival.moedas += 250; rival.empates++; }
      else rival.derrotas++;
    }
    salvarDb(db);
    const resumo = eventos.filter(t => /GOOOL|SUBSTITUIÇÃO|🟥|🏥/.test(t));
    await telaJogo(sock, jid, msg, estado, { titulo: abandono ? '🚪 PARTIDA ENCERRADA' : '🏁 FIM DE JOGO',
      corpo: '🏟️ *' + placarTxt() + '*\n' + (resumo.join('\n') || 'Sem gols.') +
        (abandono ? '\n\n🚪 *' + abandono.nome + ' saiu da partida!* ' +
          (abandono.lado === 'A' ? rival.nome : meu.nome) + ' vence por W.O. 🏆' : '') +
        '\n\n' + (venci ? '🎉 *Vitória do ' + meu.nome + '!*' : empate ? '🤝 *Empate!*' : '😔 *Derrota do ' + meu.nome + '.*') +
        (demonstracao ? '\n📺 Partida de exibição — cria seu time com *$criartime <nome>* pra valer GOLD!' : '\n🪙 +' + premio + ' de GOLD pra você.'),
      botoes: [], mentions: [] });
  } finally { partidas.delete(jid); }
}


// $sairpartida: encerra/abandona a partida em andamento na hora
// (quem sai perde por W.O.). Também cancela convite esperando.
async function cmdSairPartida(sock, msg) {
  const jid = msg.key.remoteJid;
  const euIds = idsDaMensagem(msg, sock);
  const partida = partidas.get(jid);
  if (!partida) {
    const c = convitesJogo.get(jid);
    if (c && (mesmoUsuario(euIds, c.paraIds) || mesmoUsuario(euIds, idsComDono([c.deId])))) {
      convitesJogo.delete(jid);
      if (c.timer) clearTimeout(c.timer);
      return responder(sock, jid, msg, '🚪 Convite de partida cancelado. Chama de novo com *$jogar @pessoa* quando quiser ⚽');
    }
    return responder(sock, jid, msg, '⚽ Não tem partida rolando neste chat. Começa uma com *$jogar* ou *$jogar @pessoa*!');
  }
  const ladoA = mesmoUsuario(euIds, partida.donoIds || [partida.donoId]);
  const ladoB = partida.rivalIds && partida.rivalIds.length &&
    mesmoUsuario(euIds, idsComDono(partida.rivalIds));
  if (!ladoA && !ladoB)
    return responder(sock, jid, msg, '⚠️ Só quem tá jogando pode sair da partida (' +
      partida.nomeA + ' x ' + partida.nomeB + ').');
  if (partida.encerrada)
    return responder(sock, jid, msg, '🚪 A partida já tá sendo encerrada…');
  partida.encerrada = { lado: ladoA ? 'A' : 'B',
    nome: msg.pushName || (ladoA ? partida.nomeA : partida.nomeB) };
  if (partida.acordar) partida.acordar();
  return responder(sock, jid, msg, '🚪 *' + partida.encerrada.nome +
    ' saiu da partida!* Encerrando o jogo… ⚽');
}

// ── Negociar / trocar carta com outro jogador ────────────────────
// $negociar <jogador> @pessoa <valor>: oferece GOLD pelo jogador
// dela; aparece pra ela "Fulano está tentando comprar seu Neymar
// por 2.500 de GOLD, você aceita? sim/não". Aceitou: ela ganha o
// GOLD e o comprador ganha o jogador (não relacionado).
// $trocarcarta <meu jogador> @pessoa <jogador dela>: mesma lógica
// de aceite sim/não, trocando os jogadores entre os times.
// Uma proposta pendente por grupo, expira em 5 minutos.
const propostas = new Map(); // jid -> proposta
function fmtGold(v) { return Number(v).toLocaleString('pt-BR'); }
function parseValor(txt) {
  const t = String(txt || '').trim().toLowerCase().replace(/\s/g, '');
  const m = t.match(/^([\d.,]+)(k|mil|m|kk)?$/);
  if (!m) return null;
  let n = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  if (!isFinite(n) || n <= 0) return null;
  if (m[2] === 'k' || m[2] === 'mil') n *= 1000;
  if (m[2] === 'm' || m[2] === 'kk') n *= 1000000;
  return Math.round(n);
}
function nomePessoaGrupo(sock, jid, alvo, reserva) {
  const ids = Array.isArray(alvo) ? alvo : [alvo];
  return sock.groupMetadata(jid).then(meta => {
    const p = (meta.participants || []).find(x =>
      mesmoUsuario(idsDoParticipante(x), ids));
    return (p && (p.name || p.notify)) || reserva;
  }).catch(() => reserva);
}
// Rótulo da pessoa pra mensagem: menção de verdade quando tem o
// telefone (@numero vira o nome no WhatsApp, com mentions), senão
// só o nome. NUNCA o número cru gigante do LID — era o que saía
// no $trocarcarta quando a menção vinha em formato LID.
function rotuloPessoa(id, nome) {
  const n = normalizarJid(id);
  if (n && n.endsWith('@s.whatsapp.net')) return '@' + digitosDe(n) + ' (' + nome + ')';
  return '*' + nome + '*';
}
function idTelefone(ids) {
  return (ids || []).find(x => x && x.endsWith('@s.whatsapp.net')) || (ids || [])[0] || null;
}
function limparTimerProposta(p) { if (p && p.timer) { clearTimeout(p.timer); p.timer = null; } }
async function criarProposta(sock, msg, proposta, textoPainel) {
  const jid = msg.key.remoteJid;
  const atual = propostas.get(jid);
  if (atual && atual.expiraEm > Date.now())
    return responder(sock, jid, msg, '⚠️ Já tem uma proposta esperando resposta neste grupo! Espera a pessoa responder *sim* ou *não* (expira em 5 minutos).');
  proposta.expiraEm = Date.now() + 5 * 60 * 1000;
  propostas.set(jid, proposta);
  proposta.timer = setTimeout(async () => {
    if (propostas.get(jid) !== proposta) return;
    propostas.delete(jid);
    try {
      await sock.sendMessage(jid, {
        text: '⏰ A proposta de ' + rotuloPessoa(proposta.deId, proposta.deNome) + ' pra ' +
          rotuloPessoa(proposta.paraId, proposta.paraNome) + ' expirou sem resposta. ⚽',
        mentions: [proposta.deId, proposta.paraId],
      });
    } catch (e) { /* grupo sumiu: só limpa */ }
  }, 5 * 60 * 1000);
  if (proposta.timer.unref) proposta.timer.unref();
  await sock.sendMessage(jid, { text: textoPainel, mentions: [proposta.deId, proposta.paraId] }, { quoted: msg });
}
// Aceite/recusa: só quem recebeu a proposta responde.
async function responderProposta(sock, msg, aceitou) {
  const jid = msg.key.remoteJid;
  const p = propostas.get(jid);
  if (!p) return false;
  if (!mesmoUsuario(idsDaMensagem(msg, sock), p.paraIds || [p.paraId])) return false;
  limparTimerProposta(p);
  propostas.delete(jid);
  const mentions = [p.deId, p.paraId];
  if (Date.now() > p.expiraEm) {
    await sock.sendMessage(jid, { text: '⏰ Essa proposta já tinha expirado. Faz outra com *$negociar* ou *$trocarcarta*! ⚽', mentions }, { quoted: msg });
    return true;
  }
  if (!aceitou) {
    await sock.sendMessage(jid, {
      text: '❌ ' + rotuloPessoa(p.paraId, p.paraNome) + ' recusou a proposta de ' +
        rotuloPessoa(p.deId, p.deNome) + '. O jogador fica no time dele! ⚽',
      mentions,
    }, { quoted: msg });
    return true;
  }
  // Aceitou: confere tudo de novo antes de fechar (elenco/saldo
  // podem ter mudado enquanto a proposta esperava).
  const db = lerDb();
  const meuTime = acharTimePorIds(db, p.deIds || [p.deId]);
  const timeDele = acharTimePorIds(db, p.paraIds || [p.paraId]);
  const cancelar = async motivo => {
    await sock.sendMessage(jid, { text: '😅 ' + motivo + ' A proposta foi cancelada.', mentions }, { quoted: msg });
    return true;
  };
  if (!meuTime || !timeDele) return cancelar('Um dos times sumiu enquanto a proposta esperava.');
  garantirElenco(meuTime); garantirElenco(timeDele);
  const alvo = acharNoElenco(timeDele, p.jogadorNome);
  if (!alvo || alvo.j.id !== p.jogadorId)
    return cancelar('*' + p.jogadorNome + '* não está mais no time de ' + p.paraNome + '.');
  if (p.tipo === 'compra') {
    if (meuTime.elenco.some(e => e.id === alvo.j.id))
      return cancelar(p.deNome + ' já tem o *' + alvo.j.nome + '* no elenco (jogador repetido não entra).');
    if (meuTime.moedas < p.valor)
      return cancelar(p.deNome + ' não tem mais os ' + fmtGold(p.valor) + ' de GOLD (tem ' + fmtGold(meuTime.moedas) + ').');
    if (meuTime.elenco.length >= LIMITE_ELENCO)
      return cancelar('O elenco de ' + p.deNome + ' bateu a meta (' + LIMITE_ELENCO + '/' + LIMITE_ELENCO + ').');
    timeDele.elenco.splice(alvo.i, 1);
    timeDele.jogadores = timeDele.elenco.map(e => e.id);
    meuTime.moedas -= p.valor;
    timeDele.moedas += p.valor;
    adicionarJogador(meuTime, alvo.j.id); // entra não relacionado
    salvarDb(db);
    await sock.sendMessage(jid, {
      text: '🤝✅ *NEGÓCIO FECHADO!*\n━━━━━━━━━━━━━━━\n' +
        linhaJogador(alvo.j) + ' agora é do *' + meuTime.nome + '* (' + rotuloPessoa(p.deId, p.deNome) + ')!\n' +
        '🪙 ' + rotuloPessoa(p.paraId, p.paraNome) + ' ganhou *' + fmtGold(p.valor) + ' de GOLD* (saldo: ' + fmtGold(timeDele.moedas) + ').\n' +
        '📋 O jogador entrou como não relacionado — escala com *$escalar* ou *$titular ' + alvo.j.nome + '* ⚽',
      mentions,
    }, { quoted: msg });
    return true;
  }
  // troca de cartas
  const meu = acharNoElenco(meuTime, p.meuJogadorNome);
  if (!meu || meu.j.id !== p.meuJogadorId)
    return cancelar('*' + p.meuJogadorNome + '* não está mais no time de ' + p.deNome + '.');
  if (meuTime.elenco.some(e => e.id === alvo.j.id) || timeDele.elenco.some(e => e.id === meu.j.id))
    return cancelar('Um dos dois já tem o jogador do outro (jogador repetido não entra).');
  meuTime.elenco.splice(meu.i, 1);
  timeDele.elenco.splice(alvo.i, 1);
  meuTime.jogadores = meuTime.elenco.map(e => e.id);
  timeDele.jogadores = timeDele.elenco.map(e => e.id);
  adicionarJogador(meuTime, alvo.j.id);
  adicionarJogador(timeDele, meu.j.id);
  salvarDb(db);
  await sock.sendMessage(jid, {
    text: '🔄✅ *TROCA FECHADA!*\n━━━━━━━━━━━━━━━\n' +
      linhaJogador(alvo.j) + ' → *' + meuTime.nome + '* (' + rotuloPessoa(p.deId, p.deNome) + ')\n' +
      linhaJogador(meu.j) + ' → *' + timeDele.nome + '* (' + rotuloPessoa(p.paraId, p.paraNome) + ')\n' +
      '📋 Os dois entraram como não relacionados — escalem com *$escalar* ⚽',
    mentions,
  }, { quoted: msg });
  return true;
}
function mencaoDaMsg(msg) {
  const ctx = require('./mencao').contextInfoDe(msg);
  const lista = Array.isArray(ctx.mentionedJid) ? ctx.mentionedJid : [];
  return lista.map(normalizarJid).filter(Boolean)[0] || null;
}
async function baseNegociacao(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) {
    await responder(sock, jid, msg, '⚽ Negociar carta é só no *grupo*, marcando a pessoa. Chama a galera lá! 👥');
    return null;
  }
  const euIds = idsDaMensagem(msg, sock);
  const eu = idTelefone(euIds);
  const mencao = mencaoDaMsg(msg);
  if (!mencao) return { eu, euIds, outro: null };
  // A menção pode vir como LID e o time estar salvo pelo telefone
  // (ou o contrário): resolve telefone+LID pelos participantes do
  // grupo e procura o time por qualquer um dos IDs. Comparar só o
  // ID da menção fazia o bot dizer "ainda não tem time" pra quem
  // tinha time, mostrando o número cru do LID.
  const pessoa = await resolverPessoaGrupo(sock, jid, [mencao]);
  const outroIds = idsComDono(pessoa.ids);
  const outro = idTelefone(outroIds);
  if (mesmoUsuario(euIds, outroIds)) {
    await responder(sock, jid, msg, '😅 Negociar com você mesmo não vale! Marca outra pessoa.');
    return null;
  }
  const db = lerDb();
  const meuTime = acharTimePorIds(db, euIds);
  if (!meuTime) {
    await responder(sock, jid, msg, '⚠️ Você ainda não tem time. Crie com *$criartime <nome>* e ganhe packs grátis! 🎁');
    return null;
  }
  const timeDele = acharTimePorIds(db, outroIds);
  const nomeDele = pessoa.nome || (timeDele && timeDele.treinador) || 'Jogador';
  if (!timeDele) {
    await sock.sendMessage(jid, { text: '⚠️ ' + rotuloPessoa(outro, nomeDele) +
      ' ainda não tem time, então não tem carta pra negociar. Ele cria com *$criartime <nome>* ⚽',
      mentions: [outro] }, { quoted: msg });
    return null;
  }
  garantirElenco(meuTime); garantirElenco(timeDele);
  return { eu, euIds, outro, outroIds, db, meuTime, timeDele, nomeDele, meuNome: msg.pushName || meuTime.treinador || 'Jogador' };
}
async function cmdNegociar(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const arg0 = semAcento(args[0] || '').toLowerCase();
  if (['aceitar', 'sim'].includes(arg0)) return responderProposta(sock, msg, true);
  if (['recusar', 'nao'].includes(arg0)) return responderProposta(sock, msg, false);
  const uso = '🤝 *NEGOCIAR CARTA*\nUse: *$negociar <jogador> @pessoa <valor em GOLD>*\n' +
    'Ex: $negociar Neymar @Eric 2500\n' +
    'A pessoa recebe a proposta e responde *sim* ou *não*. Aceitou, ela ganha o GOLD e você ganha o jogador!';
  const tokens = [...args];
  const valor = parseValor(tokens[tokens.length - 1]);
  if (valor == null) return responder(sock, jid, msg, uso);
  tokens.pop();
  const nomeJogador = tokens.filter(t => !/^@\d+$/.test(t)).join(' ').trim();
  if (!nomeJogador) return responder(sock, jid, msg, uso);
  const base = await baseNegociacao(sock, msg);
  if (!base) return;
  if (!base.outro) return responder(sock, jid, msg, uso);
  const alvo = acharNoElenco(base.timeDele, nomeJogador);
  if (!alvo)
    return responder(sock, jid, msg, '🔎 *' + nomeJogador + '* não está no time de ' + base.nomeDele + ' (*' + base.timeDele.nome + '*). Confere o nome certinho!');
  if (base.meuTime.elenco.some(e => e.id === alvo.j.id))
    return responder(sock, jid, msg, '⚠️ Você *já tem* o *' + alvo.j.nome + '* no seu elenco! Jogador repetido não entra.');
  if (base.meuTime.moedas < valor)
    return responder(sock, jid, msg, '⚠️ GOLD insuficiente! Você ofereceu ' + fmtGold(valor) + ' e tem ' + fmtGold(base.meuTime.moedas) + '. Jogue com *$jogar* pra ganhar GOLD.');
  if (base.meuTime.elenco.length >= LIMITE_ELENCO)
    return responder(sock, jid, msg, '⚠️ *Seu elenco bateu a meta* (' + LIMITE_ELENCO + '/' + LIMITE_ELENCO + ')!\nVende algum jogador com *$venderjogador <nome>* antes de negociar. Veja: *$menutime*');
  const proposta = { tipo: 'compra', deId: base.eu, paraId: base.outro, deIds: base.euIds, paraIds: base.outroIds,
    deNome: base.meuNome, paraNome: base.nomeDele,
    jogadorId: alvo.j.id, jogadorNome: alvo.j.nome, valor };
  await criarProposta(sock, msg, proposta,
    '🤝 *PROPOSTA DE COMPRA* ⚽\n━━━━━━━━━━━━━━━\n' +
    rotuloPessoa(base.outro, base.nomeDele) + ', ' + rotuloPessoa(base.eu, base.meuNome) +
    ' está tentando comprar seu *' + alvo.j.nome + '* por *' + fmtGold(valor) + ' de GOLD*!\n' +
    linhaJogador(alvo.j) + '\n\nVocê aceita?\n✅ Aceitar: responde *sim*\n❌ Recusar: responde *não*\n⏳ Expira em 5 minutos.');
}
async function cmdTrocarCarta(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const arg0 = semAcento(args[0] || '').toLowerCase();
  if (['aceitar', 'sim'].includes(arg0)) return responderProposta(sock, msg, true);
  if (['recusar', 'nao'].includes(arg0)) return responderProposta(sock, msg, false);
  const uso = '🔄 *TROCAR CARTA*\nUse: *$trocarcarta <seu jogador> @pessoa <jogador dela>*\n' +
    'Ex: $trocarcarta Endrick @Eric Neymar\n' +
    'A pessoa recebe a proposta e responde *sim* ou *não*. Aceitou, os jogadores trocam de time!';
  const idxMencao = args.findIndex(t => /^@\d+$/.test(t));
  if (idxMencao < 0) return responder(sock, jid, msg, uso);
  const meuNomeJogador = args.slice(0, idxMencao).join(' ').trim();
  const nomeJogadorDele = args.slice(idxMencao + 1).filter(t => !/^@\d+$/.test(t)).join(' ').trim();
  if (!meuNomeJogador || !nomeJogadorDele) return responder(sock, jid, msg, uso);
  const base = await baseNegociacao(sock, msg);
  if (!base) return;
  if (!base.outro) return responder(sock, jid, msg, uso);
  const meu = acharNoElenco(base.meuTime, meuNomeJogador);
  if (!meu)
    return responder(sock, jid, msg, '🔎 *' + meuNomeJogador + '* não está no seu elenco. Veja: *$elenco*');
  const alvo = acharNoElenco(base.timeDele, nomeJogadorDele);
  if (!alvo)
    return responder(sock, jid, msg, '🔎 *' + nomeJogadorDele + '* não está no time de ' + base.nomeDele + ' (*' + base.timeDele.nome + '*). Confere o nome certinho!');
  if (meu.j.id === alvo.j.id)
    return responder(sock, jid, msg, '😅 É o mesmo jogador! Trocar *' + meu.j.nome + '* por ele mesmo não muda nada.');
  if (base.meuTime.elenco.some(e => e.id === alvo.j.id) || base.timeDele.elenco.some(e => e.id === meu.j.id))
    return responder(sock, jid, msg, '⚠️ Um dos dois *já tem* o jogador do outro no elenco! Jogador repetido não entra.');
  const proposta = { tipo: 'troca', deId: base.eu, paraId: base.outro, deIds: base.euIds, paraIds: base.outroIds,
    deNome: base.meuNome, paraNome: base.nomeDele,
    jogadorId: alvo.j.id, jogadorNome: alvo.j.nome,
    meuJogadorId: meu.j.id, meuJogadorNome: meu.j.nome };
  await criarProposta(sock, msg, proposta,
    '🔄 *PROPOSTA DE TROCA* ⚽\n━━━━━━━━━━━━━━━\n' +
    rotuloPessoa(base.outro, base.nomeDele) + ', ' + rotuloPessoa(base.eu, base.meuNome) +
    ' quer trocar o *' + meu.j.nome + '* dele pelo seu *' + alvo.j.nome + '*!\n\n' +
    'Você recebe: ' + linhaJogador(meu.j) + '\n' +
    'Você entrega: ' + linhaJogador(alvo.j) + '\n\nVocê aceita?\n✅ Aceitar: responde *sim*\n❌ Recusar: responde *não*\n⏳ Expira em 5 minutos.');
}

module.exports = { JOGADORES, tela, fotoTime, fotoGol, fotoCarta, gifPenalti, cmdCriarTime, cmdRecriarTime, cmdMeuTime, cmdAbrirPack,
  cmdPackJogador, cmdPackTime, cmdDonoFut, cmdCorCamisa, cmdLojaJogador, cmdContratarJogador, cmdPenaltiPvp, escolhaPenalti, escolhaPenaltiCodigo, temPenaltiAtivo, htmlPenalti, htmlAnimacaoPenalti, cmdJogar, cmdSairPartida,
  cmdMenuFutebol, cmdElenco, cmdMoverPapel, cmdVenderJogador, cmdRankFutebol,
  cmdEscalar, cmdIaTime, cmdDescartar, cmdVerJogador, cmdLigaGrupo, cmdSubstituir, cmdNegociar, cmdTrocarCarta, responderProposta, processarRespostaFutebol, responderDesafioPenalti, escolhaCobrador,
  cmdCriarCampeonato, cmdEntrarCamp, cmdIniciarCamp, cmdCampeonato, cmdRodadaCamp, cmdCancelarCamp, cmdPerfilTime,
  _penaltis: penaltis, _propostas: propostas,
  _teste: { elencoInicial, elencoRecriado, sortearPack, simularPartida, htmlPartida, gerarJogosCamp, garantirElenco, adicionarJogador, posDetalhada, atributos,
    jogadoresPapel, forcaTime, chanceVencer, lerDb, salvarDb, acharTime, LIMITE_ELENCO, LIMITE_PRINCIPAL, LIMITE_RESERVA } };

// ── Animações GIF do pênalti (geradas no código, leves, loop) ────
// Várias variantes por canto: cor do uniforme, velocidade e curva
// da bola mudam, pra não repetir sempre a mesma animação.
const { execFile } = require('child_process');
const os = require('os');
const animCache = new Map();
function quadroPenalti({ cantoChute, cantoGoleiro, gol, progresso, variante }) {
  const t = tela(480, 360);
  // arquibancada + gramado listrado
  t.ret(0, 0, 480, 52, [16, 24, 48]);
  for (let i = 0; i < 90; i++) {
    const x = (i * 53 + variante * 17) % 480, y = 6 + ((i * 29) % 40);
    t.circ(x, y, 3, [[255,213,74],[79,195,247],[236,64,122],[174,213,129],[255,255,255]][i % 5]);
  }
  for (let i = 0; i < 6; i++) t.ret(0, 52 + i * 52, 480, 52, i % 2 ? VERDE : VERDE2);
  t.ret(0, 212, 480, 4, [255,255,255]);
  t.ret(150, 300, 180, 4, [255,255,255]);
  const destinoX = { esquerda: 140, meio: 240, direita: 340 }[cantoChute];
  const destinoY = 112 + (variante % 3) * 30;
  // rede balança quando a bola entra
  const balanco = gol && progresso > 0.82 ? Math.round(Math.sin((progresso - 0.82) * 34) * 5) : 0;
  t.ret(90, 60, 300, 150, [230, 240, 235]);
  for (let x = 90; x <= 390; x += 24) t.ret(x + balanco, 60, 2, 150, [165, 188, 178]);
  for (let y = 60; y <= 210; y += 24) t.ret(90, y, 300, 2, [165, 188, 178]);
  t.ret(84, 54, 312, 9, BRANCO); t.ret(84, 54, 9, 162, BRANCO); t.ret(387, 54, 9, 162, BRANCO);
  // sombra do goleiro no gramado
  const pBruto = Math.min(1, progresso);
  const p = 1 - Math.pow(1 - pBruto, 2.2); // impulso: sai rápido, chega voando
  const inclin = cantoGoleiro === 'esquerda' ? -1 : cantoGoleiro === 'direita' ? 1 : 0;
  const goleiroX1 = { esquerda: 148, meio: 240, direita: 332 }[cantoGoleiro];
  const gx = Math.round(240 + (goleiroX1 - 240) * p);
  const salto = cantoGoleiro === 'meio' ? 14 : 52;
  const gy = Math.round(188 - Math.sin(Math.min(1, p * 1.08) * Math.PI) * salto + (pBruto > 0.9 ? (pBruto - 0.9) * 90 : 0));
  t.circ(gx, 216, 34 - Math.round(p * 8), [10, 70, 34]);
  const corGoleiro = [[255, 80, 80], [80, 160, 255], [255, 200, 40], [180, 80, 255]][variante % 4];
  const corLuva = [255, 235, 59];
  // corpo esticado na diagonal do voo (segmentos inclinados)
  for (let i = 0; i < 5; i++) {
    const bx = gx + inclin * Math.round(p * i * 9) - 14;
    const by = gy - 24 + i * 11 - Math.round(p * i * 3);
    t.ret(bx, by, 30, 13, corGoleiro);
  }
  // cabeça + boné
  const cabX = gx + inclin * Math.round(p * 30), cabY = gy - 42 - Math.round(p * 8);
  t.circ(cabX, cabY, 14, [245, 205, 160]);
  t.ret(cabX - 14, cabY - 14, 28, 8, PRETO);
  // braços esticados pro canto, luvas grandes na ponta
  const maoX = gx + inclin * Math.round(28 + p * 58);
  const maoY = gy - 34 - Math.round(p * 22);
  for (let i = 0; i < 4; i++)
    t.ret(gx + inclin * Math.round(i * (10 + p * 13)) - 6, gy - 30 - Math.round(i * p * 6), 16, 10, corGoleiro);
  t.circ(maoX, maoY, 13, corLuva); t.circ(maoX, maoY, 7, [255, 160, 0]);
  const mao2X = gx - inclin * Math.round(24 + p * 18), mao2Y = gy - 8;
  t.circ(mao2X, mao2Y, 11, corLuva);
  // pernas chutando no ar
  t.ret(gx - 16 - inclin * Math.round(p * 14), gy + 24, 12, 34, PRETO);
  t.ret(gx + 5 - inclin * Math.round(p * 22), gy + 18 - Math.round(p * 8), 12, 34, PRETO);
  t.ret(gx - 18 - inclin * Math.round(p * 14), gy + 56, 17, 7, BRANCO);
  t.ret(gx + 3 - inclin * Math.round(p * 22), gy + 50 - Math.round(p * 8), 17, 7, BRANCO);
  // batedor embaixo, perna do chute subindo
  const corBatedor = [[40, 90, 220], [220, 40, 60], [20, 180, 90], [240, 240, 240]][variante % 4];
  const chuteP = Math.min(1, progresso * 2.4);
  t.circ(240, 292, 12, [245, 205, 160]);
  t.ret(227, 303, 26, 36, corBatedor);
  t.ret(214 + Math.round(chuteP * 8), 337, 11, 20, PRETO);
  t.ret(244 + Math.round(chuteP * 26), 332 - Math.round(chuteP * 20), 11, 20, PRETO);
  t.ret(244 + Math.round(chuteP * 26), 350 - Math.round(chuteP * 20), 17, 7, BRANCO);
  // bola com rastro voando pro canto; defendida, ela rebate
  let bolaP = Math.max(0, Math.min(1, (progresso - 0.16) / 0.7));
  const curva = (variante % 3 - 1) * 40 * Math.sin(bolaP * Math.PI);
  let bx = Math.round(252 + (destinoX - 252) * bolaP + curva * 0.4);
  let by = Math.round(336 + (destinoY - 336) * bolaP);
  if (!gol && progresso > 0.86) {
    const reb = (progresso - 0.86) / 0.14;
    bx += Math.round((destinoX < 240 ? -1 : 1) * reb * 46);
    by += Math.round(reb * 54);
  }
  for (let i = 3; i >= 1; i--) {
    const tp = Math.max(0, bolaP - i * 0.09);
    if (tp <= 0) continue;
    const tx = Math.round(252 + (destinoX - 252) * tp + curva * 0.4);
    const ty = Math.round(336 + (destinoY - 336) * tp);
    t.circ(tx, ty, 12 - i * 2, [210, 235, 220]);
  }
  t.circ(bx, by, 13, BRANCO); t.circ(bx, by, 5, PRETO);
  t.circ(bx - 6, by - 5, 3, PRETO); t.circ(bx + 6, by + 5, 3, PRETO);
  if (progresso >= 1) {
    t.ret(0, 0, 480, 50, PRETO);
    t.textoCentro(gol ? 'GOOOL!' : 'DEFENDEU!', 9, 5, gol ? OURO : [120, 200, 255]);
  }
  return t.png();
}
async function gifPenalti(cantoChute, cantoGoleiro, variante) {
  const gol = cantoChute !== cantoGoleiro;
  const chave = cantoChute + '-' + cantoGoleiro + '-' + variante;
  if (animCache.has(chave)) return animCache.get(chave);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4pen-'));
  try {
    const quadros = 18;
    for (let i = 0; i < quadros; i++) {
      const png = quadroPenalti({ cantoChute, cantoGoleiro, gol, progresso: i / (quadros - 1), variante });
      fs.writeFileSync(path.join(dir, 'f' + String(i).padStart(2, '0') + '.png'), png);
    }
    const gif = path.join(dir, 'anim.gif');
    await new Promise((resolve, reject) => {
      execFile('ffmpeg', ['-y', '-framerate', '12', '-i', path.join(dir, 'f%02d.png'),
        '-vf', 'fps=12,scale=480:360:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer',
        '-loop', '0', gif], { timeout: 30000 }, err => err ? reject(err) : resolve());
    });
    const buf = fs.readFileSync(gif);
    if (buf.length > 2 * 1024 * 1024) throw new Error('gif pesado');
    animCache.set(chave, buf);
    return buf;
  } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
}
let animSeq = 0;
async function enviarAnimacaoPenalti(sock, jid, msg, cantoChute, cantoGoleiro) {
  try {
    const variante = (animSeq++) % 4;
    const gif = await gifPenalti(cantoChute, cantoGoleiro, variante);
    // GIF leve em loop: vai como vídeo gifPlayback (abre sozinho).
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm4pengif-'));
    try {
      const gifPath = path.join(dir, 'a.gif'), mp4Path = path.join(dir, 'a.mp4');
      fs.writeFileSync(gifPath, gif);
      await new Promise((resolve, reject) => {
        execFile('ffmpeg', ['-y', '-i', gifPath, '-movflags', 'faststart', '-pix_fmt', 'yuv420p',
          '-vf', 'scale=480:360', mp4Path], { timeout: 30000 }, err => err ? reject(err) : resolve());
      });
      await sock.sendMessage(jid, { video: fs.readFileSync(mp4Path), gifPlayback: true,
        caption: cantoChute !== cantoGoleiro ? '⚽ GOOOL!' : '🧤 DEFENDEU!' }, { quoted: msg });
      return true;
    } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} }
  } catch (e) { console.log('Futebol: animação do pênalti falhou:', e.message); return false; }
}

// ── Elenco organizado: principal x reserva x não relacionado ────
function garantirElenco(time) {
  if (Array.isArray(time.elenco)) {
    // Limpa jogador repetido que ja entrou (pack/contratar antigos
    // deixavam duplicar): fica uma copia so, a de melhor papel.
    const peso = { principal: 0, reserva: 1, nao: 2 };
    const melhor = new Map();
    for (const e of time.elenco) {
      if (!e || !POR_ID.has(e.id)) continue;
      const atual = melhor.get(e.id);
      if (!atual || (peso[e.papel] ?? 2) < (peso[atual.papel] ?? 2)) melhor.set(e.id, e);
    }
    if (melhor.size !== time.elenco.length) time.elenco = [...melhor.values()];
  }
  if (!Array.isArray(time.elenco)) {
    const ids = [...(time.jogadores || [])]
      .sort((a, b) => ((POR_ID.get(b) || {}).overall || 0) - ((POR_ID.get(a) || {}).overall || 0));
    time.elenco = ids.map((id, i) => ({ id,
      papel: i < LIMITE_PRINCIPAL ? 'principal' : i < LIMITE_PRINCIPAL + LIMITE_RESERVA ? 'reserva' : 'nao' }));
  }
  time.jogadores = time.elenco.map(e => e.id);
  if (time.trofeus == null) time.trofeus = 0;
  if (!time.lesionados) time.lesionados = {};
  return time.elenco;
}
// Lesão: jogador fora por um tempo (dias), com aviso.
function estaLesionado(time, id) {
  garantirElenco(time);
  return !!(time.lesionados[id] && time.lesionados[id] > Date.now());
}
function dataLesao(time, id) {
  const d = new Date(time.lesionados[id]);
  return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
}
function aplicarLesoes(time, lesoes) {
  garantirElenco(time);
  for (const l of lesoes || [])
    time.lesionados[l.id] = Date.now() + l.dias * 24 * 60 * 60 * 1000;
}
function jogadoresPapel(time, papel) {
  garantirElenco(time);
  return time.elenco.filter(e => e.papel === papel).map(e => POR_ID.get(e.id)).filter(Boolean);
}
function contarPapel(time, papel) { garantirElenco(time); return time.elenco.filter(e => e.papel === papel).length; }
function nomePapel(p) { return { principal: '⭐ principal', reserva: '🪑 reserva', nao: '📋 não relacionado' }[p] || p; }
function adicionarJogador(time, id) {
  garantirElenco(time);
  if (time.elenco.some(e => e.id === id)) return 'repetido';
  if (time.elenco.length >= LIMITE_ELENCO) return null;
  // Jogador novo começa NÃO RELACIONADO: quem escala é o treinador
  // ($escalar/$titular <nome> ou $escalar sozinho pra montar o time).
  const papel = 'nao';
  time.elenco.push({ id, papel });
  time.jogadores = time.elenco.map(e => e.id);
  return papel;
}
function forcaTime(time) {
  garantirElenco(time);
  let base = jogadoresPapel(time, 'principal');
  if (base.length < 5)
    base = time.jogadores.map(id => POR_ID.get(id)).filter(Boolean)
      .sort((a, b) => b.overall - a.overall).slice(0, 11);
  return base.length ? Math.round(base.reduce((s, j) => s + j.overall, 0) / base.length) : 50;
}
function acharNoElenco(time, busca) {
  garantirElenco(time);
  const b = busca.trim().toLowerCase();
  if (!b) return null;
  const candidatos = time.elenco.map((e, i) => ({ e, i, j: POR_ID.get(e.id) })).filter(x => x.j);
  return candidatos.find(x => x.j.nome.toLowerCase() === b) ||
    candidatos.filter(x => x.j.nome.toLowerCase().includes(b)).sort((a, c) => c.j.overall - a.j.overall)[0] || null;
}

// Carta caprichada do jogador (revelação do pack / $verjogador):
// fundo em faixas com raios de luz, moldura dupla, overall gigante,
// posição detalhada, atributos da build e estrelas da raridade.
function fotoCarta(j) {
  const cores = { lenda: [[255, 215, 64], [74, 48, 0], [255, 170, 0]],
    ouro: [[245, 197, 66], [52, 38, 0], [212, 160, 32]],
    prata: [[216, 228, 240], [34, 46, 60], [160, 180, 200]],
    bronze: [[222, 150, 92], [52, 30, 12], [190, 120, 70]] };
  const [claro, escuro, meio] = cores[j.raridade] || cores.ouro;
  const t = tela(600, 840);
  // fundo: faixas diagonais alternando escuro/meio (raios de luz)
  for (let y = 0; y < 840; y += 8)
    for (let x = 0; x < 600; x += 8)
      t.ret(x, y, 8, 8, ((x + y) / 56 | 0) % 2 ? escuro : [escuro[0] + 26, escuro[1] + 22, escuro[2] + 10]);
  // brilho central atrás do overall
  for (let r = 190; r > 60; r -= 26) t.circ(300, 330, r, [escuro[0] + 34, escuro[1] + 30, escuro[2] + 14]);
  // moldura dupla
  t.ret(14, 14, 572, 812, claro); t.ret(30, 30, 540, 780, escuro);
  t.ret(42, 42, 516, 756, meio); t.ret(52, 52, 496, 736, escuro);
  // cantos da moldura
  for (const [x, y] of [[14, 14], [556, 14], [14, 796], [556, 796]]) t.ret(x, y, 30, 30, claro);
  t.textoCentro(rotuloRar(j.raridade), 74, 7, claro);
  t.ret(180, 140, 240, 5, claro);
  // overall gigante com anel
  t.circ(300, 330, 128, claro); t.circ(300, 330, 114, escuro); t.circ(300, 330, 104, meio); t.circ(300, 330, 96, escuro);
  t.textoCentro(String(j.overall), 292, 15, claro);
  // posição detalhada + país
  t.textoCentro(j.pos + ' / ' + posDetalhada(j), 470, 6, BRANCO);
  t.textoCentro(NOME_POS[posDetalhada(j)].toUpperCase(), 524, 3, claro);
  // placa do nome
  t.ret(70, 566, 460, 64, claro); t.ret(78, 574, 444, 48, escuro);
  t.textoCentro(j.nome.slice(0, 22), 586, 5, BRANCO);
  t.textoCentro(j.pais.slice(0, 24), 646, 4, claro);
  // build (atributos) em duas colunas
  const at = atributos(j);
  const pares = Object.entries(at);
  pares.forEach(([nome, valor], i) => {
    const x = i % 2 ? 330 : 96, y = 696 + Math.floor(i / 2) * 32;
    t.texto(nome.slice(0, 7).toUpperCase(), x, y, 3, BRANCO);
    t.texto(String(valor), x + 150, y, 3, claro);
  });
  const estrelas = '+'.repeat(VALOR_RAR[j.raridade] + 1);
  t.textoCentro(estrelas, 150, 4, claro);
  return t.png();
}

// ── Menu só de futebol (com GOLD) ────────────────────────────────
async function cmdMenuFutebol(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (time) garantirElenco(time);
  const cabeca = time
    ? '⚽ *' + time.nome + '* (força ' + forcaTime(time) + ')\n👔 Treinador: ' + time.treinador +
      '\n🪙 *GOLD:* ' + time.moedas + ' • 📦 Packs: 🥈' + time.packs.prata + ' 🥇' + time.packs.ouro + ' 👑' + time.packs.lenda +
      '\n👥 Elenco: ' + time.elenco.length + '/' + LIMITE_ELENCO +
      ' (⭐' + contarPapel(time, 'principal') + ' 🪑' + contarPapel(time, 'reserva') + ' 📋' + contarPapel(time, 'nao') + ')'
    : '⚽ Você ainda não tem time!\nCrie com *$criartime <nome>* e ganhe 3 packs prata + 2 ouro + 1 lenda + 2.500 de GOLD 🎁';
  await responder(sock, jid, msg,
    '╭━━━『 ⚽ FUTEBOL M4 』━━━╮\n\n' + cabeca +
    '\n\n━━━━━━━━━━━━━━━\n\n⭐ *MEU TIME*\n\n$menutime\n$elenco\n$iatime\n$escalar\n$titular\n$reserva\n$naorelacionado\n$descartar\n$venderjogador\n$verjogador\n$corcamisa' +
    '\n\n━━━━━━━━━━━━━━━\n\n📦 *PACKS E LOJA (GOLD)*\n\n$abrirpack\n$packjogador\n$packtime\n$lojajogador\n$contratarjogador' +
    '\n\n━━━━━━━━━━━━━━━\n\n🤝 *NEGOCIAR COM A GALERA*\n\n$negociar\n$trocarcarta' +
    '\n\n━━━━━━━━━━━━━━━\n\n🏟️ *JOGOS*\n\n$jogar\n$sairpartida\n$penaltipvp\n$ligagrupo\n$rankfutebol' +
    '\n\n━━━━━━━━━━━━━━━\n\n🏆 *CAMPEONATO (ADM cria)*\n\n$criarcampeonato\n$entrarcamp\n$iniciarcamp\n$rodadacamp\n$campeonato\n$cancelarcamp' +
    '\n\n╰━━━『 ☠️ M4 BOT • Vinícius (M4) 』━━━╯');
}
async function cmdElenco(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time); salvarDb(db);
  const filtro = (args[0] || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const papeis = filtro === 'principal' || filtro === 'titular' ? ['principal']
    : filtro === 'reserva' || filtro === 'banco' ? ['reserva']
    : filtro.startsWith('nao') ? ['nao'] : ['principal', 'reserva', 'nao'];
  let out = '👥 *ELENCO — ' + time.nome + '* (' + time.elenco.length + '/' + LIMITE_ELENCO + ')\n💪 Força: ' + forcaTime(time) + ' • 🪙 GOLD: ' + time.moedas;
  for (const papel of papeis) {
    const lista = jogadoresPapel(time, papel);
    out += '\n━━━━━━━━━━━━━━━\n' + ({ principal: '⭐ *TIME PRINCIPAL*', reserva: '🪑 *RESERVAS*', nao: '📋 *NÃO RELACIONADOS*' })[papel] + ' (' + lista.length + ')';
    if (!lista.length) { out += '\n— ninguém aqui —'; continue; }
    for (const pos of ['ATA', 'MEI', 'DEF', 'GOL']) {
      const setor = lista.filter(j => j.pos === pos).sort((a, b) => b.overall - a.overall);
      if (setor.length) out += '\n' + ({ ATA: '⚔️ Atacantes', MEI: '🎯 Meio-campo', DEF: '🛡️ Defesa', GOL: '🧤 Goleiro' })[pos] +
        ':\n' + setor.slice(0, 15).map(j => '  ' + linhaJogador(j) + (estaLesionado(time, j.id) ? ' 🏥 lesionado até ' + dataLesao(time, j.id) : '')).join('\n') +
        (setor.length > 15 ? '\n  … e mais ' + (setor.length - 15) + ' jogadores' : '');
    }
  }
  out += '\n\nMover: *$titular <nome>* • *$reserva <nome>* • *$naorelacionado <nome>*\nVender: *$venderjogador <nome>*';
  await responder(sock, jid, msg, out);
}
function cmdMoverPapel(papelAlvo, comando) {
  return async (sock, msg, args) => {
    const jid = msg.key.remoteJid;
    const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
    if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
    const busca = args.join(' ');
    if (!busca) return responder(sock, jid, msg, 'Use: *$' + comando + ' <nome do jogador>*\nVeja o elenco: *$elenco*');
    const achado = acharNoElenco(time, busca);
    if (!achado) return responder(sock, jid, msg, '🔎 Esse jogador não está no seu elenco. Veja: *$elenco*');
    if (achado.e.papel === papelAlvo)
      return responder(sock, jid, msg, 'ℹ️ ' + achado.j.nome + ' já está como ' + nomePapel(papelAlvo) + '.');
    const limite = papelAlvo === 'principal' ? LIMITE_PRINCIPAL : papelAlvo === 'reserva' ? LIMITE_RESERVA : Infinity;
    if (contarPapel(time, papelAlvo) >= limite)
      return responder(sock, jid, msg, '⚠️ ' + (papelAlvo === 'principal' ? 'O time principal já tem 11 jogadores!' : 'O banco de reservas já está cheio (' + LIMITE_RESERVA + ')!') +
        '\nTira alguém antes: *$' + (papelAlvo === 'principal' ? 'reserva' : 'naorelacionado') + ' <nome>* — veja *$elenco*');
    // Formação 4-3-3: 1 goleiro, 4 defesa, 3 meio, 3 ataque —
    // nada de 5 atacantes no principal.
    if (papelAlvo === 'principal') {
      const tetoSetor = { GOL: 1, DEF: 4, MEI: 3, ATA: 3 }[achado.j.pos];
      const noSetor = jogadoresPapel(time, 'principal').filter(x => x.pos === achado.j.pos).length;
      if (noSetor >= tetoSetor)
        return responder(sock, jid, msg, '⚠️ Formação 4-3-3: o principal já tem ' + tetoSetor + ' de ' +
          ({ GOL: 'goleiro', DEF: 'defesa', MEI: 'meio-campo', ATA: 'ataque' })[achado.j.pos] +
          ' (o máximo).\n' + achado.j.nome + ' é ' + NOME_POS[posDetalhada(achado.j)] + ' (' + posDetalhada(achado.j) +
          '). Tira alguém do setor antes: *$reserva <nome>* — veja *$elenco*');
    }
    achado.e.papel = papelAlvo;
    time.jogadores = time.elenco.map(e => e.id);
    salvarDb(db);
    await responder(sock, jid, msg, '✅ ' + linhaJogador(achado.j) + ' agora é ' + nomePapel(papelAlvo) +
      ' do *' + time.nome + '*.\n💪 Força do time: ' + forcaTime(time));
  };
}
async function cmdVenderJogador(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  const busca = args.join(' ');
  if (!busca) return responder(sock, jid, msg, '💰 *VENDER JOGADOR*\nUse: *$venderjogador <nome>* (recebe 60% do valor em GOLD)\nVeja o elenco: *$elenco*');
  const achado = acharNoElenco(time, busca);
  if (!achado) return responder(sock, jid, msg, '🔎 Esse jogador não está no seu elenco. Veja: *$elenco*');
  const valor = Math.round(precoJogador(achado.j) * 0.6);
  time.elenco.splice(achado.i, 1);
  time.jogadores = time.elenco.map(e => e.id);
  time.moedas += valor;
  salvarDb(db);
  await responder(sock, jid, msg, '💰 *VENDIDO!* ' + linhaJogador(achado.j) +
    '\n🪙 +' + valor + ' de GOLD (total: ' + time.moedas + ')\n👥 Elenco: ' + time.elenco.length + '/' + LIMITE_ELENCO);
}
async function cmdRankFutebol(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb();
  const times = Object.values(db.times);
  if (!times.length) return responder(sock, jid, msg, '⚽ Nenhum time criado ainda. Seja o primeiro: *$criartime <nome>*');
  const ordenados = times.map(t => { garantirElenco(t); return { t, forca: forcaTime(t) }; })
    .sort((a, b) => b.forca - a.forca || (b.t.trofeus || 0) - (a.t.trofeus || 0) || b.t.vitorias - a.t.vitorias)
    .slice(0, 10);
  const medalha = ['🥇', '🥈', '🥉'];
  await responder(sock, jid, msg, '🏆 *RANKING DO FUTEBOL M4*\n━━━━━━━━━━━━━━━\n' +
    ordenados.map((x, i) => (medalha[i] || (i + 1) + 'º') + ' *' + x.t.nome + '* — força ' + x.forca +
      ' • ' + x.t.vitorias + 'V ' + x.t.empates + 'E ' + x.t.derrotas + 'D' +
      (x.t.trofeus ? ' • 🏆 x' + x.t.trofeus : '') + '\n    👔 ' + x.t.treinador).join('\n') +
    '\n━━━━━━━━━━━━━━━\n⚽ Crie o seu: *$criartime <nome>*');
}

// ── Simulação de partida (jogo real, zebra sempre possível) ─────
// Time mais forte tem mais chance de vencer (mostrada em % antes
// do jogo, tipo 99% x 1%), mas o mais fraco SEMPRE pode ganhar:
// mesmo com 1% a zebra acontece e o jogo não quebra.
function chanceVencer(forcaA, forcaB) {
  const dif = forcaA - forcaB;
  const lambdaA = Math.max(0.3, Math.min(3.4, 1.35 + dif * 0.05));
  const lambdaB = Math.max(0.3, Math.min(3.4, 1.35 - dif * 0.05));
  const dist = lambda => {
    const p = []; let termo = Math.exp(-lambda);
    for (let k = 0; k <= 10; k++) { p.push(termo); termo *= lambda / (k + 1); }
    return p;
  };
  const pa = dist(lambdaA), pb = dist(lambdaB);
  let vitoriaA = 0, empate = 0, vitoriaB = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
    const prob = pa[i] * pb[j];
    if (i > j) vitoriaA += prob; else if (i === j) empate += prob; else vitoriaB += prob;
  }
  // Cada desfecho tem pelo menos 1% (zebra existe) e soma 100.
  let a = Math.max(1, Math.round(vitoriaA * 100));
  let e = Math.max(1, Math.round(empate * 100));
  let b = Math.max(1, 100 - a - e);
  if (a + e + b !== 100) a += 100 - (a + e + b);
  if (a < 1) { a = 1; b = 100 - a - e; }
  return { a, empate: e, b, lambdaA, lambdaB };
}
function poisson(lambda) {
  const L = Math.exp(-lambda); let k = 0, p = 1;
  do { k++; p *= Math.random(); } while (p > L);
  return k - 1;
}
function poolEscalado(time, suspensos) {
  garantirElenco(time);
  let base = time.elenco.filter(e => e.papel === 'principal').map(e => POR_ID.get(e.id)).filter(Boolean);
  if (base.length < 5) base = time.jogadores.map(id => POR_ID.get(id)).filter(Boolean)
    .sort((a, b) => b.overall - a.overall).slice(0, 11);
  const fora = new Set(suspensos || []);
  const disponiveis = base.filter(j => !fora.has(j.id) && !estaLesionado(time, j.id));
  return disponiveis.length >= 5 ? disponiveis : base;
}
function sortearAutor(pool) {
  const atacantes = pool.filter(j => j.pos !== 'GOL');
  const lista = atacantes.length ? atacantes : pool;
  const peso = j => (j.pos === 'ATA' ? 3 : j.pos === 'MEI' ? 2 : 1) * (j.overall / 80);
  let total = lista.reduce((s, j) => s + peso(j), 0), r = Math.random() * total;
  for (const j of lista) { r -= peso(j); if (r <= 0) return j; }
  return lista[lista.length - 1];
}
const FRASES_DEFESA = [
  'MEU DEUS, QUE DEFESA DO GOLEIRO! 🧤🔥', 'ESPETACULAR! O goleiro voou e salvou o time! 🧤',
  'DEFESAÇA! A torcida foi à loucura! 😱🧤', 'MILAGRE! O goleiro tirou a bola de dentro do gol! 🧤✨'];
function simularPartida(timeA, timeB, opts) {
  opts = opts || {};
  const forcaA = forcaTime(timeA), forcaB = forcaTime(timeB);
  const dif = forcaA - forcaB;
  const chance = chanceVencer(forcaA, forcaB);
  const lambdaA = chance.lambdaA, lambdaB = chance.lambdaB;
  const sorteio = criarSorteador(); // variações sem repetir na partida
  const posseA = Math.max(28, Math.min(72, Math.round(50 + dif * 0.7 + (Math.random() * 10 - 5))));
  const golsA = poisson(lambdaA), golsB = poisson(lambdaB);
  const poolA = poolEscalado(timeA, opts.suspensosA), poolB = poolEscalado(timeB, opts.suspensosB);
  const eventos = []; // só coisa grande: gol, defesaça, cartão, trave
  const minutos = n => {
    const usados = new Set(), lista = [];
    let guarda = 0;
    while (lista.length < n && guarda++ < 200) {
      const min = 2 + Math.floor(Math.random() * 89);
      if ([...usados].some(u => Math.abs(u - min) < 3)) continue;
      usados.add(min); lista.push(min);
    }
    return lista.sort((a, b) => a - b);
  };
  const golEvento = (min, time, outro, pool, lado, extra) => {
    const autor = sortearAutor(pool);
    const jeito = sorteio.gol();
    return { minuto: min, tipo: 'gol', lado, autor: autor.nome, autorId: autor.id,
      anim: jeito.anim, jeito: jeito.texto,
      texto: min + "' ⚽ *GOOOL do " + time.nome + ' (' + uniforme(time, lado === 'B' ? { nome: 'vermelho', hex: CORES_CAMISA.vermelho } : undefined) + ')' +
        (extra || '') + '!* ' + autor.nome + ' ' + jeito.texto + ' aos ' + min + ' minutos! A bola entra e a torcida explode! 🎉' };
  };
  for (const min of minutos(golsA)) eventos.push(golEvento(min, timeA, timeB, poolA, 'A'));
  for (const min of minutos(golsB)) eventos.push(golEvento(min, timeB, timeA, poolB, 'B'));
  const amarelos = [], vermelhos = [];
  for (const [time, pool, lado] of [[timeA, poolA, 'A'], [timeB, poolB, 'B']]) {
    if (Math.random() < 0.55) {
      const j = pool[Math.floor(Math.random() * pool.length)];
      const min = 10 + Math.floor(Math.random() * 75);
      amarelos.push({ lado, jogador: j.nome });
      eventos.push({ minuto: min, tipo: 'amarelo', lado, autor: j.nome, autorId: j.id,
        texto: min + "' " + preencher(sorteio.lance('amarelo'),
          { autor: j.nome, time: time.nome, min }) });
    }
    if (Math.random() < 0.13) {
      const j = pool[Math.floor(Math.random() * pool.length)];
      const min = 20 + Math.floor(Math.random() * 65);
      vermelhos.push({ lado, id: j.id, jogador: j.nome });
      eventos.push({ minuto: min, tipo: 'vermelho', lado, autor: j.nome, autorId: j.id,
        texto: min + "' " + preencher(sorteio.lance('vermelho'),
          { autor: j.nome, time: time.nome, min }) });
    }
  }
  // Coisa grande garantida todo jogo: se não teve gol nem expulsão,
  // vem defesaça ou bola na trave (bot não fica sem mandar nada).
  const teveGrande = eventos.some(e => e.tipo === 'gol' || e.tipo === 'vermelho');
  if (!teveGrande || Math.random() < 0.45) {
    const ladoDefesa = Math.random() < 0.5 ? 'A' : 'B';
    const min = 15 + Math.floor(Math.random() * 70);
    const poolDef = ladoDefesa === 'A' ? poolA : poolB;
    const poolAtq = ladoDefesa === 'A' ? poolB : poolA;
    const timeDef = ladoDefesa === 'A' ? timeA : timeB;
    const timeAtq = ladoDefesa === 'A' ? timeB : timeA;
    const goleiro = poolDef.find(j => j.pos === 'GOL');
    const autor = sortearAutor(poolAtq);
    const dadosLance = { autor: autor.nome, time: timeAtq.nome, outro: timeDef.nome,
      goleiro: goleiro ? goleiro.nome : 'o goleiro', min, uniforme: uniforme(timeAtq) };
    if (Math.random() < 0.65) {
      eventos.push({ minuto: min, tipo: 'defesa', lado: ladoDefesa, autor: autor.nome, autorId: autor.id,
        texto: min + "' " + preencher(sorteio.lance('defesa'), dadosLance) });
    } else {
      eventos.push({ minuto: min, tipo: 'trave', lado: ladoDefesa, autor: autor.nome, autorId: autor.id,
        texto: min + "' " + preencher(sorteio.lance('trave'), dadosLance) });
    }
  }
  // Lesão durante o jogo: pode machucar e ficar fora por dias.
  const lesoes = [];
  for (const [time, pool, lado] of [[timeA, poolA, 'A'], [timeB, poolB, 'B']]) {
    if (pool.length && Math.random() < 0.2) {
      const j = pool[Math.floor(Math.random() * pool.length)];
      const min = 8 + Math.floor(Math.random() * 78);
      const dias = 1 + Math.floor(Math.random() * 3);
      lesoes.push({ lado, id: j.id, jogador: j.nome, dias });
      eventos.push({ minuto: min, tipo: 'lesao', lado, autor: j.nome, autorId: j.id,
        texto: min + "' " + preencher(sorteio.lance('lesao'),
          { autor: j.nome, time: time.nome, min, dias: dias + (dias === 1 ? ' dia' : ' dias') }) });
    }
  }
  // Lances variados da partida assistida ($jogar em HTML): falta,
  // escanteio, impedimento, chute pra fora e defesa — vários tipos
  // diferentes, sem repetir o mesmo lance duas vezes seguidas, pra
  // tela e grupo terem coisa acontecendo o jogo inteiro. Só entra
  // com opts.lances (campeonato/liga continuam só coisa grande).
  if (opts.lances) {
    const tipos = ['falta', 'escanteio', 'impedimento', 'chutefora', 'defesa', 'contraataque',
      'cruzamento', 'pressao', 'torcida', 'var', 'trave', 'falta', 'escanteio', 'chutefora'];
    let ultimoTipo = null;
    for (let min = 5 + Math.floor(Math.random() * 6); min < 90; min += 6 + Math.floor(Math.random() * 7)) {
      if (eventos.some(e => Math.abs(e.minuto - min) <= 2)) continue;
      let tipo = tipos[Math.floor(Math.random() * tipos.length)];
      if (tipo === ultimoTipo) tipo = tipos[(tipos.indexOf(tipo) + 5) % tipos.length];
      ultimoTipo = tipo;
      // Lado sorteado com leve peso pra força: quem é mais forte
      // ataca um pouco mais, mas o fraco também cria chance.
      const lado = Math.random() * 100 < chance.a + chance.empate / 2 ? 'A' : 'B';
      const time = lado === 'A' ? timeA : timeB, outro = lado === 'A' ? timeB : timeA;
      const pool = lado === 'A' ? poolA : poolB, poolOutro = lado === 'A' ? poolB : poolA;
      const autor = sortearAutor(pool);
      const goleiroOutro = poolOutro.find(j => j.pos === 'GOL');
      // Defesa/trave: quem ataca é o lado, quem salva é o outro.
      const dadosLance = (tipo === 'defesa' || tipo === 'trave')
        ? { autor: autor.nome, time: time.nome, outro: outro.nome,
            goleiro: goleiroOutro ? goleiroOutro.nome : 'o goleiro', min, uniforme: uniforme(time) }
        : { autor: autor.nome, time: time.nome, outro: outro.nome,
            goleiro: goleiroOutro ? goleiroOutro.nome : 'o goleiro', min, uniforme: uniforme(time) };
      eventos.push({ minuto: min, tipo, lado, autor: autor.nome, autorId: autor.id,
        texto: min + "' " + preencher(sorteio.lance(tipo), dadosLance) });
    }
    // Atualização do relógio no grupo (jogo de 3 min cada tempo):
    // 15', 30', intervalo, começo do 2º tempo, 60' e reta final.
    const placarAte = min => {
      const ga = eventos.filter(e => e.tipo === 'gol' && e.lado === 'A' && e.minuto <= min).length;
      const gb = eventos.filter(e => e.tipo === 'gol' && e.lado === 'B' && e.minuto <= min).length;
      return timeA.nome + ' ' + ga + ' x ' + gb + ' ' + timeB.nome;
    };
    const dadosRelogio = min => ({ placar: placarAte(min), min, timeA: timeA.nome,
      timeB: timeB.nome, posseA, posseB: 100 - posseA });
    for (const min of [15, 30, 60]) {
      if (eventos.some(e => Math.abs(e.minuto - min) <= 1)) continue;
      eventos.push({ minuto: min, tipo: 'relogio', lado: 'A',
        texto: preencher(sorteio.relogio('andamento'), dadosRelogio(min)) });
    }
    eventos.push({ minuto: 45, tipo: 'relogio', lado: 'A',
      texto: preencher(sorteio.relogio('intervalo'), dadosRelogio(45)) });
    if (!eventos.some(e => Math.abs(e.minuto - 75) <= 1))
      eventos.push({ minuto: 75, tipo: 'relogio', lado: 'A',
        texto: preencher(sorteio.relogio('retaFinal'), dadosRelogio(75)) });
  }
  // Mata-mata empatado: PRORROGAÇÃO (91'–120') e, se continuar
  // empatado, PÊNALTIS (5 cobranças de cada + morte súbita).
  // Liga/pontos corridos NÃO usa isso: empate vale 1 ponto pra cada.
  let golsFinalA = golsA, golsFinalB = golsB, prorrogacao = false, penaltis = null, vencedor = null;
  if (opts.mataMata && golsA === golsB) {
    prorrogacao = true;
    eventos.push({ minuto: 90, tipo: 'prorrogacao', lado: 'A',
      texto: "90' ⏱️ *Fim do tempo normal: " + timeA.nome + ' ' + golsA + ' x ' + golsB + ' ' + timeB.nome +
        '!* Empatado no mata-mata: vem a *PRORROGAÇÃO* (30 minutos)!' });
    const etA = poisson(0.55 + Math.max(-0.2, Math.min(0.2, dif * 0.01)));
    const etB = poisson(0.55 - Math.max(-0.2, Math.min(0.2, dif * 0.01)));
    for (let i = 0; i < etA; i++) { const min = 92 + Math.floor(Math.random() * 27);
      golsFinalA++;
      eventos.push(golEvento(min, timeA, timeB, poolA, 'A', ' na prorrogação')); }
    for (let i = 0; i < etB; i++) { const min = 92 + Math.floor(Math.random() * 27);
      golsFinalB++;
      eventos.push(golEvento(min, timeB, timeA, poolB, 'B', ' na prorrogação')); }
    if (golsFinalA === golsFinalB) {
      eventos.push({ minuto: 120, tipo: 'penaltis', lado: 'A',
        texto: "120' 🥅 *Prorrogação empatada em " + golsFinalA + ' x ' + golsFinalB + '!* Decisão nos *PÊNALTIS*: 5 cobranças de cada time!' });
      const cobradores = pool => pool.filter(j => j.pos !== 'GOL')
        .sort((a, b) => b.overall - a.overall);
      const cobA = cobradores(poolA), cobB = cobradores(poolB);
      const golA = poolA.find(j => j.pos === 'GOL'), golB = poolB.find(j => j.pos === 'GOL');
      let pa = 0, pb = 0, rodada = 0;
      const chance = (cob, gol) => Math.max(0.55, Math.min(0.9,
        0.75 + ((cob ? cob.overall : 70) - (gol ? gol.overall : 70)) * 0.004));
      while (rodada < 5 || pa === pb) {
        rodada++;
        for (const [lado, cob, gol, time] of [['A', cobA[(rodada - 1) % Math.max(1, cobA.length)], golB, timeA],
                                              ['B', cobB[(rodada - 1) % Math.max(1, cobB.length)], golA, timeB]]) {
          const fez = Math.random() < chance(cob, gol);
          if (fez) { if (lado === 'A') pa++; else pb++; }
          eventos.push({ minuto: 120, tipo: 'penalti', lado, autor: cob ? cob.nome : time.nome,
            texto: '🥅 Pênalti ' + rodada + ' do ' + time.nome + ' (' + uniforme(time) + '): ' +
              (cob ? cob.nome : 'o cobrador') + (fez ? ' bate e *FAZ!* ⚽' :
                ' bate e ' + (gol ? gol.nome : 'o goleiro') + ' *DEFENDE!* 🧤') +
              ' — pênaltis: ' + timeA.nome + ' ' + pa + ' x ' + pb + ' ' + timeB.nome });
          if (rodada >= 5 && lado === 'B' && pa !== pb) break;
        }
        if (rodada > 15) break; // segurança: nunca trava
      }
      penaltis = { a: pa, b: pb };
      vencedor = pa > pb ? 'A' : 'B';
      eventos.push({ minuto: 120, tipo: 'penaltis', lado: vencedor,
        texto: '🏆 *Nos pênaltis, ' + (vencedor === 'A' ? timeA.nome : timeB.nome) + ' vence por ' +
          pa + ' x ' + pb + ' e avança!*' });
    } else vencedor = golsFinalA > golsFinalB ? 'A' : 'B';
  } else if (golsFinalA !== golsFinalB) vencedor = golsFinalA > golsFinalB ? 'A' : 'B';
  eventos.sort((a, b) => a.minuto - b.minuto);
  return { golsA: golsFinalA, golsB: golsFinalB, golsTempoNormalA: golsA, golsTempoNormalB: golsB,
    prorrogacao, penaltis, vencedor, duracao: prorrogacao ? 120 : 90,
    eventos, amarelos, vermelhos, lesoes, forcaA, forcaB,
    chance: { a: chance.a, empate: chance.empate, b: chance.b }, posseA };
}

// ── Campeonato (só ADM cria; ida e volta ou fase de grupos) ─────
function campDoGrupo(db, jid) { return (db.campeonatos || {})[jid] || null; }
function timePorDono(db, dono) {
  if (db.times[dono]) return db.times[dono];
  for (const t of Object.values(db.times)) if (mesmoNumeroDigitos(t.dono, dono)) return t;
  return null;
}
function tabelaVazia() { return { pontos: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }; }
function ordenaTabela(camp) {
  return camp.participantes.slice().sort((a, b) => {
    const ta = camp.tabela[a], tb = camp.tabela[b];
    return tb.pontos - ta.pontos || (tb.gp - tb.gc) - (ta.gp - ta.gc) || tb.gp - ta.gp || tb.v - ta.v;
  });
}
// Todos contra todos (método do círculo), com folga se ímpar.
function gerarTurno(participantes) {
  const lista = participantes.slice();
  if (lista.length % 2) lista.push(null);
  const n = lista.length, rodadas = [];
  let arr = lista.slice();
  for (let r = 0; r < n - 1; r++) {
    const jogos = [];
    for (let i = 0; i < n / 2; i++) {
      const a = arr[i], b = arr[n - 1 - i];
      if (a && b) jogos.push(r % 2 ? { a: b, b: a } : { a, b });
    }
    rodadas.push(jogos);
    arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }
  return rodadas;
}
function nomeFaseMata(qtdTimes) {
  if (qtdTimes <= 2) return 'FINAL';
  if (qtdTimes <= 4) return 'SEMIFINAL';
  if (qtdTimes <= 8) return 'QUARTAS DE FINAL';
  if (qtdTimes <= 16) return 'OITAVAS DE FINAL';
  return 'FASE ELIMINATÓRIA';
}
function jogosMataMata(times, rodada) {
  // Perdeu, ta fora. Impar: o primeiro passa direto (bye).
  const fila = times.slice(); const jogos = [];
  if (fila.length % 2 === 1) jogos.push({ rodada, fase: nomeFaseMata(times.length), a: fila.shift(), b: null, jogado: true, bye: true });
  while (fila.length >= 2) jogos.push({ rodada, fase: nomeFaseMata(times.length), a: fila.shift(), b: fila.shift(), jogado: false });
  return jogos;
}
function gerarJogosCamp(camp) {
  const p = camp.participantes;
  if (camp.modelo === 'mata-mata') return jogosMataMata(p, 1);
  if (p.length === 2) // 2 pessoas: já começa na FINAL
    return [{ rodada: 1, fase: 'FINAL', a: p[0], b: p[1], jogado: false }];
  const turno = gerarTurno(p);
  const jogos = [];
  turno.forEach((rodada, i) => rodada.forEach(j =>
    jogos.push({ rodada: i + 1, fase: camp.modelo === 'grupos' ? 'GRUPOS' : 'PONTOS CORRIDOS', a: j.a, b: j.b, jogado: false })));
  if (camp.modelo === 'ida-e-volta') {
    turno.forEach((rodada, i) => rodada.forEach(j =>
      jogos.push({ rodada: turno.length + i + 1, fase: 'PONTOS CORRIDOS', a: j.b, b: j.a, jogado: false })));
  }
  return jogos;
}
function nomeTimeCamp(db, camp, dono) {
  const t = timePorDono(db, dono);
  return t ? t.nome : (camp.nomes[dono] || 'Time');
}
// Lista de participantes SEMPRE atualizada: relê o time de cada
// inscrito (nome/treinador/força de agora), tira duplicado do
// mesmo time (LID x telefone) e garante a linha na tabela.
function listaParticipantes(db, comp) {
  const vistos = new Set();
  const linhas = [];
  for (const dono of comp.participantes || []) {
    const time = timePorDono(db, dono);
    const chave = time ? chaveDono(time.dono) : chaveDono(dono);
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    if (time) { garantirElenco(time); comp.nomes[dono] = time.nome; }
    if (!comp.tabela[dono]) comp.tabela[dono] = tabelaVazia();
    const t = comp.tabela[dono];
    linhas.push('• *' + nomeTimeCamp(db, comp, dono) + '*' +
      (time ? ' — 👔 ' + time.treinador + ' • 💪 força ' + forcaTime(time) : '') +
      (comp.iniciado ? ' • ' + t.pontos + ' pts (' + t.v + 'V ' + t.e + 'E ' + t.d + 'D)' : ''));
  }
  return linhas.length ? linhas.join('\n') : '— nenhum time inscrito ainda —';
}
async function cmdCriarCampeonato(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) return responder(sock, jid, msg, '🏆 O campeonato é no *grupo*! Chama a galera lá. 👥');
  const { podeAdmin } = require('./grupo');
  if (!(await podeAdmin(sock, msg)))
    return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou o dono) pode criar campeonato!');
  const db = lerDb();
  const existente = campDoGrupo(db, jid);
  if (existente && !existente.encerrado)
    return responder(sock, jid, msg, '⚠️ Já tem o campeonato *' + existente.nome + '* rolando neste grupo. Veja: *$campeonato*');
  const textoArgs = args.join(' ');
  if (!textoArgs.trim())
    return responder(sock, jid, msg, '🏆 *CRIAR CAMPEONATO (valendo taça!)*\n\nSintaxe: *$criarcampeonato <nome do camp> <modelo>*\n\nModelos:\n• *mata-mata* — perdeu, tá fora (4 times = semifinal e final, 2 = final direta)\n• *grupos* — fase de grupos + final\n• *ida e volta* — pontos corridos\n\nExemplo: *$criarcampeonato Copa M4 mata-mata*');
  const semAcentoTxt = textoArgs.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let modelo = 'grupos';
  if (/mata[\s-]*mata|eliminatorio/.test(semAcentoTxt)) modelo = 'mata-mata';
  else if (/ida\s*e\s*volta|ida-e-volta|pontos corridos/.test(semAcentoTxt)) modelo = 'ida-e-volta';
  const nome = textoArgs.replace(/mata[\s-]*mata|eliminat[oó]rio|ida\s*e\s*volta|ida-e-volta|pontos corridos|fase de grupos|grupos/gi, '')
    .replace(/\s+/g, ' ').trim().slice(0, 40) || 'Campeonato M4';
  const eu = chaveDono(idDoRemetente(msg, sock));
  const meuTime = acharTime(db, idDoRemetente(msg, sock));
  const camp = { nome, modelo, criador: eu, participantes: [], nomes: {},
    iniciado: false, encerrado: false, jogos: [], tabela: {}, suspensos: {}, campeao: null, finalCriada: false };
  if (meuTime) { camp.participantes.push(eu); camp.nomes[eu] = meuTime.nome; camp.tabela[eu] = tabelaVazia(); }
  db.campeonatos[jid] = camp; salvarDb(db);
  await responder(sock, jid, msg,
    '🏆 *CAMPEONATO CRIADO: ' + nome + '*\n' +
    '🏆 Valendo *taça* pro campeão (fica no *$perfiltime*)!\n📋 Modelo: ' + (modelo === 'mata-mata' ? 'mata-mata (perdeu, tá fora!)' : modelo === 'ida-e-volta' ? 'ida e volta (pontos corridos)' : 'fase de grupos + final') +
    '\n👥 Participantes: ' + camp.participantes.length +
    (meuTime ? ' (seu time *' + meuTime.nome + '* já entrou!)' : '\n⚠️ Você ainda não tem time: *$criartime <nome>*') +
    '\n\n📣 Galera, entra com *$entrarcamp* (precisa ter time)!\n▶️ ADM começa com *$iniciarcamp* quando todo mundo entrar.' +
    '\n💡 Com 2 times já começa direto na *FINAL*!');
}
async function cmdEntrarCamp(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const camp = campDoGrupo(db, jid);
  if (!camp || camp.encerrado) return responder(sock, jid, msg, '⚠️ Não tem campeonato aberto neste grupo. ADM cria com *$criarcampeonato <nome>*');
  if (camp.iniciado) return responder(sock, jid, msg, '⚠️ O campeonato *' + camp.nome + '* já começou! Veja: *$campeonato*');
  const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Você precisa de um time pra entrar: *$criartime <nome>* (ganha packs grátis!)');
  garantirElenco(time);
  if (time.elenco.length < 5) return responder(sock, jid, msg, '⚠️ Seu time precisa de pelo menos 5 jogadores. Abra packs: *$abrirpack prata*');
  const eu = chaveDono(idDoRemetente(msg, sock));
  if (camp.participantes.some(p => mesmoNumeroDigitos(p, eu)))
    return responder(sock, jid, msg, 'ℹ️ Seu time *' + time.nome + '* já está no campeonato!');
  if (camp.participantes.length >= 16) return responder(sock, jid, msg, '⚠️ Campeonato lotado (16 times)!');
  camp.participantes.push(eu); camp.nomes[eu] = time.nome; camp.tabela[eu] = tabelaVazia();
  salvarDb(db);
  await responder(sock, jid, msg, '✅ *' + time.nome + '* entrou no *' + camp.nome + '*! (' + camp.participantes.length + ' times)\n▶️ ADM começa com *$iniciarcamp*');
}
async function cmdIniciarCamp(sock, msg) {
  const jid = msg.key.remoteJid;
  const { podeAdmin } = require('./grupo');
  if (!(await podeAdmin(sock, msg))) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou o dono) pode começar o campeonato!');
  const db = lerDb(); const camp = campDoGrupo(db, jid);
  if (!camp || camp.encerrado) return responder(sock, jid, msg, '⚠️ Não tem campeonato pra começar. Crie: *$criarcampeonato <nome>*');
  if (camp.iniciado) return responder(sock, jid, msg, 'ℹ️ O campeonato já começou! Próxima rodada: *$rodadacamp*');
  if (camp.participantes.length < 2)
    return responder(sock, jid, msg, '⚠️ Precisa de pelo menos 2 times. Galera entra com *$entrarcamp*!');
  camp.iniciado = true;
  camp.jogos = gerarJogosCamp(camp);
  salvarDb(db);
  const finalDireta = camp.participantes.length === 2;
  await responder(sock, jid, msg,
    '🏆 *' + camp.nome + ' COMEÇOU!*\n📋 ' + camp.participantes.length + ' times • ' +
    (finalDireta ? 'já é a *FINAL*! 🔥' : camp.jogos.length + ' jogos gerados') +
    '\n' + camp.participantes.map(p => '• ' + nomeTimeCamp(db, camp, p)).join('\n') +
    '\n\n▶️ ADM roda os jogos com *$rodadacamp*');
}
// Tabela estilo Brasileirão, em texto mesmo: posição, time, pontos,
// jogos, vitórias, empates, derrotas e saldo — cada time espaçado
// do outro, nada um em cima do outro.
function textoTabela(db, camp) {
  const ordem = ordenaTabela(camp);
  const total = ordem.length;
  const medalha = ['🥇', '🥈', '🥉'];
  const blocos = ordem.map((dono, i) => {
    const t = camp.tabela[dono];
    const sg = t.gp - t.gc;
    const zona = medalha[i] || (i < 4 ? '🟢' : (total >= 8 && i >= total - 4 ? '🔴' : '⚪'));
    return zona + ' *' + (i + 1) + 'º ' + nomeTimeCamp(db, camp, dono) + '*\n' +
      '   🏅 *' + t.pontos + ' pts* • 🎮 ' + (t.v + t.e + t.d) + ' jogos\n' +
      '   ✅ ' + t.v + 'V • 🤝 ' + t.e + 'E • ❌ ' + t.d + 'D\n' +
      '   ⚽ Saldo ' + (sg >= 0 ? '+' : '') + sg + ' (GP ' + t.gp + ' • GC ' + t.gc + ')';
  });
  return blocos.join('\n\n');
}
async function cmdCampeonato(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const camp = campDoGrupo(db, jid);
  if (!camp) return responder(sock, jid, msg, '🏆 Nenhum campeonato neste grupo. ADM cria: *$criarcampeonato <nome> ida e volta* ou *$criarcampeonato <nome> grupos*');
  let out = '🏆 *' + camp.nome + '*\n📋 Modelo: ' + (camp.modelo === 'mata-mata' ? 'mata-mata (perdeu, tá fora)' : camp.modelo === 'ida-e-volta' ? 'ida e volta' : 'fase de grupos + final') +
    ' • ' + camp.participantes.length + ' times';
  if (camp.encerrado && camp.campeao)
    out += '\n👑 *CAMPEÃO: ' + nomeTimeCamp(db, camp, camp.campeao) + '* 🏆';
  else if (!camp.iniciado)
    out += '\n⏳ Inscrições abertas! Entra com *$entrarcamp*\n' +
      camp.participantes.map(p => '• ' + nomeTimeCamp(db, camp, p)).join('\n');
  else {
    out += '\n━━━━━━━━━━━━━━━\n📊 *TABELA*\n' + textoTabela(db, camp);
    const proximos = camp.jogos.filter(j => !j.jogado).slice(0, 6);
    if (proximos.length) out += '\n━━━━━━━━━━━━━━━\n📅 *PRÓXIMOS JOGOS*\n' + proximos.map(j =>
      '• ' + nomeTimeCamp(db, camp, j.a) + ' x ' + nomeTimeCamp(db, camp, j.b) + ' (' + j.fase.toLowerCase() + ')').join('\n');
    const susp = Object.entries(camp.suspensos || {}).filter(([, v]) => v && v.length);
    if (susp.length) out += '\n🟥 Suspensos do próximo jogo: ' + susp.map(([dono, ids]) =>
      ids.map(id => (POR_ID.get(id) || {}).nome || 'jogador').join(', ') + ' (' + nomeTimeCamp(db, camp, dono) + ')').join(' • ');
  }
  await responder(sock, jid, msg, out);
}
function registrarTitulo(time, texto) {
  if (!time) return;
  time.historicoTitulos = Array.isArray(time.historicoTitulos) ? time.historicoTitulos : [];
  time.historicoTitulos.push({ texto, quando: new Date().toISOString().slice(0, 10) });
}
async function cmdPerfilTime(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb();
  const mencao = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  const time = mencao ? acharTime(db, mencao) : acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, mencao
    ? '⚠️ Essa pessoa ainda não tem time. Ela cria com *$criartime <nome>*'
    : '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  const titulos = Array.isArray(time.historicoTitulos) ? time.historicoTitulos : [];
  const jogos = (time.vitorias || 0) + (time.empates || 0) + (time.derrotas || 0);
  const aprov = jogos ? Math.round(((time.vitorias || 0) * 3 + (time.empates || 0)) / (jogos * 3) * 100) : 0;
  const linha = '🏟️ *PERFIL DO TIME*\n━━━━━━━━━━━━━━━\n' +
    '⚽ *' + time.nome + '*\n👔 Treinador: ' + time.treinador + '\n💪 Força: ' + forcaTime(time) +
    ' • 👥 Elenco: ' + time.elenco.length + ' jogadores\n🪙 GOLD: ' + fmtGold(time.moedas || 0) +
    '\n━━━━━━━━━━━━━━━\n📊 *HISTÓRIA*\n🎮 Jogos: ' + jogos + '\n✅ Vitórias: ' + (time.vitorias || 0) +
    '\n🤝 Empates: ' + (time.empates || 0) + '\n❌ Derrotas: ' + (time.derrotas || 0) +
    '\n📈 Aproveitamento: ' + aprov + '%\n━━━━━━━━━━━━━━━\n🏆 *TROFÉUS: ' + (time.trofeus || 0) + '*' +
    (titulos.length ? '\n' + titulos.map(t => '🏆 ' + t.texto + (t.quando ? ' (' + t.quando.split('-').reverse().join('/') + ')' : '')).join('\n')
      : '\n— nenhum título ainda. Ganha um campeonato ou uma liga pra estrear a galeria! 🏆');
  try { await sock.sendMessage(jid, { image: fotoTime(time), caption: linha }, { quoted: msg }); }
  catch (e) { await responder(sock, jid, msg, linha); }
}
async function encerrarCampeonato(sock, jid, msg, db, camp, campeaoDono, viceDono) {
  camp.encerrado = true; camp.campeao = campeaoDono;
  const timeCamp = timePorDono(db, campeaoDono);
  if (timeCamp) { garantirElenco(timeCamp); timeCamp.trofeus = (timeCamp.trofeus || 0) + 1; timeCamp.moedas += 3000;
    registrarTitulo(timeCamp, 'Campeão do ' + camp.nome + ' (' + (camp.modelo === 'mata-mata' ? 'mata-mata' : camp.modelo === 'ida-e-volta' ? 'ida e volta' : 'grupos + final') + ')'); }
  const timeVice = viceDono ? timePorDono(db, viceDono) : null;
  if (timeVice) timeVice.moedas += 1000;
  salvarDb(db);
  const nomeCamp = nomeTimeCamp(db, camp, campeaoDono);
  if (timeCamp) {
    await sock.sendMessage(jid, { image: fotoTime(timeCamp),
      caption: '🏆👑 *' + nomeCamp + ' É O CAMPEÃO DO ' + camp.nome.toUpperCase() + '!* 👑🏆\n' +
        '🎉 Parabéns, treinador ' + timeCamp.treinador + '! Troféu pra galeria e +3.000 de GOLD!' +
        (timeVice ? '\n🥈 Vice: ' + timeVice.nome + ' (+1.000 de GOLD)' : '') }, { quoted: msg });
  } else {
    await responder(sock, jid, msg, '🏆👑 *' + nomeCamp + ' É O CAMPEÃO DO ' + camp.nome.toUpperCase() + '!* 👑🏆');
  }
}
// Joga UM jogo do campeonato (depois dos dois confirmarem) e
// avanca a competicao: mata-mata cria a proxima fase, grupos
// cria a final, final/pontos corridos encerra com taca.
async function jogarUmJogoCamp(sock, jid, msg, db, camp, jogo) {
  const timeA = timePorDono(db, jogo.a), timeB = timePorDono(db, jogo.b);
  if (!timeA || !timeB) { jogo.jogado = true; jogo.golsA = 0; jogo.golsB = 0;
    jogo.vencedor = timeA ? jogo.a : jogo.b; salvarDb(db); }
  else {
    garantirElenco(timeA); garantirElenco(timeB);
    const mataMata = camp.modelo === 'mata-mata' || jogo.fase === 'FINAL';
    const r = simularPartida(timeA, timeB, {
      suspensosA: (camp.suspensos[jogo.a] || []).slice(),
      suspensosB: (camp.suspensos[jogo.b] || []).slice(), mataMata });
    jogo.jogado = true; jogo.golsA = r.golsA; jogo.golsB = r.golsB;
    const aVenceu = r.vencedor ? r.vencedor === 'A' : r.golsA > r.golsB;
    const bVenceu = r.vencedor ? r.vencedor === 'B' : r.golsB > r.golsA;
    jogo.vencedor = aVenceu ? jogo.a : (bVenceu ? jogo.b : null);
    camp.suspensos[jogo.a] = r.vermelhos.filter(v => v.lado === 'A').map(v => v.id);
    camp.suspensos[jogo.b] = r.vermelhos.filter(v => v.lado === 'B').map(v => v.id);
    aplicarLesoes(timeA, (r.lesoes || []).filter(l => l.lado === 'A'));
    aplicarLesoes(timeB, (r.lesoes || []).filter(l => l.lado === 'B'));
    camp.tabela[jogo.a] = camp.tabela[jogo.a] || tabelaVazia();
    camp.tabela[jogo.b] = camp.tabela[jogo.b] || tabelaVazia();
    const ta = camp.tabela[jogo.a], tb = camp.tabela[jogo.b];
    ta.gp += r.golsA; ta.gc += r.golsB; tb.gp += r.golsB; tb.gc += r.golsA;
    if (r.golsA > r.golsB) { ta.pontos += 3; ta.v++; tb.d++; timeA.vitorias++; timeB.derrotas++; }
    else if (r.golsB > r.golsA) { tb.pontos += 3; tb.v++; ta.d++; timeB.vitorias++; timeA.derrotas++; }
    else { ta.pontos++; tb.pontos++; ta.e++; tb.e++; timeA.empates++; timeB.empates++; }
    salvarDb(db);
    const linhas = ['🏆 *' + camp.nome + '* — ' + jogo.fase,
      '━━━━━━━━━━━━━━━\n🏟️ *' + timeA.nome + ' ' + r.golsA + ' x ' + r.golsB + ' ' + timeB.nome + '*'];
    const grandes = r.eventos.filter(e => e.tipo !== 'amarelo');
    const amarelos = r.eventos.filter(e => e.tipo === 'amarelo');
    if (grandes.length) linhas.push(grandes.map(e => e.texto).join('\n'));
    if (amarelos.length) linhas.push(amarelos.map(e => e.texto).join('\n'));
    if (r.penaltis) linhas.push('🥅 *Decidido nos pênaltis:* ' + timeA.nome + ' ' + r.penaltis.a +
      ' x ' + r.penaltis.b + ' ' + timeB.nome + ' 🎯');
    if (camp.modelo === 'mata-mata' && jogo.vencedor)
      linhas.push('✅ *' + nomeTimeCamp(db, camp, jogo.vencedor) + ' avança!* ❌ ' +
        nomeTimeCamp(db, camp, jogo.vencedor === jogo.a ? jogo.b : jogo.a) + ' tá fora.');
    await responder(sock, jid, msg, linhas.join('\n'));
  }
  // progressao
  const pendentes = camp.jogos.filter(j => !j.jogado);
  if (jogo.fase === 'FINAL' && jogo.vencedor) {
    const vice = jogo.vencedor === jogo.a ? jogo.b : jogo.a;
    await encerrarCampeonato(sock, jid, msg, db, camp, jogo.vencedor, vice);
    return;
  }
  if (pendentes.length) return;
  if (camp.modelo === 'mata-mata') {
    const vencedores = camp.jogos.filter(j => j.rodada === jogo.rodada)
      .map(j => j.bye ? j.a : j.vencedor).filter(Boolean);
    if (vencedores.length <= 1) {
      await encerrarCampeonato(sock, jid, msg, db, camp, vencedores[0], null);
      return;
    }
    const novos = jogosMataMata(vencedores, jogo.rodada + 1);
    camp.jogos.push(...novos); salvarDb(db);
    await responder(sock, jid, msg, '🔥 *' + novos[0].fase + ' do ' + camp.nome + '!*\n' +
      novos.map(j => j.bye ? '• ' + nomeTimeCamp(db, camp, j.a) + ' passa direto'
        : '• ' + nomeTimeCamp(db, camp, j.a) + ' x ' + nomeTimeCamp(db, camp, j.b)).join('\n') +
      '\n▶️ ADM chama os jogos com *$rodadacamp* — os dois confirmam antes de jogar!');
    return;
  }
  if (camp.modelo === 'grupos' && !camp.finalCriada && camp.participantes.length > 2) {
    const [primeiro, segundo] = ordenaTabela(camp);
    camp.finalCriada = true;
    camp.jogos.push({ rodada: Math.max(...camp.jogos.map(j => j.rodada)) + 1, fase: 'FINAL', a: primeiro, b: segundo, jogado: false });
    salvarDb(db);
    await responder(sock, jid, msg, '📊 *Fim da fase de grupos!*\n' + textoTabela(db, camp) +
      '\n\n🔥 *FINAL:* ' + nomeTimeCamp(db, camp, primeiro) + ' x ' + nomeTimeCamp(db, camp, segundo) +
      '\n▶️ ADM chama a final com *$rodadacamp* — os dois confirmam antes!');
  } else {
    const ordem = ordenaTabela(camp);
    await responder(sock, jid, msg, '📊 *Tabela final do ' + camp.nome + '*\n' + textoTabela(db, camp));
    await encerrarCampeonato(sock, jid, msg, db, camp, ordem[0], ordem[1]);
  }
}
async function cmdRodadaCamp(sock, msg) {
  const jid = msg.key.remoteJid;
  const { podeAdmin } = require('./grupo');
  if (!(await podeAdmin(sock, msg))) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou o dono) pode chamar os jogos do campeonato!');
  const db = lerDb(); const camp = campDoGrupo(db, jid);
  if (!camp || camp.encerrado) return responder(sock, jid, msg, '⚠️ Não tem campeonato rolando neste grupo.');
  if (!camp.iniciado) return responder(sock, jid, msg, '⚠️ O campeonato ainda não começou. ADM: *$iniciarcamp*');
  const pendentes = camp.jogos.filter(j => !j.jogado);
  if (!pendentes.length) return responder(sock, jid, msg, 'ℹ️ Todos os jogos já foram. Veja: *$campeonato*');
  const rodadaAtual = Math.min(...pendentes.map(j => j.rodada));
  const jogosRodada = pendentes.filter(j => j.rodada === rodadaAtual);
  // Os dois confirmam antes da partida comecar (sim/nao no grupo).
  const mentions = [];
  const linhas = ['🏆 *' + camp.nome + '* — ' + jogosRodada[0].fase +
    '\n📣 *Os dois treinadores confirmam* respondendo *sim* pra partida começar (ou *não* pra adiar):'];
  for (const jogo of jogosRodada) {
    jogo.aguardandoConfirmacao = true; jogo.confirmados = jogo.confirmados || {};
    mentions.push(jogo.a + '@s.whatsapp.net', jogo.b + '@s.whatsapp.net');
    linhas.push('━━━━━━━━━━━━━━━\n🏟️ *' + nomeTimeCamp(db, camp, jogo.a) + ' x ' + nomeTimeCamp(db, camp, jogo.b) + '*\n@' +
      jogo.a + ' e @' + jogo.b + ', confirmam? *sim* / *não*');
  }
  salvarDb(db);
  await sock.sendMessage(jid, { text: linhas.join('\n'), mentions }, { quoted: msg });
}
async function cmdCancelarCamp(sock, msg) {
  const jid = msg.key.remoteJid;
  const { podeAdmin } = require('./grupo');
  if (!(await podeAdmin(sock, msg))) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou o dono) pode cancelar o campeonato!');
  const db = lerDb(); const camp = campDoGrupo(db, jid);
  if (!camp) return responder(sock, jid, msg, '⚠️ Não tem campeonato neste grupo.');
  delete db.campeonatos[jid]; salvarDb(db);
  await responder(sock, jid, msg, '🗑️ Campeonato *' + camp.nome + '* cancelado.');
}

// ── Escalar: monta o principal na formação 4-3-3 ────────────────
// $escalar sozinho escala os melhores por posição (compatibilidade:
// ponta esquerda, centroavante, volante, lateral...). $escalar <nome>
// coloca aquele jogador no principal (igual $titular).
async function cmdEscalar(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (args && args.length) return cmdMoverPapel('principal', 'escalar')(sock, msg, args);
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  if (!time.elenco.length)
    return responder(sock, jid, msg, '⚠️ Seu elenco está vazio. Abra packs: *$abrirpack prata*');
  const tetoSetor = { GOL: 1, DEF: 4, MEI: 3, ATA: 3 };
  for (const e of time.elenco) e.papel = 'nao';
  const ordenados = time.elenco.map(e => ({ e, j: POR_ID.get(e.id) })).filter(x => x.j)
    .sort((a, b) => b.j.overall - a.j.overall);
  const usadosDet = new Set();
  // 1ª passada: melhor de cada posição detalhada (PE, CA, PD, VOL...)
  for (const x of ordenados) {
    const det = posDetalhada(x.j);
    const noSetor = ordenados.filter(y => y.e.papel === 'principal' && y.j.pos === x.j.pos).length;
    if (!usadosDet.has(det) && noSetor < tetoSetor[x.j.pos]) { x.e.papel = 'principal'; usadosDet.add(det); }
  }
  // 2ª passada: completa os setores com os melhores que sobraram
  for (const x of ordenados) {
    if (x.e.papel === 'principal') continue;
    const noSetor = ordenados.filter(y => y.e.papel === 'principal' && y.j.pos === x.j.pos).length;
    if (noSetor < tetoSetor[x.j.pos]) x.e.papel = 'principal';
  }
  // reservas: próximos 7 melhores
  let reservas = 0;
  for (const x of ordenados) {
    if (x.e.papel !== 'principal' && reservas < LIMITE_RESERVA) { x.e.papel = 'reserva'; reservas++; }
  }
  time.jogadores = time.elenco.map(e => e.id);
  salvarDb(db);
  const principal = jogadoresPapel(time, 'principal');
  const ordemPos = ['GOL', 'DEF', 'MEI', 'ATA'];
  const lista = ordemPos.flatMap(pos => principal.filter(j => j.pos === pos)
    .sort((a, b) => b.overall - a.overall)
    .map(j => '  ' + posDetalhada(j) + ' — ' + linhaJogador(j))).join('\n');
  await responder(sock, jid, msg,
    '⭐ *TIME PRINCIPAL ESCALADO (4-3-3)* — ' + time.nome + '\n💪 Força: ' + forcaTime(time) +
    '\n━━━━━━━━━━━━━━━\n' + (lista || '— ninguém escalado —') +
    '\n━━━━━━━━━━━━━━━\n🪑 Reservas: ' + contarPapel(time, 'reserva') +
    ' • 📋 Não relacionados: ' + contarPapel(time, 'nao') +
    '\nAjuste na mão: *$titular <nome>* • *$reserva <nome>* • Elenco: *$elenco*');
}


// ── IA que monta o time (estilo FIFA) + descartar jogadores ─────
// A IA escolhe o melhor XI na formação 4-3-3 (posição detalhada
// compatível, lesionado perde prioridade) e os 7 melhores reservas,
// sem a pessoa precisar floodar $titular um por um.
function escalacaoIdeal(time) {
  garantirElenco(time);
  const tetoSetor = { GOL: 1, DEF: 4, MEI: 3, ATA: 3 };
  const ordenados = time.elenco.map(e => ({ e, j: POR_ID.get(e.id) })).filter(x => x.j)
    .sort((a, b) => (b.j.overall - (estaLesionado(time, b.j.id) ? 15 : 0)) -
                    (a.j.overall - (estaLesionado(time, a.j.id) ? 15 : 0)));
  const principal = new Set(), reserva = new Set(), usadosDet = new Set();
  const noSetor = pos => ordenados.filter(y => principal.has(y.e) && y.j.pos === pos).length;
  for (const x of ordenados) { // 1ª passada: melhor de cada posição detalhada
    const det = posDetalhada(x.j);
    if (!usadosDet.has(det) && noSetor(x.j.pos) < tetoSetor[x.j.pos]) { principal.add(x.e); usadosDet.add(det); }
  }
  for (const x of ordenados) // 2ª passada: completa os setores
    if (!principal.has(x.e) && noSetor(x.j.pos) < tetoSetor[x.j.pos]) principal.add(x.e);
  for (const x of ordenados) // reservas: próximos melhores
    if (!principal.has(x.e) && reserva.size < LIMITE_RESERVA) reserva.add(x.e);
  return { principal, reserva, ordenados };
}
function aplicarEscalacaoIdeal(time) {
  const ideal = escalacaoIdeal(time);
  for (const e of time.elenco)
    e.papel = ideal.principal.has(e) ? 'principal' : ideal.reserva.has(e) ? 'reserva' : 'nao';
  time.jogadores = time.elenco.map(e => e.id);
  return ideal;
}
async function cmdIaTime(sock, msg) {
  const jid = msg.key.remoteJid;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  if (!time.elenco.length)
    return responder(sock, jid, msg, '⚠️ Seu elenco está vazio. Abra packs: *$abrirpack prata*');
  const forcaAntes = forcaTime(time);
  const titularesAntes = new Set(time.elenco.filter(e => e.papel === 'principal').map(e => e.id));
  aplicarEscalacaoIdeal(time);
  salvarDb(db);
  const forcaDepois = forcaTime(time);
  const principal = jogadoresPapel(time, 'principal');
  const mudancas = principal.filter(j => !titularesAntes.has(j.id)).length;
  const lista = ['GOL', 'DEF', 'MEI', 'ATA'].flatMap(pos => principal.filter(j => j.pos === pos)
    .sort((a, b) => b.overall - a.overall)
    .map(j => '  ' + posDetalhada(j) + ' — ' + linhaJogador(j) +
      (estaLesionado(time, j.id) ? ' 🏥' : ''))).join('\n');
  const banco = jogadoresPapel(time, 'reserva').sort((a, b) => b.overall - a.overall);
  await responder(sock, jid, msg,
    '🤖⚽ *IA MONTOU SEU TIME (4-3-3)* — ' + time.nome +
    '\n💪 Força: *' + forcaAntes + ' → ' + forcaDepois + '*' +
    (forcaDepois > forcaAntes ? ' 📈 +' + (forcaDepois - forcaAntes) : forcaDepois === forcaAntes ? ' (já estava no melhor!)' : '') +
    '\n🔄 ' + mudancas + ' jogador(es) novo(s) no principal' +
    '\n━━━━━━━━━━━━━━━\n⭐ *TIME PRINCIPAL*\n' + (lista || '— ninguém escalado —') +
    '\n━━━━━━━━━━━━━━━\n🪑 *RESERVAS (' + banco.length + '):* ' +
    (banco.map(j => j.nome + ' ' + j.overall).join(' • ') || 'ninguém') +
    '\n📋 Não relacionados: ' + contarPapel(time, 'nao') +
    '\n\nSobrou jogador que não serve? *$descartar* limpa os que ficaram fora dos 18 ideais 💰');
}
// $descartar: mostra quem ficou fora dos 18 ideais (principal+reservas)
// e, com $descartar confirmar, remove todos de uma vez pagando 60% em
// GOLD. $descartar <nome> descarta um só. Principal/reserva nunca
// saem no descarte em lote.
async function cmdDescartar(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const db = lerDb();
  const idsEu = expandirIds(idsDoRemetente(msg, sock));
  const time = acharTime(db, idDoRemetente(msg, sock)) ||
    Object.values(db.times).find(t => mesmoUsuario(idsEu, [t.dono])) || null;
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  const arg = (args || []).join(' ').trim();
  const norm = arg.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const valorDe = j => Math.round(precoJogador(j) * 0.6);
  if (norm === 'cancelar') {
    delete time.descartarPendente; salvarDb(db);
    return responder(sock, jid, msg, '✅ Descarte cancelado, ninguém saiu do *' + time.nome + '*.');
  }
  if (norm === 'confirmar' || norm === 'sim') {
    const pend = time.descartarPendente;
    if (!pend || !pend.ids || !pend.ids.length || pend.expira < Date.now()) {
      delete time.descartarPendente; salvarDb(db);
      return responder(sock, jid, msg, '⚠️ Não tem descarte esperando confirmação. Veja quem a IA sugere: *$descartar*');
    }
    const idsPend = new Set(pend.ids);
    let total = 0; const removidos = [];
    time.elenco = time.elenco.filter(e => {
      if (!idsPend.has(e.id)) return true;
      idsPend.delete(e.id); const j = POR_ID.get(e.id);
      if (j) { total += valorDe(j); removidos.push(j); }
      return false;
    });
    delete time.descartarPendente;
    time.jogadores = time.elenco.map(e => e.id);
    time.moedas += total;
    salvarDb(db);
    if (!removidos.length)
      return responder(sock, jid, msg, 'ℹ️ Ninguém foi descartado (eles já tinham saído ou viraram titular/reserva).');
    return responder(sock, jid, msg,
      '🗑️ *DESCARTADOS ' + removidos.length + ' jogador(es)* do *' + time.nome + '*:\n' +
      removidos.slice(0, 20).map(j => '  ' + linhaJogador(j)).join('\n') +
      (removidos.length > 20 ? '\n  … e mais ' + (removidos.length - 20) : '') +
      '\n🪙 +' + total + ' de GOLD (total: ' + time.moedas + ')' +
      '\n👥 Elenco: ' + time.elenco.length + '/' + LIMITE_ELENCO + ' • 💪 Força: ' + forcaTime(time));
  }
  if (arg) { // descartar um jogador específico pelo nome
    const achado = acharNoElenco(time, arg);
    if (!achado) return responder(sock, jid, msg, '🔎 Esse jogador não está no seu elenco. Veja: *$elenco*');
    const valor = valorDe(achado.j);
    time.elenco.splice(achado.i, 1);
    time.jogadores = time.elenco.map(e => e.id);
    time.moedas += valor;
    salvarDb(db);
    return responder(sock, jid, msg, '🗑️ *DESCARTADO!* ' + linhaJogador(achado.j) +
      '\n🪙 +' + valor + ' de GOLD (total: ' + time.moedas + ')' +
      '\n👥 Elenco: ' + time.elenco.length + '/' + LIMITE_ELENCO);
  }
  // sem argumento: IA sugere quem descartar (fora dos 18 ideais).
  // Aplica a escalacao ideal ANTES: quem ficou fora vira nao
  // relacionado de verdade, senao a confirmacao nao removia
  // titular/reserva sugerido e parecia que nao fazia nada.
  const ideal = aplicarEscalacaoIdeal(time);
  const candidatos = ideal.ordenados.filter(x => !ideal.principal.has(x.e) && !ideal.reserva.has(x.e));
  if (!candidatos.length) {
    delete time.descartarPendente; salvarDb(db);
    return responder(sock, jid, msg, '✅ *Ninguém pra descartar!* Seu elenco só tem os ' +
      time.elenco.length + ' jogadores dos 18 ideais do *' + time.nome + '*. 💪 Força: ' + forcaTime(time));
  }
  const total = candidatos.reduce((s, x) => s + valorDe(x.j), 0);
  time.descartarPendente = { ids: candidatos.map(x => x.j.id), expira: Date.now() + 10 * 60 * 1000 };
  salvarDb(db);
  await responder(sock, jid, msg,
    '🤖🗑️ *IA ANALISOU SEU ELENCO* — ' + time.nome +
    '\nEstes ' + candidatos.length + ' jogador(es) ficaram fora dos 18 ideais (principal + reservas) e não são compatíveis com o time:\n' +
    candidatos.slice(0, 20).map(x => '  ' + linhaJogador(x.j) + ' → 🪙 ' + valorDe(x.j)).join('\n') +
    (candidatos.length > 20 ? '\n  … e mais ' + (candidatos.length - 20) + ' jogadores' : '') +
    '\n━━━━━━━━━━━━━━━\n💰 Descartando todos: *+' + total + ' de GOLD* e libera ' + candidatos.length + ' vaga(s)' +
    '\n\n✅ Confirmar: *$descartar confirmar*\n❌ Cancelar: *$descartar cancelar*' +
    '\n⏳ Expira em 10 minutos. Um só: *$descartar <nome>*');
}

// ── Ver jogador: build completa ──────────────────────────────────
async function cmdVerJogador(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const busca = (args || []).join(' ').trim().toLowerCase();
  if (!busca) return responder(sock, jid, msg,
    '🔎 *VER JOGADOR*\nUse: *$verjogador <nome>*\nEx: $verjogador Yuri Alberto\nMostra a build: overall, posição, atributos, raridade e valor.');
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  let j = null, papel = null;
  if (time) { const achado = acharNoElenco(time, busca); if (achado) { j = achado.j; papel = achado.e.papel; } }
  if (!j) j = JOGADORES.filter(x => x.nome.toLowerCase().includes(busca))
    .sort((a, b) => b.overall - a.overall)[0];
  if (!j) return responder(sock, jid, msg, '🔎 Jogador não encontrado na base. Busque na loja: *$lojajogador <nome>*');
  const at = atributos(j);
  const barra = v => '█'.repeat(Math.round(v / 10)) + '░'.repeat(10 - Math.round(v / 10));
  await sock.sendMessage(jid, { image: fotoCarta(j),
    caption: emojiRar(j.raridade) + ' *' + j.nome + '* — ' + rotuloRar(j.raridade) +
      '\n⭐ Overall: *' + j.overall + '* • ' + j.pos + ' (' + NOME_POS[posDetalhada(j)] + ' — ' + posDetalhada(j) + ')' +
      '\n🌍 ' + j.pais + ' • 💰 Valor: ' + precoJogador(j) + ' GOLD' +
      (papel ? '\n👥 No seu time: ' + nomePapel(papel) : '\n🛒 Contrate: *$contratarjogador ' + j.nome + '*') +
      '\n━━━━━━━━━━━━━━━\n📊 *BUILD COMPLETA*\n' +
      Object.entries(at).map(([nome, valor]) =>
        ({ Velocidade: '⚡ Velocidade', Finalizacao: '🎯 Finalização', Passe: '🎩 Passe',
           Drible: '🪄 Drible', Defesa: '🛡️ Defesa', Fisico: '💪 Físico' })[nome] +
        ': ' + barra(valor) + ' ' + valor).join('\n') +
      '\n━━━━━━━━━━━━━━━\n🌟 *Bom em:* ' + pontosFortes(j) +
      (time && estaLesionado(time, j.id) ? '\n🏥 *LESIONADO* — fora até ' + dataLesao(time, j.id) : '') },
    { quoted: msg });
}

// ── Liga do grupo (estilo Brasileirão, pontos corridos) ─────────
// $ligagrupo criar/entrar/iniciar/rodada/tabela/cancelar (alias $ligagp)
// 3 pontos vitória, 1 empate, 0 derrota. Campeão: GOLD + pack ouro.
// Joga UM jogo da liga (depois dos dois confirmarem).
async function jogarUmJogoLiga(sock, jid, msg, db, liga, jogo) {
  const timeA = timePorDono(db, jogo.a), timeB = timePorDono(db, jogo.b);
  if (!timeA || !timeB) { jogo.jogado = true; jogo.golsA = 0; jogo.golsB = 0; salvarDb(db); }
  else {
    garantirElenco(timeA); garantirElenco(timeB);
    const r = simularPartida(timeA, timeB, {
      suspensosA: (liga.suspensos[jogo.a] || []).slice(),
      suspensosB: (liga.suspensos[jogo.b] || []).slice() });
    jogo.jogado = true; jogo.golsA = r.golsA; jogo.golsB = r.golsB;
    liga.suspensos[jogo.a] = r.vermelhos.filter(v => v.lado === 'A').map(v => v.id);
    liga.suspensos[jogo.b] = r.vermelhos.filter(v => v.lado === 'B').map(v => v.id);
    aplicarLesoes(timeA, (r.lesoes || []).filter(l => l.lado === 'A'));
    aplicarLesoes(timeB, (r.lesoes || []).filter(l => l.lado === 'B'));
    liga.tabela[jogo.a] = liga.tabela[jogo.a] || tabelaVazia();
    liga.tabela[jogo.b] = liga.tabela[jogo.b] || tabelaVazia();
    const ta = liga.tabela[jogo.a], tb = liga.tabela[jogo.b];
    ta.gp += r.golsA; ta.gc += r.golsB; tb.gp += r.golsB; tb.gc += r.golsA;
    if (r.golsA > r.golsB) { ta.pontos += 3; ta.v++; tb.d++; timeA.vitorias++; timeB.derrotas++; }
    else if (r.golsB > r.golsA) { tb.pontos += 3; tb.v++; ta.d++; timeB.vitorias++; timeA.derrotas++; }
    else { ta.pontos++; tb.pontos++; ta.e++; tb.e++; timeA.empates++; timeB.empates++; }
    salvarDb(db);
    const linhas = ['🏆 *' + liga.nome + '* — Rodada ' + jogo.rodada,
      '━━━━━━━━━━━━━━━\n🏟️ *' + timeA.nome + ' ' + r.golsA + ' x ' + r.golsB + ' ' + timeB.nome + '*'];
    const grandes = r.eventos.filter(e => e.tipo !== 'amarelo');
    if (grandes.length) linhas.push(grandes.map(e => e.texto).join('\n'));
    linhas.push('━━━━━━━━━━━━━━━\n📊 *TABELA*\n' + textoTabela(db, liga));
    await responder(sock, jid, msg, linhas.join('\n'));
  }
  if (!liga.jogos.some(j => !j.jogado)) {
    const ordem = ordenaTabela(liga);
    liga.encerrada = true; liga.campeao = ordem[0];
    const timeCamp = timePorDono(db, ordem[0]);
    const timeVice = ordem[1] ? timePorDono(db, ordem[1]) : null;
    if (timeCamp) { garantirElenco(timeCamp); timeCamp.trofeus = (timeCamp.trofeus || 0) + 1;
      timeCamp.moedas += 2000; timeCamp.packs.ouro = (timeCamp.packs.ouro || 0) + 1;
      registrarTitulo(timeCamp, 'Campeão da ' + liga.nome); }
    if (timeVice) timeVice.moedas += 500;
    salvarDb(db);
    if (timeCamp) await sock.sendMessage(jid, { image: fotoTime(timeCamp),
      caption: '🏆👑 *' + timeCamp.nome + ' É O CAMPEÃO DA ' + liga.nome.toUpperCase() + '!* 👑🏆\n' +
        '🎉 Parabéns, treinador ' + timeCamp.treinador + '! Troféu no *$perfiltime*, +2.000 de GOLD e 1 pack ouro 📦' +
        (timeVice ? '\n🥈 Vice: ' + timeVice.nome + ' (+500 de GOLD)' : '') }, { quoted: msg });
  }
}
async function cmdLigaGrupo(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) return responder(sock, jid, msg, '🏆 A *liga do grupo* é no *grupo*! Chama a galera lá. 👥');
  const sub = ((args && args[0]) || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const db = lerDb();
  if (!db.ligas) db.ligas = {};
  const liga = db.ligas[jid] || null;
  const eu = chaveDono(idDoRemetente(msg, sock));
  const { podeAdmin } = require('./grupo');
  const mandaNaLiga = async () => (liga && mesmoNumeroDigitos(liga.criador, eu)) || (await podeAdmin(sock, msg));

  if (sub === 'criar') {
    if (liga && !liga.encerrada)
      return responder(sock, jid, msg, '⚠️ Já tem a liga *' + liga.nome + '* rolando neste grupo. Veja: *$ligagrupo tabela*');
    if (!(await podeAdmin(sock, msg)))
      return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou o dono) pode criar a liga!');
    const nome = args.slice(1).join(' ').trim().slice(0, 40) || 'Liga do Grupo';
    const nova = { nome, criador: eu, participantes: [], nomes: {}, iniciado: false,
      encerrada: false, jogos: [], tabela: {}, suspensos: {}, campeao: null };
    const meuTime = acharTime(db, idDoRemetente(msg, sock));
    if (meuTime) { const chave = chaveDono(meuTime.dono); nova.participantes.push(chave); nova.nomes[chave] = meuTime.nome; nova.tabela[chave] = tabelaVazia(); }
    db.ligas[jid] = nova; salvarDb(db);
    return responder(sock, jid, msg,
      '🏆 *LIGA CRIADA: ' + nome + '* (estilo Brasileirão 🇧🇷)\n' +
      '📊 Pontos corridos: *3 pts* vitória • *1 pt* empate • *0* derrota\n' +
      '👥 Participantes: ' + nova.participantes.length +
      (meuTime ? ' (seu time *' + meuTime.nome + '* já entrou!)' : '\n⚠️ Você ainda não tem time: *$criartime <nome>*') +
      '\n👥 *Participantes:*\n' + listaParticipantes(db, nova) + '\n\n📣 Galera, entra com *$ligagrupo entrar* (precisa ter time)!\n▶️ ADM começa com *$ligagrupo iniciar*' +
      '\n👑 Campeão ganha *2.000 de GOLD + 1 pack ouro* 📦');
  }
  if (!liga) return responder(sock, jid, msg,
    '🏆 *LIGA DO GRUPO* (estilo Brasileirão)\nADM cria: *$ligagrupo criar <nome>*\nEntrar: *$ligagrupo entrar* • Participantes: *$ligagrupo participantes* • Tabela: *$ligagrupo tabela*\n3 pts vitória • 1 empate • 0 derrota. Campeão: GOLD + pack 📦');
  if (sub === 'entrar') {
    if (liga.iniciado || liga.encerrada) return responder(sock, jid, msg, '⚠️ A liga *' + liga.nome + '* já começou! Veja: *$ligagrupo tabela*');
    const time = acharTime(db, idDoRemetente(msg, sock));
    if (!time) return responder(sock, jid, msg, '⚠️ Você precisa de um time pra entrar na liga: *$criartime <nome>* (ganha packs grátis!)');
    garantirElenco(time);
    if (time.elenco.length < 5) return responder(sock, jid, msg, '⚠️ Seu time precisa de pelo menos 5 jogadores. Abra packs e escale: *$abrirpack prata* → *$escalar*');
    const chaveTime = chaveDono(time.dono);
    if (liga.participantes.some(p => mesmoNumeroDigitos(p, eu) || mesmoNumeroDigitos(p, chaveTime) ||
        (timePorDono(db, p) && chaveDono(timePorDono(db, p).dono) === chaveTime)))
      return responder(sock, jid, msg, 'ℹ️ Seu time *' + time.nome + '* já está na liga!\n👥 *Participantes (' + liga.participantes.length + '):*\n' + listaParticipantes(db, liga));
    if (liga.participantes.length >= 20) return responder(sock, jid, msg, '⚠️ Liga lotada (20 times)!');
    liga.participantes.push(chaveTime); liga.nomes[chaveTime] = time.nome; liga.tabela[chaveTime] = tabelaVazia();
    salvarDb(db);
    return responder(sock, jid, msg, '✅ *' + time.nome + '* entrou na *' + liga.nome + '*! (' + liga.participantes.length + ' times)\n👥 *Participantes atualizados:*\n' + listaParticipantes(db, liga) + '\n▶️ ADM começa com *$ligagrupo iniciar*');
  }
  if (sub === 'iniciar') {
    if (!(await mandaNaLiga())) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a liga) pode começar!');
    if (liga.iniciado) return responder(sock, jid, msg, 'ℹ️ A liga já começou! Próxima rodada: *$ligagrupo rodada*');
    if (liga.participantes.length < 2) return responder(sock, jid, msg, '⚠️ Precisa de pelo menos 2 times. Galera entra com *$ligagrupo entrar*!');
    liga.iniciado = true;
    liga.jogos = [];
    gerarTurno(liga.participantes).forEach((rodada, i) => rodada.forEach(j =>
      liga.jogos.push({ rodada: i + 1, fase: 'LIGA', a: j.a, b: j.b, jogado: false })));
    salvarDb(db);
    return responder(sock, jid, msg,
      '🏆 *' + liga.nome + ' COMEÇOU!* 🇧🇷\n📊 ' + liga.participantes.length + ' times • ' + liga.jogos.length + ' jogos • pontos corridos\n' +
      listaParticipantes(db, liga) +
      '\n\n▶️ ADM roda os jogos com *$ligagrupo rodada*');
  }
  if (sub === 'rodada') {
    if (!(await mandaNaLiga())) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a liga) pode chamar os jogos!');
    if (!liga.iniciado || liga.encerrada) return responder(sock, jid, msg, '⚠️ A liga ainda não começou. ADM: *$ligagrupo iniciar*');
    const pendentes = liga.jogos.filter(j => !j.jogado);
    if (!pendentes.length) return responder(sock, jid, msg, 'ℹ️ Todos os jogos já foram. Veja: *$ligagrupo tabela*');
    const rodadaAtual = Math.min(...pendentes.map(j => j.rodada));
    // Os dois confirmam antes da partida comecar (sim/nao no grupo).
    const mentions = [];
    const linhas = ['🏆 *' + liga.nome + '* — Rodada ' + rodadaAtual +
      '\n📣 *Os dois treinadores confirmam* respondendo *sim* pra partida começar (ou *não* pra adiar):'];
    for (const jogo of pendentes.filter(j => j.rodada === rodadaAtual)) {
      jogo.aguardandoConfirmacao = true; jogo.confirmados = jogo.confirmados || {};
      mentions.push(jogo.a + '@s.whatsapp.net', jogo.b + '@s.whatsapp.net');
      linhas.push('━━━━━━━━━━━━━━━\n🏟️ *' + nomeTimeCamp(db, liga, jogo.a) + ' x ' + nomeTimeCamp(db, liga, jogo.b) + '*\n@' +
        jogo.a + ' e @' + jogo.b + ', confirmam? *sim* / *não*');
    }
    salvarDb(db);
    await sock.sendMessage(jid, { text: linhas.join('\n'), mentions }, { quoted: msg });
    return;
  }
  if (['participantes', 'lista', 'times', 'inscritos'].includes(sub)) {
    salvarDb(db);
    return responder(sock, jid, msg, '🏆 *' + liga.nome + '*\n👥 *Participantes (' + liga.participantes.length + ' times):*\n' +
      listaParticipantes(db, liga) +
      (liga.iniciado ? '\n\n📊 *TABELA*\n' + textoTabela(db, liga)
        : '\n\n⏳ Inscrições abertas! Entra com *$ligagrupo entrar*'));
  }
  if (sub === 'cancelar') {
    if (!(await mandaNaLiga())) return responder(sock, jid, msg, '⛔ Só *ADM do grupo* (ou quem criou a liga) pode cancelar!');
    delete db.ligas[jid]; salvarDb(db);
    return responder(sock, jid, msg, '🗑️ Liga *' + liga.nome + '* cancelada.');
  }
  // padrão: tabela / estado da liga
  let out = '🏆 *' + liga.nome + '* 🇧🇷\n📊 Pontos corridos: 3 pts vitória • 1 empate • 0 derrota • ' + liga.participantes.length + ' times';
  if (liga.encerrada && liga.campeao) out += '\n👑 *CAMPEÃO: ' + nomeTimeCamp(db, liga, liga.campeao) + '* 🏆';
  out += '\n👥 *Participantes (' + liga.participantes.length + '):*\n' + listaParticipantes(db, liga);
  if (!liga.iniciado) out += '\n⏳ Inscrições abertas! Entra com *$ligagrupo entrar*';
  else {
    out += '\n━━━━━━━━━━━━━━━\n📊 *TABELA*\n' + textoTabela(db, liga);
    const proximos = liga.jogos.filter(j => !j.jogado).slice(0, 6);
    if (proximos.length) out += '\n━━━━━━━━━━━━━━━\n📅 *PRÓXIMOS JOGOS*\n' + proximos.map(j =>
      '• ' + nomeTimeCamp(db, liga, j.a) + ' x ' + nomeTimeCamp(db, liga, j.b) + ' (rodada ' + j.rodada + ')').join('\n');
  }
  await responder(sock, jid, msg, out);
}

// ── Substituição: durante o jogo entra na parada; fora, troca já ─
async function cmdSubstituir(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const texto = (args || []).join(' ');
  const partes = texto.split(/\||>/).map(x => x.trim()).filter(Boolean);
  if (partes.length !== 2) return responder(sock, jid, msg,
    '🔄 *SUBSTITUIÇÃO*\nUse: *$substituir <quem sai> | <quem entra>*\nEx: $substituir Yuri Alberto | Endrick\n' +
    'Durante o *$jogar*, a troca acontece na próxima parada do jogo. Pode pedir mais de uma!');
  const [saiNome, entraNome] = partes;
  const db = lerDb(); const time = acharTime(db, idDoRemetente(msg, sock));
  if (!time) return responder(sock, jid, msg, '⚠️ Crie seu time primeiro: *$criartime <nome>*');
  garantirElenco(time);
  const sai = acharNoElenco(time, saiNome), entra = acharNoElenco(time, entraNome);
  if (!sai) return responder(sock, jid, msg, '🔎 ' + saiNome + ' não está no seu elenco. Veja: *$elenco*');
  if (!entra) return responder(sock, jid, msg, '🔎 ' + entraNome + ' não está no seu elenco. Veja: *$elenco*');
  if (sai.j.id === entra.j.id) return responder(sock, jid, msg, '😅 É o mesmo jogador!');
  if (sai.e.papel !== 'principal')
    return responder(sock, jid, msg, '⚠️ ' + sai.j.nome + ' não está no time principal (está como ' + nomePapel(sai.e.papel) + ').');
  if (entra.e.papel === 'principal')
    return responder(sock, jid, msg, '⚠️ ' + entra.j.nome + ' já está no time principal!');
  if (estaLesionado(time, entra.j.id))
    return responder(sock, jid, msg, '🏥 ' + entra.j.nome + ' está lesionado até ' + dataLesao(time, entra.j.id) + ', não pode entrar!');
  const partida = partidas.get(jid);
  if (partida && mesmoNumeroDigitos(digitosDe(partida.donoId), digitosDe(idDoRemetente(msg, sock)))) {
    partida.pendentes.push({ sai: sai.j.nome, entra: entra.j.nome });
    return responder(sock, jid, msg, '🔄 *Substituição pedida!* Sai ' + sai.j.nome + ', entra ' + entra.j.nome +
      ' — a troca acontece na próxima parada do jogo. ⏱️');
  }
  sai.e.papel = 'reserva'; entra.e.papel = 'principal';
  time.jogadores = time.elenco.map(e => e.id);
  salvarDb(db);
  await responder(sock, jid, msg, '🔄 *SUBSTITUIÇÃO FEITA!* Sai ' + sai.j.nome + ', entra ' +
    linhaJogador(entra.j) + ' no principal do *' + time.nome + '*.\n💪 Força: ' + forcaTime(time));
}
