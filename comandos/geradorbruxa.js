// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Morgana Lua Negra", "Hazel Caldeirão", "Sabrina Noite Eterna", "Agatha Raiz Amarga", "Lilith Véu Roxo", "Circe Erva Daninha", "Medeia Olho de Gato"];
const TITULOS=["da Floresta Sombria", "Guardiã do Caldeirão Ancestral", "a Que Sabe Todos os Segredos", "do Pântano das Almas"];
const PODERES=["poção do amor (funciona 50% das vezes)", "transformar gente em sapo", "voar em vassoura turbo", "ler o futuro nas cartas", "falar com os mortos"];
const FRAQUEZAS=["água benta", "sal grosso no caminho", "perde a vassoura toda semana", "alergia a gato preto (triste)"];
const ITENS=["caldeirão que nunca enferruja", "livro de feitiços com capa de couro", "bola de cristal com Wi-Fi", "chapéu pontudo reserva"];
const FRASES=["Abracadabra... ou era outra palavra?", "Cuidado com o que você deseja, querido.", "Meu caldeirão, minhas regras."];
const EXTRAS=["gato preto chamado Sombra", "coruja sábia", "sapo falante", "morcego de estimação", "aranha tecelã"];
module.exports={name:"geradorbruxa",aliases:["bruxa"],description:"Gera uma bruxa com poções e feitiços",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🧙‍♀️ *BRUXA*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🐈‍⬛ *Familiar*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
