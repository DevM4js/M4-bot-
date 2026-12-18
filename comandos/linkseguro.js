// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $linkseguro <link>: analise rapida de sinais de golpe no link.
const { responder } = require('../utils/header');
const ENCURTADORES = ['bit.ly','tinyurl.com','is.gd','cutt.ly','rebrand.ly','shorturl.at','encurtador.dev','t.co','goo.gl','rb.gy','s.id'];
const TLD_RISCO = ['.xyz','.top','.click','.loan','.win','.bid','.stream','.gq','.ml','.cf','.tk','.work','.party','.review','.science','.trade','.webcam','.zip','.mov'];
const PALAVRAS = ['premio','gratis','ganhe','sorteio','pix-gratis','bonus','resgate','atualize-seu','verifique-sua-conta','login-seguro','banco-seguro','suporte-whatsapp','whatsapp-premium'];
module.exports = { name: 'linkseguro', aliases: ['linkconfiavel','linkgolpe'], description: 'Analisa sinais de golpe num link: $linkseguro <link>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  let url = (args[0] || '').trim();
  if (!url) { await responder(sock, jid, msg, '🛡️ Use: $linkseguro <link>\nEu analiso os sinais de golpe do link pra você.'); return; }
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  let u;
  try { u = new URL(url); } catch (e) { await responder(sock, jid, msg, '❌ Isso nem parece um link válido. Cuidado redobrado!'); return; }
  const host = u.hostname.toLowerCase();
  const sinais = [];
  let risco = 0;
  if (u.protocol !== 'https:') { sinais.push('🔓 Sem HTTPS (conexão sem cadeado)'); risco += 2; }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) { sinais.push('🔢 Endereço é só número (IP), site de verdade usa nome'); risco += 3; }
  if (ENCURTADORES.some((e) => host === e || host.endsWith('.' + e))) { sinais.push('🔗 Link encurtado: esconde o destino (usa $expandirlink)'); risco += 2; }
  if (TLD_RISCO.some((t) => host.endsWith(t))) { sinais.push('⚠️ Final de domínio muito usado em golpe (' + host.split('.').pop() + ')'); risco += 2; }
  if (host.includes('xn--')) { sinais.push('🎭 Domínio com caractere disfarçado (punycode)'); risco += 3; }
  if (url.includes('@')) { sinais.push('🎭 Tem @ no link, truque pra esconder o site real'); risco += 3; }
  if (host.split('.').length >= 5) { sinais.push('🧅 Muitos subdomínios, tentando imitar site famoso'); risco += 2; }
  if (/\d/.test(host.replace(/\.(com|net|org|br|io|app|dev|me|tv|gg|co)$/g, ''))) { sinais.push('🔢 Número no nome do site (ex: banc0, whats4pp)'); risco += 1; }
  const textoTodo = url.toLowerCase();
  const achadas = PALAVRAS.filter((p) => textoTodo.includes(p));
  if (achadas.length) { sinais.push('🎁 Palavra de isca no link: ' + achadas.join(', ')); risco += 2; }
  const veredito = risco >= 5 ? '🚨 *MUITO SUSPEITO!* Não clica e não coloca senha/dados.'
    : risco >= 3 ? '⚠️ *SUSPEITO.* Confere bem antes de clicar.'
    : risco >= 1 ? '👀 *Fica de olho.* Poucos sinais, mas confere o site.'
    : '✅ *Nenhum sinal óbvio de golpe.* Mesmo assim, confere se é o site oficial.';
  await responder(sock, jid, msg, '🛡️ *ANÁLISE DO LINK*\n━━━━━━━━━━━━━━━\n🌐 ' + host + '\n\n' + veredito + (sinais.length ? '\n\nSinais encontrados:\n' + sinais.join('\n') : '') + '\n━━━━━━━━━━━━━━━\nAnálise automática de sinais, não é garantia. Na dúvida, entra pelo app/site oficial digitando você mesmo.');
 } };
