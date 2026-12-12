// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Proprio numero do bot usando o bot (1 celular so): o bot ignora
// mensagens fromMe, MENOS quando e um comando digitado pelo dono
// no proprio numero do bot. A regra e simples:
// - mensagem fromMe, comecando com o prefixo, e cujo ID NAO esta
//   em sentIds (nao foi o bot que mandou) = comando, em qualquer
//   chat: grupo, PV com outra pessoa ou conversa consigo mesmo.
// - a resposta do proprio bot tambem chega como fromMe
//   (emitOwnEvents:true), mas o ID dela esta em sentIds, entao
//   ela e ignorada e nao da loop.
// Antes o PV exigia que o chat fosse com o numero do dono/bot do
// .env, e com o .env sem numero (ou com placeholder) o dono nao
// conseguia usar o bot do proprio numero. Essa exigencia saiu:
// quem protege do loop sao os sentIds.
// XP continua nao sendo dado para mensagens proprias (index.js).
function digits(s){ return (s||'').replace(/[^0-9]/g,''); }
function isSelfTest(msg, body, prefix, ownerNumber, botNumber, sentIds){
  if(!msg||!msg.key||!msg.key.fromMe) return false;
  if(sentIds && msg.key.id && sentIds.has(msg.key.id)) return false;
  const texto=(body||'').trim();
  if(!texto.startsWith(prefix||'$')) return false;
  return true;
}
module.exports={isSelfTest, digits};
