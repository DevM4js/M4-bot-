// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Comandos novos (parte 2): download generico, admin/grupo e
// economia/RPG. Download usa yt-dlp (utils/youtube.js); economia
// usa as moedas/pets do utils/rpg.js.
const axios = require('axios');
const vida = require('./vida');
const rpg = require('./rpg');
const db = require('./db');
const grupo = require('./grupo');
const atividade = require('./atividade');
const { responder } = require('./header');
const { baixarGenerico, infoMidia, fmtDuracao } = require('./youtube');
const { acompanharDownload, textoErroDownload } = require('./downloadAviso');

const SEP = vida.SEP;
const sorteia = vida.sorteia;
const { idDoRemetente } = require('./identidade');
function jid(msg) { return msg.key.remoteJid; }
// Remetente resolvido (telefone/LID, nunca o JID do grupo):
// o participant cru quebrava a conta RPG de quem criou a conta.
function remetente(msg, sock) { return idDoRemetente(msg, sock) || msg.key.remoteJid; }
function nome(msg) { return msg.pushName || 'amigo(a)'; }
function mencionados(msg) {
  const ctx = msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo;
  return (ctx && ctx.mentionedJid) || [];
}
function numeroDe(id) { return grupo.digitos(id); }
async function dizer(sock, msg, texto, mentions) {
  if (mentions && mentions.length) return sock.sendMessage(jid(msg), { text: texto, mentions }, { quoted: msg });
  return responder(sock, jid(msg), msg, texto);
}
function conta(msg, sock) { return rpg.resolverConta(msg, sock).u; }
async function semConta(sock, msg) {
  await dizer(sock, msg, sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄']));
}
// Guard de ADM: grupo + (admin ou dono). Devolve true se pode seguir.
async function soAdmin(sock, msg, precisaBotAdmin) {
  if (!jid(msg).endsWith('@g.us')) { await dizer(sock, msg, 'Use dentro de um grupo. 👥'); return false; }
  const eu = remetente(msg, sock);
  if (!grupo.ehDono(msg, sock) && !(await grupo.ehAdmin(sock, jid(msg), eu))) {
    await dizer(sock, msg, '🔒 Só ADM do grupo (ou o dono) pode usar esse comando 🛡️'); return false;
  }
  if (precisaBotAdmin && !(await grupo.botEhAdmin(sock, jid(msg)))) {
    await dizer(sock, msg, 'Preciso ser ADM do grupo pra fazer isso. Me promove aí! 🙏'); return false;
  }
  return true;
}
async function soDono(sock, msg) {
  if (!grupo.ehDono(msg, sock)) { await dizer(sock, msg, '🔒 Esse comando é só do dono do bot 👑'); return false; }
  return true;
}

// ---------- DOWNLOAD ----------
async function baixar(sock, msg, args, rotulo, opcoes = {}) {
  const url = (args || []).find((a) => /^https?:\/\//i.test(a));
  const site = rotulo || 'esse site';
  if (!url) {
    await dizer(sock, msg, `Me manda o link que eu baixo! 📥\n${SEP}\nExemplo: $baixar <link>\nFunciona com Facebook, Kwai, SoundCloud, Instagram, TikTok, X e vários outros sites.`);
    return;
  }
  await dizer(sock, msg, sorteia([
    `Baixando de ${site} pra você... segura aí! 📥⏳`,
    `Aguarde um instante, tô pegando esse arquivo... 🎬`,
    `Já vou buscar! Só um segundinho... ⏳✨`,
  ]));
  const aviso = acompanharDownload(sock, msg);
  // Dados do link em paralelo com o download (legenda bonita).
  // opcoes.semInfo: não bate no site duas vezes ao mesmo tempo
  // (Instagram derruba/segura quando recebe duas aberturas juntas).
  const [r, info] = await Promise.all([
    baixarGenerico(url, { ...opcoes, ...aviso.opcoes }).catch(() => null),
    opcoes.semInfo ? Promise.resolve(null) : infoMidia(url).catch(() => null),
  ]);
  aviso.encerrar();
  if (!r) {
    await dizer(sock, msg, vida.erro(textoErroDownload(aviso.motivo())));
    return;
  }
  const titulo = (info && info.titulo) || '';
  const dur = fmtDuracao((info && info.duracao) || r.segundos);
  const autor = (info && info.autor) || '';
  try {
    if (r.tipo === 'audio') {
      const nomeArq = (titulo || 'm4bot').replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
      await sock.sendMessage(jid(msg), { audio: r.buf, mimetype: r.mimetype || 'audio/mp4', fileName: `${nomeArq}.${r.ext || 'm4a'}`, seconds: Math.max(1, Math.round(r.segundos || 1)) }, { quoted: msg });
      if (titulo) await dizer(sock, msg, `🎵 *${titulo}*${autor ? `\n🎤 ${autor}` : ''}${dur ? `\n⏱️ Duração: ${dur}` : ''}\n${SEP}\n📥 Baixado pelo M4 BOT!`);
    } else {
      const legenda = [
        titulo ? `🎬 *${titulo.slice(0, 200)}*` : '📥 Baixado pelo M4 BOT!',
        autor ? `👤 ${autor}` : '',
        dur ? `⏱️ Duração: ${dur}` : '',
        SEP,
        vida.agradecimentoMusica(),
      ].filter(Boolean).join('\n');
      await sock.sendMessage(jid(msg), { video: r.buf, mimetype: 'video/mp4', caption: legenda }, { quoted: msg });
    }
  } catch (e) {
    await dizer(sock, msg, vida.erro('enviar o arquivo baixado. Tenta de novo daqui a pouco.'));
  }
}
async function wallpaper(sock, msg, args) {
  const termo = (args || []).join(' ').trim();
  await dizer(sock, msg, sorteia(['Procurando um wallpaper lindão em alta qualidade... 🖼️✨', 'Aguarde um instante, tô escolhendo a foto perfeita... 📸']));
  try {
    const q = termo ? `&q=${encodeURIComponent(termo)}` : '';
    const r = await axios.get(`https://wallhaven.cc/api/v1/search?sorting=random&purity=100&atleast=1920x1080${q}`, { timeout: 15000 });
    const lista = (r.data && r.data.data) || [];
    const w = lista[Math.floor(Math.random() * lista.length)];
    if (w && w.path) {
      await sock.sendMessage(jid(msg), { image: { url: w.path }, caption: `🖼️ *Wallpaper ${w.resolution || 'HD'}*\n${SEP}\nQuer outro? Manda $wallpaper de novo${termo ? '' : ' ou $wallpaper <tema>'}.` }, { quoted: msg });
      return;
    }
    throw new Error('vazio');
  } catch (e) {
    try {
      await sock.sendMessage(jid(msg), { image: { url: 'https://picsum.photos/1920/1080' }, caption: `🖼️ *Wallpaper HD*\n${SEP}\nQuer outro? Manda $wallpaper de novo.` }, { quoted: msg });
    } catch (e2) {
      await dizer(sock, msg, vida.erro('buscar wallpaper agora. Tenta de novo daqui a pouco.'));
    }
  }
}

// ---------- ADMIN / GRUPO ----------
async function avisogrupo(sock, msg, args) {
  if (!(await soAdmin(sock, msg))) return;
  const texto = (args || []).join(' ').trim();
  if (!texto) { await dizer(sock, msg, 'Use: $avisogrupo <texto do aviso> 📢'); return; }
  const meta = await grupo.metadata(sock, jid(msg));
  const mentions = meta ? meta.participants.map((p) => p.id) : [];
  await dizer(sock, msg, `📢 *AVISO DO GRUPO*\n${SEP}\n${texto}\n${SEP}\n— ${nome(msg)}`, mentions);
}
async function marcartodosfoto(sock, msg, args) {
  if (!(await soAdmin(sock, msg))) return;
  const meta = await grupo.metadata(sock, jid(msg));
  const mentions = meta ? meta.participants.map((p) => p.id) : [];
  const texto = (args || []).join(' ').trim() || 'Atenção, pessoal! 📣';
  let foto = null;
  try { foto = await sock.profilePictureUrl(jid(msg), 'image'); } catch (e) {}
  if (foto) {
    await sock.sendMessage(jid(msg), { image: { url: foto }, caption: `📣 ${texto}`, mentions }, { quoted: msg });
  } else {
    await dizer(sock, msg, `📣 ${texto}`, mentions);
  }
}
async function listaInativos(sock, msg, dias) {
  const meta = await grupo.metadata(sock, jid(msg));
  if (!meta) return null;
  const limite = Date.now() - dias * 86400000;
  const botId = sock.user && sock.user.id;
  return meta.participants.filter((p) => {
    if (p.admin) return false;
    if (botId && numeroDe(p.id) === numeroDe(botId)) return false;
    return atividade.ultimoVisto(jid(msg), p.id) < limite;
  });
}
function diasArg(args, padrao) {
  const n = parseInt((args || []).find((a) => /^\d+$/.test(a)), 10);
  return n > 0 && n <= 365 ? n : padrao;
}
async function marcarinativos(sock, msg, args) {
  if (!(await soAdmin(sock, msg))) return;
  const dias = diasArg(args, 7);
  const inativos = await listaInativos(sock, msg, dias);
  if (!inativos) { await dizer(sock, msg, vida.erro('ver os membros do grupo agora.')); return; }
  if (!inativos.length) { await dizer(sock, msg, `🎉 Ninguém inativo há ${dias} dias! Grupo movimentado! 🔥`); return; }
  const linhas = inativos.map((p) => {
    const visto = atividade.ultimoVisto(jid(msg), p.id);
    const quando = visto ? `última msg há ${Math.floor((Date.now() - visto) / 86400000)} dia(s)` : 'sem registro desde que o rastreio começou';
    return `• @${numeroDe(p.id)} — ${quando}`;
  });
  await dizer(sock, msg, `😴 *INATIVOS (há ${dias}+ dias)*\n${SEP}\n${linhas.join('\n')}\n${SEP}\nBora participar, galera! 💬`, inativos.map((p) => p.id));
}
async function limparinativos(sock, msg, args) {
  if (!(await soAdmin(sock, msg, true))) return;
  const dias = diasArg(args, 30);
  const inativos = await listaInativos(sock, msg, dias);
  if (!inativos) { await dizer(sock, msg, vida.erro('ver os membros do grupo agora.')); return; }
  if (!inativos.length) { await dizer(sock, msg, `🎉 Ninguém inativo há ${dias} dias. Nada pra limpar!`); return; }
  const confirmar = (args || []).some((a) => a.toLowerCase() === 'confirmar');
  if (!confirmar) {
    const linhas = inativos.map((p) => `• @${numeroDe(p.id)}`);
    await dizer(sock, msg, `⚠️ *LIMPEZA DE INATIVOS*\n${SEP}\nEssas ${inativos.length} pessoa(s) estão inativas há ${dias}+ dias:\n${linhas.join('\n')}\n${SEP}\nPra remover de verdade, manda:\n$limparinativos ${dias} confirmar`, inativos.map((p) => p.id));
    return;
  }
  try {
    await sock.groupParticipantsUpdate(jid(msg), inativos.map((p) => p.id), 'remove');
    grupo.limparCache();
    await dizer(sock, msg, `🧹 Pronto! Removi ${inativos.length} inativo(s) do grupo. Grupo limpinho! ✨`);
  } catch (e) {
    await dizer(sock, msg, vida.erro('remover os inativos. Confere se eu sou ADM do grupo.'));
  }
}
async function criargrupo(sock, msg, args) {
  if (!(await soDono(sock, msg))) return;
  const nomeGrupo = (args || []).join(' ').trim();
  if (!nomeGrupo) { await dizer(sock, msg, 'Use: $criargrupo <nome do grupo> 👥'); return; }
  try {
    const g = await sock.groupCreate(nomeGrupo, [remetente(msg, sock)]);
    await dizer(sock, msg, `🎉 Grupo *${nomeGrupo}* criado!\n${SEP}\nID: ${g.id}\nTe coloquei nele. Bora movimentar! 🔥`);
  } catch (e) {
    await dizer(sock, msg, vida.erro('criar o grupo agora. Tenta de novo daqui a pouco.'));
  }
}
async function sairgrupo(sock, msg) {
  if (!(await soDono(sock, msg))) return;
  if (!jid(msg).endsWith('@g.us')) { await dizer(sock, msg, 'Use dentro do grupo que eu devo sair. 👥'); return; }
  await dizer(sock, msg, 'Tô saindo do grupo, dono. Até mais! 👋');
  try { await sock.groupLeave(jid(msg)); } catch (e) {}
}
async function revogarlink(sock, msg) {
  if (!(await soAdmin(sock, msg, true))) return;
  try {
    const codigo = await sock.groupRevokeInvite(jid(msg));
    await dizer(sock, msg, `🔗 Link antigo revogado!\n${SEP}\nNovo link: https://chat.whatsapp.com/${codigo}`);
  } catch (e) {
    await dizer(sock, msg, vida.erro('revogar o link. Confere se eu sou ADM do grupo.'));
  }
}
async function linknovo(sock, msg) {
  if (!(await soAdmin(sock, msg, true))) return;
  try {
    const codigo = await sock.groupInviteCode(jid(msg));
    await dizer(sock, msg, `🔗 *Link do grupo*\n${SEP}\nhttps://chat.whatsapp.com/${codigo}`);
  } catch (e) {
    await dizer(sock, msg, vida.erro('pegar o link do grupo. Confere se eu sou ADM.'));
  }
}
async function antifakefoto(sock, msg, args) {
  if (!(await soAdmin(sock, msg))) return;
  const sub = ((args || [])[0] || '').toLowerCase();
  if (sub === 'on') {
    atividade.setAntifake(jid(msg), true);
    await dizer(sock, msg, '🛡️ Anti-fake-foto LIGADO!\nQuem entrar sem foto de perfil vai ser avisado e removido (preciso ser ADM pra remover).');
  } else if (sub === 'off') {
    atividade.setAntifake(jid(msg), false);
    await dizer(sock, msg, 'Anti-fake-foto DESLIGADO. ❌');
  } else {
    await dizer(sock, msg, `🛡️ *Anti-fake-foto:* ${atividade.antifakeLigado(jid(msg)) ? 'LIGADO ✅' : 'DESLIGADO ❌'}\nUse: $antifakefoto on/off`);
  }
}
function minutosArg(args) {
  const n = parseInt((args || []).find((a) => /^\d+$/.test(a)), 10);
  return n > 0 && n <= 1440 ? n : 0;
}
async function promovertempo(sock, msg, args) {
  if (!(await soAdmin(sock, msg, true))) return;
  const alvo = mencionados(msg)[0];
  const minutos = minutosArg(args);
  if (!alvo || !minutos) { await dizer(sock, msg, 'Use: $promovertempo @pessoa <minutos>\nExemplo: $promovertempo @pessoa 30'); return; }
  try {
    await sock.groupParticipantsUpdate(jid(msg), [alvo], 'promote');
    grupo.limparCache();
    await dizer(sock, msg, `👑 @${numeroDe(alvo)} virou ADM por ${minutos} minuto(s)!\n${SEP}\n⚠️ Se o bot reiniciar, o tempo se perde e o ADM fica.`, [alvo]);
    const timer = setTimeout(async () => {
      try {
        await sock.groupParticipantsUpdate(jid(msg), [alvo], 'demote');
        grupo.limparCache();
        await sock.sendMessage(jid(msg), { text: `⏰ Acabou o tempo de ADM de @${numeroDe(alvo)}. Valeu pela ajuda! 🙏`, mentions: [alvo] });
      } catch (e) {}
    }, minutos * 60000);
    if (timer.unref) timer.unref();
  } catch (e) {
    await dizer(sock, msg, vida.erro('promover a pessoa. Confere se eu sou ADM do grupo.'));
  }
}
async function rebaixartempo(sock, msg, args) {
  if (!(await soAdmin(sock, msg, true))) return;
  const alvo = mencionados(msg)[0];
  const minutos = minutosArg(args);
  if (!alvo || !minutos) { await dizer(sock, msg, 'Use: $rebaixartempo @pessoa <minutos>\nExemplo: $rebaixartempo @pessoa 30'); return; }
  try {
    await sock.groupParticipantsUpdate(jid(msg), [alvo], 'demote');
    grupo.limparCache();
    await dizer(sock, msg, `⬇️ @${numeroDe(alvo)} perdeu o ADM por ${minutos} minuto(s).\n${SEP}\n⚠️ Se o bot reiniciar, o tempo se perde e o ADM não volta sozinho.`, [alvo]);
    const timer = setTimeout(async () => {
      try {
        await sock.groupParticipantsUpdate(jid(msg), [alvo], 'promote');
        grupo.limparCache();
        await sock.sendMessage(jid(msg), { text: `👑 @${numeroDe(alvo)} voltou a ser ADM!`, mentions: [alvo] });
      } catch (e) {}
    }, minutos * 60000);
    if (timer.unref) timer.unref();
  } catch (e) {
    await dizer(sock, msg, vida.erro('rebaixar a pessoa. Confere se eu sou ADM do grupo.'));
  }
}

// ---------- ECONOMIA / RPG ----------
const TIPOS_PET = { cachorro: '🐶', gato: '🐱', lobo: '🐺', dragao: '🐉', fenix: '🔥' };
async function venderpet(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const pets = u.pets || [];
  const n = parseInt((args || [])[0], 10);
  if (!pets.length) { await dizer(sock, msg, 'Você não tem pets pra vender. 🐾\nAdota um com $adotar <tipo> [nome]'); return; }
  if (!n || n < 1 || n > pets.length) {
    await dizer(sock, msg, `Use: $venderpet <número>\n${SEP}\n${pets.map((p, i) => `${i + 1}. ${p.nome} (${p.tipo})`).join('\n')}`);
    return;
  }
  const pet = pets.splice(n - 1, 1)[0];
  u.pets = pets; u.moedas += 60; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `💰 Você vendeu *${pet.nome}* (${pet.tipo}) por 60 moedas.\nSaldo: ${u.moedas} moedas.`);
}
async function trocarpet(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const alvo = mencionados(msg)[0];
  const nums = (args || []).filter((a) => /^\d+$/.test(a)).map((a) => parseInt(a, 10));
  if (!alvo || nums.length < 2) { await dizer(sock, msg, 'Use: $trocarpet @pessoa <meu pet nº> <pet dela nº>\nExemplo: $trocarpet @pessoa 1 2\nVê os números com $pets'); return; }
  const outro = rpg.get(alvo);
  if (!outro) { await dizer(sock, msg, 'Essa pessoa não tem conta no RPG ainda. 😅'); return; }
  const meus = u.pets || []; const dela = outro.pets || [];
  const a = meus[nums[0] - 1]; const b = dela[nums[1] - 1];
  if (!a || !b) { await dizer(sock, msg, 'Número de pet inválido. Confere com $pets. 🐾'); return; }
  meus[nums[0] - 1] = b; dela[nums[1] - 1] = a;
  u.pets = meus; outro.pets = dela;
  rpg.save(remetente(msg, sock), u); rpg.save(alvo, outro);
  await dizer(sock, msg, `🔄 *TROCA DE PETS FEITA!*\n${SEP}\nVocê deu *${a.nome}* e recebeu *${b.nome}* de @${numeroDe(alvo)}. 🐾`, [alvo]);
}
async function lojapet(sock, msg) {
  const u = conta(msg, sock);
  const linhas = Object.entries(TIPOS_PET).map(([tipo, emoji]) => `${emoji} *${tipo}* — 100 moedas`);
  await dizer(sock, msg, `🐾 *LOJA DE PETS*\n${SEP}\n${linhas.join('\n')}\n${SEP}\nComprar: $adotar <tipo> [nome]\nVender: $venderpet <número> (ganha 60)\n${u ? `💰 Seu saldo: ${u.moedas} moedas.` : 'Cria sua conta com $criarconta pra comprar.'}`);
}
async function empreender(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (u.empresa) { await dizer(sock, msg, `Você já tem a empresa *${u.empresa.nome}*! 🏢\nVê ela com $empresa`); return; }
  const nomeEmpresa = (args || []).join(' ').trim();
  if (!nomeEmpresa) { await dizer(sock, msg, 'Use: $empreender <nome da empresa>\nCusta 500 moedas. Exemplo: $empreender M4 Tech'); return; }
  if (u.moedas < 500) { await dizer(sock, msg, `Abrir empresa custa 500 moedas e você tem ${u.moedas}. 💸\nTrabalha mais um pouco com $trabalhar!`); return; }
  u.moedas -= 500;
  u.empresa = { nome: nomeEmpresa, nivel: 1, funcionarios: 0, ultimoSalario: 0 };
  rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🏢 *${nomeEmpresa}* aberta com sucesso! 🎉\n${SEP}\nContrata gente com $contratar e recebe com $salario.\n💰 Saldo: ${u.moedas} moedas.`);
}
async function empresa(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (!u.empresa) { await dizer(sock, msg, 'Você ainda não tem empresa. 🏢\nAbre uma com $empreender <nome> (500 moedas)'); return; }
  const e = u.empresa;
  const salario = 100 + e.funcionarios * 30 + e.nivel * 50;
  await dizer(sock, msg, `🏢 *${e.nome}*\n${SEP}\n⭐ Nível: ${e.nivel}\n👥 Funcionários: ${e.funcionarios}/10\n💰 Salário por coleta: ${salario} moedas (a cada 6h)\n${SEP}\n$contratar — contrata funcionário (200 moedas)\n$salario — recebe o salário`);
}
async function contratar(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (!u.empresa) { await dizer(sock, msg, 'Você precisa de uma empresa primeiro: $empreender <nome> 🏢'); return; }
  if (u.empresa.funcionarios >= 10) { await dizer(sock, msg, 'Sua empresa já tem 10 funcionários, lotou! 👥'); return; }
  if (u.moedas < 200) { await dizer(sock, msg, `Contratar custa 200 moedas e você tem ${u.moedas}. 💸`); return; }
  u.moedas -= 200; u.empresa.funcionarios++;
  if (u.empresa.funcionarios % 5 === 0) u.empresa.nivel++;
  rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🤝 Funcionário contratado pra *${u.empresa.nome}*!\nAgora são ${u.empresa.funcionarios} funcionário(s), nível ${u.empresa.nivel}.\n💰 Saldo: ${u.moedas} moedas.`);
}
async function salario(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const agora = Date.now(); const espera = 6 * 3600000;
  if (u.aposentado) {
    if (agora - (u.ultimaPensao || 0) < espera) {
      const falta = Math.ceil((espera - (agora - (u.ultimaPensao || 0))) / 60000);
      await dizer(sock, msg, `Sua pensão ainda não caiu. Volta em ${falta} minuto(s). 👴`); return;
    }
    u.ultimaPensao = agora; u.moedas += 150; rpg.save(remetente(msg, sock), u);
    await dizer(sock, msg, `👴 Pensão recebida: +150 moedas!\n💰 Saldo: ${u.moedas} moedas.`); return;
  }
  if (!u.empresa) { await dizer(sock, msg, 'Você não tem empresa pra receber salário. 🏢\nAbre uma com $empreender <nome> ou trabalha com $trabalhar.'); return; }
  if (agora - (u.empresa.ultimoSalario || 0) < espera) {
    const falta = Math.ceil((espera - (agora - (u.empresa.ultimoSalario || 0))) / 60000);
    await dizer(sock, msg, `O salário da *${u.empresa.nome}* ainda não caiu. Volta em ${falta} minuto(s). ⏳`); return;
  }
  const valor = 100 + u.empresa.funcionarios * 30 + u.empresa.nivel * 50;
  u.empresa.ultimoSalario = agora; u.moedas += valor; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `💸 Salário da *${u.empresa.nome}* recebido: +${valor} moedas! 🎉\n💰 Saldo: ${u.moedas} moedas.`);
}
async function aposentar(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (u.aposentado) { await dizer(sock, msg, 'Você já tá aposentado, curtindo a vida! 👴🏖️\nRecebe a pensão com $salario'); return; }
  if ((u.level || 1) < 10) { await dizer(sock, msg, `Pra aposentar precisa ser nível 10 no RPG e você é nível ${u.level || 1}. ⚔️\nContinua jogando que chega lá!`); return; }
  u.aposentado = true; u.ultimaPensao = 0; u.moedas += 1000; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `👴🎉 *APOSENTADO!* Parabéns pela jornada!\n${SEP}\nBônus de aposentadoria: +1000 moedas\nPensão de 150 moedas a cada 6h com $salario\n💰 Saldo: ${u.moedas} moedas.`);
}
async function comprarterreno(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (u.terreno) { await dizer(sock, msg, 'Você já tem um terreno! 🏞️\nCompra a fazenda com $comprarfazenda'); return; }
  if (u.moedas < 1000) { await dizer(sock, msg, `Terreno custa 1000 moedas e você tem ${u.moedas}. 💸`); return; }
  u.moedas -= 1000; u.terreno = true; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🏞️ Terreno comprado por 1000 moedas! 🎉\nAgora pode comprar a fazenda com $comprarfazenda (2500 moedas).\n💰 Saldo: ${u.moedas} moedas.`);
}
async function comprarfazenda(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (u.fazenda) { await dizer(sock, msg, 'Você já tem fazenda! 🚜\nPlanta com $plantar'); return; }
  if (!u.terreno) { await dizer(sock, msg, 'Precisa de um terreno primeiro: $comprarterreno (1000 moedas) 🏞️'); return; }
  if (u.moedas < 2500) { await dizer(sock, msg, `Fazenda custa 2500 moedas e você tem ${u.moedas}. 💸`); return; }
  u.moedas -= 2500; u.fazenda = true; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🚜🌽 Fazenda comprada por 2500 moedas! 🎉\nPlanta com $plantar e colhe depois de 1h.\n💰 Saldo: ${u.moedas} moedas.`);
}
async function plantar(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (!u.fazenda) { await dizer(sock, msg, 'Você precisa de uma fazenda: $comprarterreno e depois $comprarfazenda 🚜'); return; }
  if (u.plantacao) { await dizer(sock, msg, 'Já tem plantação crescendo! 🌱\nColhe com $colher quando ficar pronta (1h).'); return; }
  if (u.moedas < 50) { await dizer(sock, msg, `Plantar custa 50 moedas de semente e você tem ${u.moedas}. 💸`); return; }
  u.moedas -= 50;
  u.plantacao = { prontaEm: Date.now() + 3600000, quantidade: 10 + Math.floor(Math.random() * 21) };
  rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🌱 Plantação feita! Custa 50 moedas de semente.\nVolta em 1h e colhe com $colher. 🌽`);
}
async function colher(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  if (!u.plantacao) { await dizer(sock, msg, 'Nada plantado pra colher. Planta com $plantar 🌱'); return; }
  if (Date.now() < u.plantacao.prontaEm) {
    const falta = Math.ceil((u.plantacao.prontaEm - Date.now()) / 60000);
    await dizer(sock, msg, `A plantação ainda tá crescendo... volta em ${falta} minuto(s). 🌱⏳`); return;
  }
  const qtd = u.plantacao.quantidade;
  u.colheita = (u.colheita || 0) + qtd; u.plantacao = null; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🌽 Colheita feita: +${qtd} de milho no estoque! 🎉\nVende com $vendercolheita (15 moedas cada).`);
}
async function vendercolheita(sock, msg) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const qtd = u.colheita || 0;
  if (!qtd) { await dizer(sock, msg, 'Você não tem colheita pra vender. Planta com $plantar 🌱'); return; }
  const valor = qtd * 15;
  u.colheita = 0; u.moedas += valor; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `💰 Vendeu ${qtd} de milho por ${valor} moedas! 🌽🎉\nSaldo: ${u.moedas} moedas.`);
}
async function loteriadiaria(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const hoje = new Date().toDateString();
  if (u.ultimaLoteria === hoje) { await dizer(sock, msg, 'Você já jogou na loteria hoje! 🎟️ Volta amanhã.'); return; }
  const numero = parseInt((args || [])[0], 10);
  if (!numero || numero < 1 || numero > 50) { await dizer(sock, msg, 'Use: $loteriadiaria <número de 1 a 50>\nCusta 20 moedas, prêmio de 500 se acertar! 🎟️'); return; }
  if (u.moedas < 20) { await dizer(sock, msg, `A loteria custa 20 moedas e você tem ${u.moedas}. 💸`); return; }
  u.moedas -= 20; u.ultimaLoteria = hoje;
  const sorteado = 1 + Math.floor(Math.random() * 50);
  if (numero === sorteado) {
    u.moedas += 500; rpg.save(remetente(msg, sock), u);
    await dizer(sock, msg, `🎟️🎉 *ACERTOU!* O número sorteado foi ${sorteado}!\nPrêmio: +500 moedas!\n💰 Saldo: ${u.moedas} moedas.`);
  } else {
    rpg.save(remetente(msg, sock), u);
    await dizer(sock, msg, `🎟️ O número sorteado foi *${sorteado}* e você jogou ${numero}. Não foi dessa vez! 😅\n💰 Saldo: ${u.moedas} moedas. Volta amanhã!`);
  }
}
function eventos() { return db.read('eventos.json', {}); }
async function rifa(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const sub = ((args || [])[0] || '').toLowerCase();
  const all = eventos(); const chave = jid(msg);
  const atual = all[chave] && all[chave].rifa;
  if (sub === 'criar') {
    if (atual) { await dizer(sock, msg, `Já tem uma rifa rolando: *${atual.premio}* 🎟️\nEntra com $rifa entrar`); return; }
    const premio = (args || []).slice(1).join(' ').trim();
    if (!premio) { await dizer(sock, msg, 'Use: $rifa criar <prêmio>\nExemplo: $rifa criar 1000 moedas\nBilhete: 50 moedas por pessoa.'); return; }
    if (!all[chave]) all[chave] = {};
    all[chave].rifa = { premio, criador: remetente(msg, sock), participantes: [] };
    db.write('eventos.json', all);
    await dizer(sock, msg, `🎟️ *RIFA CRIADA!*\n${SEP}\nPrêmio: *${premio}*\nBilhete: 50 moedas\nEntra com: $rifa entrar\nO criador sorteia com: $rifa sortear`);
    return;
  }
  if (sub === 'entrar') {
    if (!atual) { await dizer(sock, msg, 'Não tem rifa rolando aqui. Cria uma com $rifa criar <prêmio> 🎟️'); return; }
    if (atual.participantes.includes(remetente(msg, sock))) { await dizer(sock, msg, 'Você já tá na rifa! 🎟️ Boa sorte!'); return; }
    if (u.moedas < 50) { await dizer(sock, msg, `O bilhete custa 50 moedas e você tem ${u.moedas}. 💸`); return; }
    u.moedas -= 50; rpg.save(remetente(msg, sock), u);
    atual.participantes.push(remetente(msg, sock));
    db.write('eventos.json', all);
    await dizer(sock, msg, `🎟️ Você entrou na rifa do prêmio *${atual.premio}*!\nParticipantes: ${atual.participantes.length}\n💰 Saldo: ${u.moedas} moedas.`);
    return;
  }
  if (sub === 'sortear') {
    if (!atual) { await dizer(sock, msg, 'Não tem rifa rolando aqui. 🎟️'); return; }
    if (atual.criador !== remetente(msg, sock) && !grupo.ehDono(msg)) { await dizer(sock, msg, 'Só quem criou a rifa pode sortear. 🎟️'); return; }
    if (!atual.participantes.length) { await dizer(sock, msg, 'Ninguém entrou na rifa ainda. 😅'); return; }
    const ganhador = atual.participantes[Math.floor(Math.random() * atual.participantes.length)];
    const pote = atual.participantes.length * 50;
    const g = rpg.get(ganhador);
    if (g) { g.moedas += pote; rpg.save(ganhador, g); }
    delete all[chave].rifa; db.write('eventos.json', all);
    await dizer(sock, msg, `🎟️🎉 *RIFA SORTEADA!*\n${SEP}\nGanhador: @${numeroDe(ganhador)}\nPrêmio: *${atual.premio}* + pote de ${pote} moedas! 💰`, [ganhador]);
    return;
  }
  await dizer(sock, msg, atual
    ? `🎟️ *RIFA ROLANDO*\n${SEP}\nPrêmio: *${atual.premio}*\nParticipantes: ${atual.participantes.length}\nEntra com: $rifa entrar (50 moedas)`
    : '🎟️ Nenhuma rifa rolando.\nCria uma: $rifa criar <prêmio>');
}
async function leilao(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const sub = ((args || [])[0] || '').toLowerCase();
  const all = eventos(); const chave = jid(msg);
  const atual = all[chave] && all[chave].leilao;
  if (sub === 'criar') {
    if (atual) { await dizer(sock, msg, `Já tem um leilão rolando: *${atual.item}* por ${atual.lance} moedas 🔨`); return; }
    const resto = (args || []).slice(1);
    const inicial = parseInt(resto[resto.length - 1], 10);
    const item = resto.slice(0, -1).join(' ').trim();
    if (!item || !inicial || inicial < 1) { await dizer(sock, msg, 'Use: $leilao criar <item> <lance inicial>\nExemplo: $leilao criar Espada Lendária 100'); return; }
    if (!all[chave]) all[chave] = {};
    all[chave].leilao = { item, lance: inicial, maior: null, criador: remetente(msg, sock) };
    db.write('eventos.json', all);
    await dizer(sock, msg, `🔨 *LEILÃO ABERTO!*\n${SEP}\nItem: *${item}*\nLance inicial: ${inicial} moedas\nDá seu lance: $leilao lance <valor>`);
    return;
  }
  if (sub === 'lance') {
    if (!atual) { await dizer(sock, msg, 'Não tem leilão rolando aqui. Cria um com $leilao criar <item> <valor> 🔨'); return; }
    const valor = parseInt((args || [])[1], 10);
    if (!valor || valor <= atual.lance) { await dizer(sock, msg, `Seu lance precisa ser maior que ${atual.lance} moedas. 🔨`); return; }
    if (atual.criador === remetente(msg, sock)) { await dizer(sock, msg, 'Você criou o leilão, não pode dar lance no próprio item 😅'); return; }
    if (u.moedas < valor) { await dizer(sock, msg, `Você tem ${u.moedas} moedas, não dá pra dar lance de ${valor}. 💸`); return; }
    atual.lance = valor; atual.maior = remetente(msg, sock);
    db.write('eventos.json', all);
    await dizer(sock, msg, `🔨 Novo maior lance: *${valor} moedas* por ${nome(msg)}!\nItem: *${atual.item}*\nQuem dá mais? $leilao lance <valor>`);
    return;
  }
  if (sub === 'fechar') {
    if (!atual) { await dizer(sock, msg, 'Não tem leilão rolando aqui. 🔨'); return; }
    if (atual.criador !== remetente(msg, sock) && !grupo.ehDono(msg)) { await dizer(sock, msg, 'Só quem criou o leilão pode fechar. 🔨'); return; }
    delete all[chave].leilao; db.write('eventos.json', all);
    if (!atual.maior) { await dizer(sock, msg, `🔨 Leilão do item *${atual.item}* fechado sem lances. 😅`); return; }
    const comprador = rpg.get(atual.maior);
    const vendedor = rpg.get(atual.criador);
    if (comprador && comprador.moedas >= atual.lance) {
      comprador.moedas -= atual.lance;
      comprador.inventario = comprador.inventario || [];
      comprador.inventario.push(atual.item);
      rpg.save(atual.maior, comprador);
      if (vendedor) { vendedor.moedas += atual.lance; rpg.save(atual.criador, vendedor); }
      await dizer(sock, msg, `🔨🎉 *VENDIDO!*\n${SEP}\n@${numeroDe(atual.maior)} levou *${atual.item}* por ${atual.lance} moedas! 💰`, [atual.maior]);
    } else {
      await dizer(sock, msg, `🔨 O ganhador não tinha moedas suficientes. Leilão cancelado. 😅`);
    }
    return;
  }
  await dizer(sock, msg, atual
    ? `🔨 *LEILÃO ROLANDO*\n${SEP}\nItem: *${atual.item}*\nMaior lance: ${atual.lance} moedas${atual.maior ? ` de @${numeroDe(atual.maior)}` : ''}\nDá seu lance: $leilao lance <valor>`
    : '🔨 Nenhum leilão rolando.\nCria um: $leilao criar <item> <lance inicial>',
    atual && atual.maior ? [atual.maior] : []);
}
const CAVALOS = ['🐎 Relâmpago', '🐎 Trovão', '🐎 Ventania', '🐎 Foguete', '🐎 Tornado'];
async function apostarcorrida(sock, msg, args) {
  const u = conta(msg, sock); if (!u) return semConta(sock, msg);
  const valor = parseInt((args || [])[0], 10);
  const cavalo = parseInt((args || [])[1], 10);
  if (!valor || valor < 1 || !cavalo || cavalo < 1 || cavalo > 5) {
    await dizer(sock, msg, `Use: $apostarcorrida <valor> <cavalo de 1 a 5>\n${SEP}\n${CAVALOS.map((c, i) => `${i + 1}. ${c}`).join('\n')}\nSe seu cavalo ganhar, recebe 4x a aposta! 🏇`);
    return;
  }
  if (u.moedas < valor) { await dizer(sock, msg, `Você tem ${u.moedas} moedas, não dá pra apostar ${valor}. 💸`); return; }
  u.moedas -= valor; rpg.save(remetente(msg, sock), u);
  await dizer(sock, msg, `🏇 *CORRIDA COMEÇOU!*\n${SEP}\nVocê apostou ${valor} moedas no ${CAVALOS[cavalo - 1]}!\nE eles largaram... 💨`);
  const pos = [0, 0, 0, 0, 0];
  for (let volta = 0; volta < 2; volta++) {
    await new Promise((r) => setTimeout(r, 700));
    for (let i = 0; i < 5; i++) pos[i] += 1 + Math.floor(Math.random() * 4);
    const pista = CAVALOS.map((c, i) => `${c} ${'·'.repeat(pos[i])}🏁`).join('\n');
    await dizer(sock, msg, `🏇 *Corrida rolando...*\n${SEP}\n${pista}`);
  }
  const vencedor = pos.indexOf(Math.max(...pos));
  if (vencedor === cavalo - 1) {
    const premio = valor * 4;
    const u2 = conta(msg, sock); u2.moedas += premio; rpg.save(remetente(msg, sock), u2);
    await dizer(sock, msg, `🏆🎉 *${CAVALOS[vencedor]} GANHOU!*\nSeu cavalo venceu e você levou ${premio} moedas!\n💰 Saldo: ${u2.moedas} moedas.`);
  } else {
    const u2 = conta(msg, sock);
    await dizer(sock, msg, `🏇 *${CAVALOS[vencedor]} ganhou a corrida!*\nSeu cavalo ficou pra trás... perdeu ${valor} moedas. 😅\n💰 Saldo: ${u2.moedas} moedas.`);
  }
}

module.exports = {
  baixar, wallpaper,
  avisogrupo, marcartodosfoto, marcarinativos, limparinativos, criargrupo,
  sairgrupo, revogarlink, linknovo, antifakefoto, promovertempo, rebaixartempo,
  venderpet, trocarpet, lojapet, empreender, empresa, contratar, salario,
  aposentar, comprarterreno, comprarfazenda, plantar, colher, vendercolheita,
  loteriadiaria, rifa, leilao, apostarcorrida,
};
