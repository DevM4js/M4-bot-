// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'saudacoesmundiais',aliases:[],description:'Como dizer olá em vários idiomas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌍 *OLÁ PELO MUNDO*\n\n🇬🇧 Inglês: Hello\n🇪🇸 Espanhol: Hola\n🇫🇷 Francês: Bonjour\n🇮🇹 Italiano: Ciao\n🇩🇪 Alemão: Hallo\n🇯🇵 Japonês: Konnichiwa (こんにちは)\n🇰🇷 Coreano: Annyeonghaseyo (안녕하세요)\n🇨🇳 Chinês: Nǐ hǎo (你好)\n🇷🇺 Russo: Privet (Привет)\n🇸🇦 Árabe: Marhaba (مرحبا)\n🇮🇳 Hindi: Namaste (नमस्ते)\n🇳🇱 Holandês: Hallo\n🇸🇪 Sueco: Hej\n🇹🇷 Turco: Merhaba\n🇬🇷 Grego: Geia sou (Γεια σου)');
 } };
