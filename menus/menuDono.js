// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 👑 MENU DO DONO 』━━━╮

Só o dono do bot usa.

💰 *ALUGUEL DOS GRUPOS*
${p}addaluguel <dias> — liberar grupo
${p}delaluguel — tirar aluguel
${p}aluguel — ver aluguel

━━━━━━━━━━━━━━━

⚡ *NÍVEL E DINHEIRO*
${p}darnivel @pessoa <qtd> — dar patente (nível do bot)
${p}darnivelrpg @pessoa <qtd> — dar nível RPG
${p}tirarnivel @pessoa <qtd> — tirar nível
${p}dar @pessoa <valor> — dar moedas (sem limite, aceita 1kk)
${p}tirardinheiro @pessoa <valor> — tirar moedas

━━━━━━━━━━━━━━━

💎 *VIP*
${p}vipbot @pessoa — VIP em todos os grupos
${p}tirarvipbot @pessoa — tirar VIP geral
${p}vipgp @pessoa — VIP só neste grupo
${p}tirarvipgp @pessoa — tirar VIP do grupo
${p}addvip @pessoa — dar VIP geral
${p}tirarvip @pessoa — tirar VIP geral
${p}destravar18 on/off — +18 pra geral
${p}midia18 grupo/pv — onde vai a mídia +18

━━━━━━━━━━━━━━━

🛡️ *CONTROLE DOS GRUPOS*
${p}bloqueargrupo — bot mudo no grupo
${p}desbloqueargrupo — liberar grupo
${p}ban @pessoa — remover do grupo
${p}promover @pessoa — tornar ADM
${p}rebaixar @pessoa — tirar ADM
${p}antilink — anti-link do grupo

━━━━━━━━━━━━━━━

🤖 *CONFIGURAÇÃO DO BOT*
${p}adddono <numero> — adicionar dono
${p}setprefixo <novo> — mudar prefixo
${p}mudarnome <nome> — mudar nome do bot
${p}setprefixomsg <mensagem> — editar msg
${p}personalidade — jeito do bot falar
${p}ftmenu — foto do menu principal
${p}resetrank — zerar ranking XP
${p}gerarlid — gerar ID único
${p}apis — testar as APIs
${p}mudarapi — trocar URL de API

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
