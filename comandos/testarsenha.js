// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'testarsenha',aliases:[],description:'Testa a força de uma senha (sem mostrar ela)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const s=args.join(' ');
  if(!s){ await responder(sock,jid,msg,'🔐 *TESTAR SENHA*\n━━━━━━━━━━━━━━━\nMede a força da senha (ela NÃO é mostrada de volta).\n\n📌 Exemplo:\n$testarsenha MinhaSenha123!\n\n⚠️ Não teste sua senha real em grupo! Use no privado e com uma parecida.'); return; }
  let pontos=0; const dicas=[];
  if(s.length>=8) pontos++; else dicas.push('use pelo menos 8 caracteres (12+ é o ideal)');
  if(s.length>=12) pontos++;
  if(/[a-z]/.test(s)&&/[A-Z]/.test(s)) pontos++; else dicas.push('misture MAIÚSCULAS e minúsculas');
  if(/\d/.test(s)) pontos++; else dicas.push('adicione números');
  if(/[^a-zA-Z0-9]/.test(s)) pontos++; else dicas.push('adicione símbolos (!@#$%)');
  if(/(123|abc|senha|qwerty|111|000)/i.test(s)){ pontos=Math.max(0,pontos-2); dicas.push('evite sequências óbvias (123, abc...)'); }
  let pool=0; if(/[a-z]/.test(s))pool+=26; if(/[A-Z]/.test(s))pool+=26; if(/\d/.test(s))pool+=10; if(/[^a-zA-Z0-9]/.test(s))pool+=32;
  const bits=Math.round(s.length*Math.log2(pool||1));
  const nivel=['💀 Péssima','😬 Fraca','😐 Média','💪 Forte','🛡️ Muito forte','🏰 Fortaleza!'][Math.min(5,pontos)];
  const barra='█'.repeat(pontos)+'░'.repeat(5-pontos);
  await responder(sock,jid,msg,'🔐 *FORÇA DA SENHA*\n━━━━━━━━━━━━━━━\n'+barra+' '+nivel+'\n📏 Tamanho: '+s.length+' caracteres\n🧮 Entropia: ~'+bits+' bits'+(dicas.length?'\n\n💡 Pra melhorar:\n• '+dicas.join('\n• '):'\n\n✅ Senha bem construída! Não repita ela em outros sites.')); } };
