// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const fs = require('fs');
const path = require('path');
function read(file, fallback) {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname,'..','database',file),'utf-8')); } catch(e){ return fallback; }
}
function write(file, data) {
  const dir = path.join(__dirname,'..','database');
  fs.mkdirSync(dir, { recursive: true }); // instalacao nova sem a pasta
  fs.writeFileSync(path.join(dir,file), JSON.stringify(data,null,2));
}
module.exports = { read, write };
