// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Teste do M4 BOT sem WhatsApp: carrega todos os comandos e roda os principais com um sock falso.
// Uso: npm test
const fs = require('fs');
const path = require('path');

async function main() {
  const dir = path.join(__dirname, 'comandos');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  const commands = new Map();
  const fails = [];
  for (const f of files) {
    try {
      const c = require(path.join(dir, f));
      if (c && c.name) {
        commands.set(c.name, c);
        if (c.aliases) for (const a of c.aliases) commands.set(a, c);
      }
    } catch (e) { fails.push(f + ': ' + e.message); }
  }
  console.log('Arquivos:', files.length, '| Comandos/aliases:', commands.size, '| Falhas de load:', fails.length);
  if (fails.length) console.log(fails.join('\n'));

  const sent = [];
  const sock = { sendMessage: async (jid, content) => { sent.push(content); return {}; } };
  const msg = { key: { remoteJid: '123@s.whatsapp.net', participant: '5511999999999@s.whatsapp.net' }, pushName: 'Teste', message: { conversation: 'x' } };

  const testNames = ['menu', 'ping', 'info', 'prefixo', 'dono', 'github', 'calc', 'dado', 'frase', 'hora'];
  let ok = 0, bad = 0;
  for (const name of testNames) {
    const cmd = commands.get(name);
    if (!cmd) { console.log(name, 'AUSENTE'); bad++; continue; }
    sent.length = 0;
    const args = name === 'calc' ? ['2+2'] : [];
    try {
      await Promise.race([
        cmd.run(sock, msg, args),
        new Promise((_, rej) => setTimeout(() => rej(new Error('travou 5s')), 5000))
      ]);
      console.log(name, 'OK');
      ok++;
    } catch (e) { console.log(name, 'ERRO:', e.message); bad++; }
  }
  console.log(`Resultado: ${ok} ok, ${bad} com erro, ${fails.length} falhas de load`);
  if (bad || fails.length) process.exit(1);
}
main();
