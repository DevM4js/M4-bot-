// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🌐 MENU GERAL 』━━━╮

Nível, figurinhas e suporte.

🤖 *O BOT*
${p}menu — menu principal
${p}ping — status completo do bot
${p}info — info do bot
${p}prefixo — ver prefixo
${p}dono — contato do dono
${p}github — GitHub do dono
${p}premium — ver seu VIP
${p}aluguel — ver aluguel

━━━━━━━━━━━━━━━

🎨 *FIGURINHAS*
${p}s — virar figurinha
${p}figaudio — figurinha com som
${p}figaleatoria — figurinha aleatória
${p}brat <texto> — figurinha brat
${p}emojimix — misturar 2 emojis
${p}ttp <texto> — texto vira figurinha
${p}take — figurinha com seu nome
${p}rename — figurinha com seu nome

━━━━━━━━━━━━━━━

👥 *PESSOAS E GRUPO*
${p}avatar @pessoa — foto de perfil
${p}infogrupo — info do grupo
${p}listadm — ADMs do grupo

━━━━━━━━━━━━━━━

🎖️ *NÍVEL E RANKINGS*
${p}nivel — nível e XP
${p}meustatus — como o bot te enxerga
${p}topnivel — ranking de XP
${p}rankativo — ranking de atividade
${p}rankgold — ranking dos ricos

━━━━━━━━━━━━━━━

📩 *FALE COM O DONO*
${p}indicacao <ideia> — sugerir comando
${p}bug — relatar bug

━━━━━━━━━━━━━━━

🔥 *NOVIDADES*
${p}radio — rádios online
${p}podcast <tema> — podcast aleatório
${p}noticiahoje — notícias de hoje
${p}noticiafutebol — notícias de futebol
${p}compatibilidade — % do casal
${p}nomesignificado — significado do nome
${p}numerologia — sua numerologia
${p}pedranascimento — pedra do mês
${p}filmehoje — filme pra hoje
${p}seriehoje — série pra hoje
${p}receitabolo — receita de bolo
${p}receitapizza — receita de pizza
${p}signoamor <signo> — previsão amorosa


━━━━━━━━━━━━━━━

🌟 *FRASES E DICAS*
${p}frasedodia — frase do dia
${p}versiculo — versículo
${p}oracao — oração
${p}fraseamor — frase de amor
${p}frasemotivacional — frase motivacional
${p}contagemregressiva — dias até a data
${p}dicaestudo — dica de estudo
${p}dicadinheiro — dica de dinheiro
${p}dicacelular — dica de celular
${p}fatobrasil — fato do Brasil
${p}fatomundo — fato do mundo
${p}proverbio — provérbio
${p}citacao — citação famosa
${p}reflexao — reflexão
${p}mensagempositiva — mensagem positiva

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
