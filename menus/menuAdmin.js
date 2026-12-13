// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🛡️ MENU ADM 』━━━╮

Só administradores do grupo.

👥 *MEMBROS*
${p}ban @pessoa — remover do grupo
${p}bam @pessoa — ban de brincadeira
${p}promover @pessoa — tornar ADM
${p}rebaixar @pessoa — tirar ADM
${p}adv @pessoa — dar advertência
${p}rmadv @pessoa — tirar advertências
${p}listadv — lista de advertências
${p}denuncias — ver denúncias

━━━━━━━━━━━━━━━

🔇 *CONTROLE DO GRUPO*
${p}mute — silenciar grupo
${p}desmute — liberar grupo
${p}mute1 @pessoa — apaga tudo que ela mandar
${p}unmute1 @pessoa — tirar o mute1
${p}mute2 @pessoa — mandou mensagem, é banido
${p}unmute2 @pessoa — tirar o mute2
${p}mutados — lista de mutados
${p}del — apagar mensagem
${p}hidetag — marcar todos escondido
${p}citar <texto> — citar marcando todos
${p}linkgp — link do grupo
${p}nomegp <nome> — mudar nome do grupo
${p}descgrupo <texto> — mudar descrição
${p}fotogrupo — mudar foto do grupo
${p}grupo — info do grupo

━━━━━━━━━━━━━━━

🚫 *ANTI-LINK*
${p}antilink — anti-link do grupo

━━━━━━━━━━━━━━━

🌊 *ANTI-FLOOD E ANTI-PALAVRA*
${p}antiflood — anti-flood
${p}antipalavra — palavras proibidas

━━━━━━━━━━━━━━━

📜 *REGRAS DO GRUPO*
${p}regras — regras do grupo
${p}addregra <regra> — adicionar regra
${p}delregra <número> — remover regra

━━━━━━━━━━━━━━━

👋 *MENSAGEM DE BEM-VINDO*
${p}bemvindo — boas-vindas (ADM)
${p}ftbv — foto/GIF do bem-vindo (ADM)

━━━━━━━━━━━━━━━

🚪 *MENSAGEM DE SAÍDA*
${p}saida — mensagem de saída (ADM)
${p}ftback — foto/GIF da saída (ADM)

━━━━━━━━━━━━━━━

📢 *AVISOS E INATIVOS*
${p}avisogrupo <texto> — aviso pra todos
${p}marcartodosfoto — marcar todos com foto
${p}marcarinativos — marcar inativos
${p}limparinativos — remover inativos
${p}antifakefoto — anti perfil sem foto

━━━━━━━━━━━━━━━

👑 *DONO E LINKS*
${p}criargrupo <nome> — bot cria grupo
${p}sairgrupo — bot sai do grupo
${p}linknovo — link novo do grupo
${p}revogarlink — revogar link
${p}promovertempo @pessoa — ADM temporário
${p}rebaixartempo @pessoa — tirar ADM


━━━━━━━━━━━━━━━

🛡️ *CONTROLE DO GRUPO*
${p}slowmode — modo lento
${p}soadm on/off — bot livre só pra ADM
${p}fechargrupo — fechar o grupo
${p}abrirgrupo — abrir o grupo
${p}avisoadm — avisar os ADMs

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
