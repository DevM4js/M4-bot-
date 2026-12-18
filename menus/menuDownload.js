// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 📥 DOWNLOAD 』━━━╮

Música e vídeo direto no chat.

🎵 *MÚSICA E YOUTUBE*

${p}play
${p}playvideo
${p}mp3
${p}youtube
${p}spotify

━━━━━━━━━━━━━━━

📱 *REDES SOCIAIS*

${p}tiktok
${p}tiktokmp3
${p}instagram
${p}twitter

━━━━━━━━━━━━━━━

📁 *ARQUIVOS*

${p}gdrive
${p}mediafire

━━━━━━━━━━━━━━━

🌐 *QUALQUER SITE*

${p}baixar
${p}facebook
${p}kwai
${p}soundcloud
${p}wallpaper

━━━━━━━━━━━━━━━

⬇️ *BAIXAR DIRETO*

${p}baixaraudio
${p}baixarvideo
${p}capa
${p}infoalbum
${p}buscarmusica


━━━━━━━━━━━━━━━

🎸 *MÚSICA*

${p}cifra

━━━━━━━━━━━━━━━

📱 *MAIS REDES SOCIAIS*

${p}threads
${p}reddit
${p}twitch
${p}likee

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
