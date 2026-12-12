// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 ⚔️ MENU RPG 』━━━╮

Pra começar: ${p}criarconta

👤 *SEU PERFIL*
${p}criarconta — criar conta RPG
${p}perfil @pessoa — foto, mensagens e dias no grupo
${p}statusrpg — perfil RPG completo
${p}saldo — carteira (roubável) e conta (protegida)
${p}inventario — seus itens
${p}conquistas — suas conquistas
${p}nivel — patente (nível do bot, por mensagens)
${p}rank — top jogadores

━━━━━━━━━━━━━━━

💰 *GANHAR MOEDAS*
${p}trabalhar — trabalhar por moedas
${p}diario — recompensa diária
${p}minerar — minerar minérios com picareta
${p}mercador — vender minérios por moedas
${p}pescar — pescar moedas
${p}colher — colher plantas/ervas pro mercador
${p}missoes — missões diárias com recompensa
${p}cacar — caçar moedas
${p}coletar — coletar moedas
${p}treinar — treinar e ganhar XP

━━━━━━━━━━━━━━━

🛒 *LOJA, BANCO E TRANSFERÊNCIAS*
${p}loja — armas, armaduras, acessórios e poções
${p}comprar <item> — comprar item
${p}equipar <nome> — equipar pelo nome (ex: bota de ouro)
${p}equipamentos — seus equipamentos e poder
${p}forjar — forjar com minérios
${p}encantar <item> — encantar equipamento
${p}reparar <item> — reparar item gasto
${p}usar <item> — usar poção/elixir (efeito na luta)
${p}inventario — seus itens equipados
${p}vender <item> — vender item
${p}depositar <valor> — carteira → conta (protege do roubo)
${p}sacar <valor> — conta → carteira
${p}pix @pessoa — transferir moedas
${p}doar @pessoa — doar moedas
${p}presente @pessoa — presentear moedas

━━━━━━━━━━━━━━━

🛡️ *CLASSE E PROFISSÃO*
${p}classe — escolher classe
${p}habilidade — habilidade especial
${p}emprego — escolher emprego

━━━━━━━━━━━━━━━

🗺️ *AVENTURA*
${p}explorar — explorar o mundo
${p}masmorra — entrar na masmorra
${p}boss — lutar com chefão (moedas+XP)
${p}bossrpg — chefões: HP, recompensa e nível ideal
${p}curar — curar seu HP
${p}prestigio — prestígio no nível RPG 30
${p}bau — abrir baú
${p}tesouro — caça ao tesouro
${p}missoes — missões diárias

━━━━━━━━━━━━━━━

⚔️ *COMBATE E CRIME*
${p}lutar @pessoa — luta de anime
${p}duelo @pessoa — duelo valendo moedas
${p}roubar @pessoa — roubar a carteira (5 min de espera)
${p}crime — cometer crime
${p}torneio — entrar no torneio

━━━━━━━━━━━━━━━

🎰 *CASSINO E INVESTIMENTO*
${p}apostar <valor> — apostar moedas
${p}slots — caça-níquel
${p}blackjack — 21 contra o bot
${p}loteria — sorteio de números
${p}investir — investir moedas

━━━━━━━━━━━━━━━

🍳 *COZINHAR E CRIAR ITENS*
${p}cozinhar — cozinhar comida
${p}craftar — criar item

━━━━━━━━━━━━━━━

🏰 *CLÃS*
${p}clan — seu clã

━━━━━━━━━━━━━━━

❤️ *SOCIAL E PETS*
${p}casar @pessoa — casar no jogo
${p}namorar @pessoa — namorar no jogo
${p}divorciar — se separar
${p}rep — reputação
${p}toprep — ranking de reputação
${p}pets — seus pets
${p}adotar — adotar pet
${p}alimentar <numero> — alimentar pet

━━━━━━━━━━━━━━━

🛡️ *OUTROS*
${p}denunciar @pessoa — denunciar pros ADMs

━━━━━━━━━━━━━━━

🐾 *PETS E EMPRESA*
${p}lojapet — loja de pets
${p}venderpet <número> — vender pet
${p}trocarpet @pessoa — trocar pet
${p}empreender <nome> — abrir empresa
${p}empresa — sua empresa
${p}contratar — contratar funcionário
${p}salario — receber salário
${p}aposentar — se aposentar

━━━━━━━━━━━━━━━

🚜 *FAZENDA E EVENTOS*
${p}comprarterreno — comprar terreno
${p}comprarfazenda — comprar fazenda
${p}plantar — plantar na fazenda
${p}colher — colher plantação
${p}vendercolheita — vender colheita
${p}loteriadiaria — loteria do dia
${p}rifa — rifa do grupo
${p}leilao — leilão do grupo
${p}apostarcorrida — corrida de cavalos


━━━━━━━━━━━━━━━

🆕 *AVENTURA NOVA*
${p}garimpar — garimpar ouro
${p}lenhar — cortar madeira
${p}pescaria — pescar no lago
${p}cacada — caçar na floresta
${p}ferreiro — trabalhar na forja
${p}alquimia — misturar poções
${p}pocao — comprar/usar poção
${p}forjaritem — forjar item simples
${p}mapa — mapa do reino
${p}reino — seu reino
${p}castelo — seu castelo
${p}exercito — seu exército
${p}dragao — seu dragão
${p}montaria — sua montaria

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
