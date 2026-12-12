// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 📥 DOWNLOAD 』━━━╮

Música e vídeo direto no chat.

🎵 *MÚSICA E YOUTUBE*
${p}play <música> — baixar música
${p}playvideo <música> — vídeo da música
${p}mp3 — áudio do YouTube
${p}youtube <link> — vídeo do YouTube
${p}spotify <música> — prévia da música

━━━━━━━━━━━━━━━

📱 *REDES SOCIAIS*
${p}tiktok <link> — vídeo do TikTok
${p}tiktokmp3 <link> — áudio do TikTok
${p}instagram <link> — vídeo do Instagram
${p}twitter <link> — vídeo do X

━━━━━━━━━━━━━━━

📁 *ARQUIVOS*
${p}gdrive <link> — link do Drive
${p}mediafire <link> — link do MediaFire

━━━━━━━━━━━━━━━

🌐 *QUALQUER SITE*
${p}baixar <link> — baixar de qualquer site
${p}facebook <link> — vídeo do Facebook
${p}kwai <link> — vídeo do Kwai
${p}soundcloud <link> — baixar música
${p}wallpaper [tema] — wallpaper HD/4K


━━━━━━━━━━━━━━━

⬇️ *BAIXAR DIRETO*
${p}baixaraudio — áudio de link
${p}baixarvideo — vídeo de link
${p}capa — capa do álbum
${p}infoalbum — info do álbum
${p}buscarmusica — buscar música

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
