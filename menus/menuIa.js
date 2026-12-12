// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🤖 MENU IA 』━━━╮

IA, voz e tradução.

🤖 *INTELIGÊNCIA ARTIFICIAL*
${p}ia <pergunta> — perguntar pra IA
${p}imagem <descrição> — IA gera foto
💡 Marcar o bot também pergunta pra IA.

━━━━━━━━━━━━━━━

🎙️ *VOZ, TRADUÇÃO E PESQUISA*
${p}audio <texto> — voz do Google
${p}tradutor <texto> — traduzir texto
${p}pesquisa <assunto> — pesquisar na web

━━━━━━━━━━━━━━━

✨ *IA CRIATIVA*
${p}iahistoria <tema> — IA cria história
${p}iacantada @pessoa — IA cria cantada
${p}iapiada — IA cria piada
${p}iacurriculo <profissão> — IA monta
${p}iabio — IA cria bio
${p}ianomebebe — nomes de bebê
${p}ianomepet — nomes de pet
${p}ianomeloja <tipo> — nomes pra loja
${p}iatatuagem — ideia de tatuagem
${p}iatreino — IA monta treino
${p}iadieta — IA monta dieta
${p}iaredacao <tema> — ajuda na redação
${p}iacodigo <dúvida> — IA explica código
${p}iagiria <gíria> — traduzir gíria


━━━━━━━━━━━━━━━

✨ *IA CRIATIVA 2*
${p}iapoema — IA cria poema
${p}iarap — IA cria rap
${p}iacarta — IA escreve carta
${p}iadesculpa — IA cria desculpa
${p}iaroteiro — IA monta roteiro
${p}ialegenda — legenda pra foto
${p}iahashtag — hashtags pra post
${p}iaapelido — apelidos engraçados
${p}iadesafio — desafio pro grupo
${p}iapergunta — pergunta pra conversar
${p}iafilosofia — reflexão profunda
${p}iamotivacao — motivação da IA
${p}iaprova — questões de prova
${p}iaresumo — resume texto
${p}iacorrecao — corrige português

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
