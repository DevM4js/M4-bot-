// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const fs=require('fs'); const path=require('path');
const file=path.join(__dirname,'../database/bemvindo.json');
const fotoDir=path.join(__dirname,'../database/bemvindo_fotos');
// Banners padrao embutidos no bot (assets/): qualquer grupo usa sem
// configurar nada. Foto marcada com $ftbv/$ftback tem prioridade.
const BANNERS={bemvindo:[1,2,3],saida:[1,2,3]};
function bannerPath(tipo,n){
  const lista=BANNERS[tipo]||[1];
  const modelo=lista.includes(Number(n))?Number(n):lista[0];
  return require('./cartao').fundoPath(tipo,modelo);
}
function load(){ try{ return JSON.parse(fs.readFileSync(file,'utf-8')); }catch(e){ return {}; } }
function save(d){ fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,JSON.stringify(d,null,2)); }
function get(jid){
  const d=load(); if(!d[jid]) d[jid]={
    bemvindo:{on:true,text:'╭┄ ☠️ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ⚡ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥',foto:'',modoFoto:'pessoa',banner:1,usarBanner:true,cartaoMigrado:true},
    saida:{on:true,text:'╭┄ ☠️ 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Valeu pela passagem! ⚡\n╰┄┄┄┄ 🔥 ┄┄┄┄╯\n\nA porta fica aberta pra você! ⚡',foto:'',modoFoto:'pessoa',banner:1,usarBanner:true,cartaoMigrado:true}
  };
  // Migracao: config antiga (fotoPessoa/foto) vira modoFoto sem
  // mudar o comportamento que o grupo ja tinha.
  for(const tipo of ['bemvindo','saida']){
    const c=d[jid][tipo]||(d[jid][tipo]={on:true,text:'',foto:''});
    if(!['pessoa','fixa','texto'].includes(c.modoFoto)){
      c.modoFoto=(c.fotoPessoa===false&&c.foto)?'fixa':'pessoa';
    }
    if(!BANNERS[tipo].includes(Number(c.banner))) c.banner=1;
    // Cartao gerado vira o padrao geral: grupo que estava no banner
    // fixo sem foto propria migra uma vez so (ADM pode voltar com
    // $ftbv/foto2 sem numero depois, a flag impede migrar de novo).
    if(!c.cartaoMigrado){
      c.cartaoMigrado=true;
      if(c.modoFoto==='fixa'&&!c.foto) c.modoFoto='pessoa';
    }
    if(c.usarBanner===undefined) c.usarBanner=!c.foto;
    // Padrao antigo (nunca customizado) vira o novo formato em caixa.
    const antigos={
      bemvindo:['╭┄ ⚡ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ☠️ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥','👋 Bem-vindo(a), @nome! Seja bem-vindo(a) ao grupo @grupo 🎉\nLeia as regras e se divirta!','╭┄ 🌸 『 *BEM-VINDO(A)* 』\n┊ Olá, @nome! Seja muito\n┊ bem-vindo(a) ao @grupo!\n╰┄┄┄┄ ❀ ┄┄┄┄╯\n\nPara enturmar com a galera, mande\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nDivirta-se e respeite as regras! ✨'],
      saida:['👋 @nome saiu do grupo @grupo. Ate mais! 😢','╭┄ 🌙 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Volte quando quiser! 💫\n╰┄┄┄┄ ❀ ┄┄┄┄╯\n\nA porta fica aberta pra você! ✨']
    };
    if(antigos[tipo].includes(c.text)) c.text=(tipo==='bemvindo'
      ?'╭┄ ☠️ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ⚡ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥'
      :'╭┄ ☠️ 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Valeu pela passagem! ⚡\n╰┄┄┄┄ 🔥 ┄┄┄┄╯\n\nA porta fica aberta pra você! ⚡');
  }
  return d[jid];
}
function set(jid, data){ const d=load(); d[jid]=data; save(d); }
function format(text, nome, grupo){ return (text||'').replaceAll('{nome}',nome).replaceAll('@nome',nome).replaceAll('{grupo}',grupo).replaceAll('@grupo',grupo).replaceAll('{numero}',nome); }
async function isAdmin(sock, jid, sender){
  // Delega pro utils/grupo, que reconhece ADM mesmo com LID/sufixo.
  try{ return await require('./grupo').ehAdmin(sock,jid,sender); }catch(e){ return false; }
}
// Mídia marcada: responde uma foto/GIF/vídeo curto com o comando,
// ou manda a mídia com o comando na legenda. Sem precisar de link.
// No WhatsApp, GIF chega como videoMessage com gifPlayback (mp4),
// mas também aceitamos gif de verdade (mimetype image/gif).
function detectarMidia(msg){
  const { midiaMarcada:achar }=require('./midia');
  const container=achar(msg.message,['imageMessage','videoMessage']);
  if(!container) return null;
  if(container.visualizacaoUnica) return { visualizacaoUnica:true };
  if(container.imageMessage){
    const img=container.imageMessage;
    return { media:container, tipo:'imagem', ext:/png/i.test(img.mimetype||'')?'png':'jpg' };
  }
  const vid=container.videoMessage;
  const ehGif=!!vid.gifPlayback||/gif/i.test(vid.mimetype||'');
  return { media:container, tipo:ehGif?'gif':'video', ext:/gif/i.test(vid.mimetype||'')?'gif':'mp4' };
}
// Devolve {buf,tipo,ext}, null se nao tinha midia marcada, ou
// {erroDownload:true} se tinha midia mas o download falhou — assim
// o comando explica o problema certo em vez de fingir que nao viu.
async function midiaMarcada(sock, msg){
  const d=detectarMidia(msg);
  if(!d) return null;
  if(d.visualizacaoUnica) return { visualizacaoUnica:true };
  try{
    const buf=await require('./midia').baixarMidia(sock,msg,d.media);
    if(!buf||!buf.length) return { erroDownload:true };
    return { buf, tipo:d.tipo, ext:d.ext };
  }catch(e){ return { erroDownload:true }; }
}
// Compatibilidade: foto marcada (só o buffer).
async function fotoMarcada(sock, msg){
  const m=await midiaMarcada(sock,msg);
  return m&&m.buf?m.buf:null;
}
function caminhoMidia(jid, tipo, ext){
  const safe=jid.replace(/[^0-9a-z]/gi,'_');
  return path.join(fotoDir, `${safe}_${tipo}.${ext}`);
}
function salvarMidia(jid, tipo, buf, ext){
  fs.mkdirSync(fotoDir,{recursive:true});
  // Apaga mídia antiga de outra extensão pra não sobrar arquivo velho.
  removerArquivosMidia(jid,tipo);
  const p=caminhoMidia(jid,tipo,ext||'jpg');
  fs.writeFileSync(p, buf);
  return 'local:'+path.relative(path.join(__dirname,'..'), p).replace(/\\/g,'/');
}
function salvarFoto(jid, tipo, buf){ return salvarMidia(jid,tipo,buf,'jpg'); }
function removerArquivosMidia(jid, tipo){
  for(const ext of ['jpg','jpeg','png','webp','gif','mp4','mov','webm']){
    try{ fs.unlinkSync(caminhoMidia(jid,tipo,ext)); }catch(e){}
  }
}
function removerMidia(jid, tipo){
  removerArquivosMidia(jid,tipo);
  const cfg=get(jid);
  cfg[tipo].foto='';
  cfg[tipo].modoFoto='texto'; cfg[tipo].fotoPessoa=false;
  set(jid,cfg);
}
// $ftbv / $ftback: ADM (ou dono) marca foto/GIF/vídeo curto e salva
// como mídia do bem-vindo/saída do grupo. "remover" apaga.
async function comandoMidia(sock, msg, args, tipo){
  const { responder }=require('./header');
  const vida=require('./vida');
  const cmd=tipo==='bemvindo'?'ftbv':'ftback';
  const rotulo=tipo==='bemvindo'?'bem-vindo':'saída';
  const doRotulo=tipo==='bemvindo'?'do bem-vindo':'da saída';
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('./grupo').podeAdmin(sock,msg)){
    await responder(sock,jid,msg,`🔒 Opa! A foto ${doRotulo} quem troca é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️`);
    return;
  }
  const sub=(args[0]||'').toLowerCase();
  if(sub==='remover'||sub==='semfoto'||sub==='apagar'){
    removerMidia(jid,tipo);
    await responder(sock,jid,msg,`✅ Mídia ${doRotulo} removida, agora é só texto.`);
    return;
  }
  let m=null;
  try{ m=await midiaMarcada(sock,msg); }catch(e){ m={ erroDownload:true }; }
  if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
  if(m&&m.erroDownload){
    await responder(sock,jid,msg,`Eita, achei a mídia mas não consegui baixar ela 😅\n${vida.SEP}\nManda de novo com a legenda $${cmd}, ou responde ela com $${cmd}, que eu tento outra vez.`);
    return;
  }
  if(!m){
    await responder(sock,jid,msg,
      `📸 Pra trocar a mídia ${doRotulo}, sem link:\n${vida.SEP}\n`+
      `1️⃣ Responde uma foto, GIF ou vídeo curto com $${cmd}\n`+
      `2️⃣ Ou manda a mídia com a legenda $${cmd}\n\n`+
      `Pra tirar: $${cmd} remover`);
    return;
  }
  const cfg=get(jid);
  cfg[tipo].foto=salvarMidia(jid,tipo,m.buf,m.ext); cfg[tipo].modoFoto='fixa'; cfg[tipo].fotoPessoa=false; cfg[tipo].usarBanner=false;
  set(jid,cfg);
  const nomeMidia=m.tipo==='imagem'?'Foto':(m.tipo==='gif'?'GIF':'Vídeo');
  await responder(sock,jid,msg,`✅ ${nomeMidia} ${doRotulo} salva! 🎉\nAgora quem ${tipo==='bemvindo'?'entrar':'sair'} recebe ela com a mensagem. Testa com $${tipo} teste 👀`);
}
// Nome da pessoa + quantia de membros reais do grupo, pro cartao.
// Metadata sempre fresco no momento do evento (nada de cache): se
// falhar ou vier sem participantes, tenta de novo 1x apos uma
// pequena espera; se ainda falhar, membros fica null e o cartao
// sai SEM a linha de membros, em vez de numero velho/errado.
// evento 'add'/'remove': o metadata pode chegar um instante antes
// de refletir a entrada/saida, entao confere se a pessoa ja esta
// (ou ainda esta) na lista e ajusta a contagem pra valer o DEPOIS
// do evento. Sem evento ($bemvindo teste) vale a contagem atual.
// Participante pode vir como telefone ou LID: casa por qualquer ID
// e a contagem deduplica pela mesma pessoa.
async function dadosDoGrupo(sock, jid, partJid, grupoFallback, evento){
  let grupo=grupoFallback||'o grupo', membros=null, nome='';
  let meta=null;
  for(let tentativa=0; tentativa<2; tentativa++){
    try{ meta=await sock.groupMetadata(jid); }catch(e){ meta=null; }
    if(meta&&(meta.participants||[]).length) break;
    meta=null;
    if(tentativa===0) await new Promise(r=>setTimeout(r,800));
  }
  if(meta){
    if(meta.subject) grupo=meta.subject;
    const parts=meta.participants||[];
    const alvo=String(partJid||'');
    const idsDe=pt=>[pt.id,pt.lid,pt.phoneNumber].filter(Boolean).map(String);
    const achou=parts.find(pt=>idsDe(pt).includes(alvo));
    if(achou) nome=achou.notify||achou.name||'';
    const unicos=new Set(parts.map(pt=>{
      const tel=String(pt.phoneNumber||'').split('@')[0].replace(/\D/g,'');
      return tel||String(pt.id||'');
    }));
    membros=unicos.size;
    if(evento==='add'&&!achou) membros+=1;
    if(evento==='remove'&&achou) membros-=1;
    if(membros<1) membros=null;
  }
  if(!nome){
    const numero=String(partJid||'').split('@')[0];
    nome=/^\d{10,13}$/.test(numero)?'+'+numero:'Novo membro';
  }
  return { grupo, membros, nome };
}
async function baixarFotoPerfil(sock, partJid){
  try{
    const { obterFoto }=require('./fotoPerfil');
    const f=await obterFoto(sock,[partJid]);
    if(f.padrao) return null; // sem foto: silhueta no cartao
    if(Buffer.isBuffer(f.image)) return f.image;
    const url=f.image&&f.image.url;
    if(!url) return null;
    const resp=await fetch(url,{signal:AbortSignal.timeout(8000)});
    if(!resp.ok) return null;
    const buf=Buffer.from(await resp.arrayBuffer());
    return buf.length?buf:null;
  }catch(e){ return null; }
}
// Manda bem-vindo/saida numa mensagem so: imagem com o texto de
// legenda e a pessoa marcada DENTRO do texto.
// foto1/pessoa = cartao gerado na hora (foto da pessoa em circulo,
// nome, grupo e membros sobre a arte escolhida); foto2/fixa =
// midia marcada ($ftbv/$ftback) ou banner; foto3/texto = so texto.
// Se o cartao falhar, cai pro banner fixo: nunca fica sem mensagem.
async function enviar(sock, jid, tipo, partJid, grupo, evento){
  const cfg=get(jid); const c=cfg[tipo==='bemvindo'?'bemvindo':'saida'];
  if(!c.on) return;
  const numero=String(partJid||'').split('@')[0];
  const dados=await dadosDoGrupo(sock,jid,partJid,grupo,evento);
  let txt=format(c.text, '@'+numero, dados.grupo);
  // A marcacao vai dentro do texto mesmo: se o ADM nao escreveu
  // @nome, a pessoa entra marcada no comeco da legenda.
  if(!txt.includes('@'+numero)) txt='@'+numero+'\n'+txt;
  const foto=c.foto||'';
  const modo=c.modoFoto||'pessoa';
  if(modo==='texto'){
    await sock.sendMessage(jid,{text:txt,mentions:[partJid]}); return;
  }
  if(modo==='pessoa'){
    try{
      const fotoBuf=await baixarFotoPerfil(sock,partJid);
      const cartao=await require('./cartao').gerarCartao({
        tipo, fundo:c.banner||1, nome:dados.nome, grupo:dados.grupo,
        membros:dados.membros, fotoBuf,
        botNome:(()=>{ try{ return require('../config').botName||'M4 BOT'; }catch(e){ return 'M4 BOT'; } })(),
      });
      await sock.sendMessage(jid,{image:cartao,caption:txt,mentions:[partJid]});
      return;
    }catch(e){
      console.log('Cartao de '+tipo+' falhou, usando banner:', e.message);
      const bp=bannerPath(tipo,c.banner);
      if(fs.existsSync(bp)){ await sock.sendMessage(jid,{image:fs.readFileSync(bp),caption:txt,mentions:[partJid]}); return; }
    }
  }
  if(modo==='fixa'&&(c.usarBanner||!foto)){
    const bp=bannerPath(tipo,c.banner);
    if(fs.existsSync(bp)){ await sock.sendMessage(jid,{image:fs.readFileSync(bp),caption:txt,mentions:[partJid]}); return; }
  }
  if(foto.startsWith('local:')){
    const p=path.join(__dirname,'..', foto.slice(6));
    if(fs.existsSync(p)){
      const buf=fs.readFileSync(p);
      const ext=path.extname(p).slice(1).toLowerCase();
      if(ext==='gif'){
        let mp4=null;
        try{ mp4=await require('./gif').gifParaMp4(buf); }catch(e){ mp4=null; }
        if(mp4){ await sock.sendMessage(jid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions:[partJid]}); return; }
        await sock.sendMessage(jid,{text:txt,mentions:[partJid]}); return;
      }
      if(['mp4','mov','webm'].includes(ext)){
        await sock.sendMessage(jid,{video:buf,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions:[partJid]}); return;
      }
      await sock.sendMessage(jid,{image:buf,caption:txt,mentions:[partJid]}); return;
    }
  }
  if(foto.startsWith('http')){
    await sock.sendMessage(jid,{image:{url:foto},caption:txt,mentions:[partJid]}); return;
  }
  await sock.sendMessage(jid,{text:txt,mentions:[partJid]});
}
// ── Comando unificado $bemvindo / $saida (so ADM do grupo ou dono) ──
// $bemvindo                painel com estado + como usar
// $bemvindo on/off         liga/desliga
// $bemvindo foto1          foto de perfil de quem entrar
// $bemvindo foto2          foto fixa do grupo ($ftbv, ou responda
//                          uma foto com esse comando pra salvar)
// $bemvindo foto3          so texto, sem foto
// $bemvindo texto <texto>  texto com @nome (marca a pessoa) e @grupo
// $bemvindo foto1 texto <texto>  juncao: foto + texto de uma vez
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
const MODOS={foto1:'pessoa',foto2:'fixa',foto3:'texto'};
const ROTULO_MODO={pessoa:'foto1 🎴 cartão com foto da pessoa',fixa:'foto2 🖼️ foto fixa/banner',texto:'foto3 ✍️ só texto, sem foto'};
function rotuloFoto(c,tipo){
  if(c.modoFoto==='pessoa') return `foto1 🎴 cartão com foto da pessoa (fundo ${c.banner||1})`;
  if(c.modoFoto==='fixa') return (c.usarBanner||!c.foto)?`foto2 🖼️ banner padrão modelo ${c.banner||1}`:'foto2 🖼️ foto fixa marcada do grupo';
  return ROTULO_MODO[c.modoFoto]||ROTULO_MODO.pessoa;
}
async function comandoConfig(sock, msg, args, tipo){
  const { responder }=require('./header');
  const p=require('../config').prefix||'$';
  const cmd=tipo; const ft=tipo==='bemvindo'?'ftbv':'ftback';
  const titulo=tipo==='bemvindo'?'👋 BEM-VINDO':'🚪 SAÍDA';
  const quem=tipo==='bemvindo'?'entrar':'sair';
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('./grupo').podeAdmin(sock,msg)){
    await responder(sock,jid,msg,`🔒 Opa! ${tipo==='bemvindo'?'O bem-vindo':'A saída'} quem configura é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️`);
    return;
  }
  const cfg=get(jid); const c=cfg[tipo];
  const painel=()=>{
    const resumo=String(c.text||'').replace(/\n/g,' ').slice(0,90);
    return `╭━━━『 ${titulo} 』━━━╮\n`+
    `┃ Estado: ${c.on?'✅ ligado':'❌ desligado'}\n`+
    `┃ Foto: ${rotuloFoto(c,tipo)}\n`+
    `┃ Texto: ${resumo}${String(c.text||'').length>90?'…':''}\n`+
    `╰━━━━━━━━━━━━━━╯\n\n`+
    `⚙️ *Como configurar (ADM):*\n\n`+
    `${p}${cmd} on — liga\n`+
    `${p}${cmd} off — desliga\n\n`+
    `${p}${cmd} foto1 — cartão com foto de quem ${quem}\n`+
    `${p}${cmd} foto2 1/2/3 — fundo do cartão\n`+
    `${p}${cmd} foto2 — foto fixa marcada (${p}${ft})\n`+
    `${p}${cmd} foto3 — só texto\n\n`+
    `${p}${cmd} texto Oi @nome, bem-vindo ao @grupo!\n\n`+
    `🔥 *Junção (foto + texto de uma vez):*\n`+
    `${p}${cmd} foto1 texto Oi @nome, chegou no @grupo! 🎉\n\n`+
    `📌 @nome marca a pessoa dentro do texto\n`+
    `📌 Foto própria: responda uma foto com ${p}${ft} (ela tem prioridade)\n`+
    `👀 Testar: ${p}${cmd} teste`;
  };
  const salvar=()=>set(jid,cfg);
  const aplicarModo=(modo)=>{
    c.modoFoto=modo; c.fotoPessoa=modo==='pessoa';
  };
  const avisoSemFotoFixa=async()=>{
    await responder(sock,jid,msg,
      `╭━━━『 ${titulo} 』━━━╮\n┃ 🖼️ Modo foto2 escolhido!\n╰━━━━━━━━━━━━━━╯\n\n`+
      `🎴 Sem foto própria marcada, vai o cartão com a foto da pessoa (fundo ${c.banner||1}).\n\n`+
      `🎨 Trocar fundo do cartão: ${p}${cmd} foto2 1, 2 ou 3\n`+
      `📸 Foto própria: responda uma foto/GIF com ${p}${ft}`);
  };
  const confirmar=async(extra)=>{
    await responder(sock,jid,msg,
      `╭━━━『 ${titulo} 』━━━╮\n`+
      `┃ ✅ Salvo!\n`+
      `┃ Estado: ${c.on?'✅ ligado':'❌ desligado'}\n`+
      `┃ Foto: ${rotuloFoto(c,tipo)}\n`+
      `╰━━━━━━━━━━━━━━╯`+(extra?`\n\n${extra}`:'')+
      `\n\n👀 Testa com ${p}${cmd} teste`);
  };
  const a=(args||[]).map(x=>String(x));
  const sub=semAcento(a[0]);
  // Painel / ver / ajuda
  if(!sub||sub==='ver'||sub==='ajuda'||sub==='menu'){ await responder(sock,jid,msg,painel()); return; }
  if(sub==='on'||sub==='ligar'||sub==='off'||sub==='desligar'){
    c.on=(sub==='on'||sub==='ligar'); salvar();
    await confirmar(c.on?`Agora quem ${quem} recebe a mensagem 🎉`:'Ninguém recebe até ligar de novo.');
    return;
  }
  if(sub==='teste'){
    if(!c.on){ await responder(sock,jid,msg,`❌ Tá desligado! Liga com ${p}${cmd} on e testa de novo 👀`); return; }
    const sender=require('./identidade').idDoRemetente(msg,sock);
    await enviar(sock,jid,tipo,sender,'este grupo');
    return;
  }
  // Legado: fotopessoa on/off e semfoto continuam valendo.
  if(sub==='fotopessoa'){
    const v=semAcento(a[1]);
    if(v!=='on'&&v!=='off'){ await responder(sock,jid,msg,`Use ${p}${cmd} foto1 (foto da pessoa) ou ${p}${cmd} foto2 (foto fixa) 📸`); return; }
    aplicarModo(v==='on'?'pessoa':'fixa'); salvar();
    if(c.modoFoto==='fixa'&&!c.foto){ await avisoSemFotoFixa(); return; }
    await confirmar(); return;
  }
  if(sub==='semfoto'){ aplicarModo('texto'); salvar(); await confirmar(); return; }
  // Legado: foto (midia marcada ou link) = foto fixa.
  if(sub==='foto'){
    const m=await midiaMarcada(sock,msg).catch(()=>null);
    if(m&&m.buf){ c.foto=salvarMidia(jid,tipo,m.buf,m.ext); aplicarModo('fixa'); c.usarBanner=false; salvar(); await confirmar('🖼️ Mídia fixa salva!'); return; }
    if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
    if(m&&m.erroDownload){ await responder(sock,jid,msg,'Eita, achei a mídia mas não consegui baixar 😅 Manda de novo com a legenda '+p+ft); return; }
    const url=a[1]||'';
    if(url.startsWith('http')){ c.foto=url; aplicarModo('fixa'); c.usarBanner=false; salvar(); await confirmar('🖼️ Foto fixa salva pelo link!'); return; }
    await responder(sock,jid,msg,`📸 Pra foto fixa, responda uma foto/GIF com ${p}${ft} (sem link) ou use ${p}${cmd} foto2 respondendo a foto.`);
    return;
  }
  // Texto sozinho: $bemvindo texto <texto>
  if(sub==='texto'){
    let t=a.slice(1).join(' ').trim();
    if(!t){ await responder(sock,jid,msg,`✍️ Use: ${p}${cmd} texto Oi @nome, bem-vindo ao @grupo! 🎉\n\n📌 @nome marca a pessoa dentro do texto`); return; }
    if(semAcento(t)==='marcar') t=c.text.includes('@nome')||c.text.includes('{nome}')?c.text:`👋 Oi @nome! ${c.text}`;
    c.text=t; salvar();
    await confirmar(`✍️ Texto novo:\n${t}`);
    return;
  }
  // Foto sozinha ou juncao: $bemvindo foto1 [texto <texto>]
  if(MODOS[sub]){
    const modo=MODOS[sub];
    // foto2 respondendo uma foto ja salva ela como fixa.
    if(modo==='fixa'){
      const m=await midiaMarcada(sock,msg).catch(()=>null);
      if(m&&m.buf){ c.foto=salvarMidia(jid,tipo,m.buf,m.ext); c.usarBanner=false; }
      else if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
      else if(m&&m.erroDownload){ await responder(sock,jid,msg,'Eita, achei a mídia mas não consegui baixar 😅 Manda de novo respondendo ela com '+p+cmd+' foto2'); return; }
    }
    aplicarModo(modo);
    let extra=''; let idxTexto=1;
    if(modo==='fixa'){
      if(a[1]!==undefined&&/^[123]$/.test(a[1])){
        // foto2 1/2/3 = fundo do cartao gerado
        c.banner=Number(a[1]); c.usarBanner=true; idxTexto=2;
        aplicarModo('pessoa');
        extra=`🎴 Fundo ${c.banner} do cartão escolhido! A foto da pessoa vai em círculo no centro.`;
      } else if(c.foto&&!c.usarBanner){ /* foto marcada continua prioridade */ }
      else { aplicarModo('pessoa'); c.usarBanner=true; }
    }
    if(semAcento(a[idxTexto])==='texto'){
      let t=a.slice(idxTexto+1).join(' ').trim();
      if(!t){ await responder(sock,jid,msg,`✍️ Faltou o texto! Use: ${p}${cmd} ${sub} texto Oi @nome, bem-vindo ao @grupo! 🎉`); return; }
      if(semAcento(t)==='marcar') t=c.text.includes('@nome')||c.text.includes('{nome}')?c.text:`👋 Oi @nome! ${c.text}`;
      c.text=t; extra=(extra?extra+'\n\n':'')+`✍️ Texto novo:\n${t}\n\n📌 A foto vai com esse texto de legenda e a pessoa marcada dentro dele.`;
    }
    salvar();
    await confirmar(extra);
    return;
  }
  await responder(sock,jid,msg,painel());
}
module.exports={load,save,get,set,format,isAdmin,detectarMidia,midiaMarcada,fotoMarcada,salvarFoto,salvarMidia,removerMidia,comandoMidia,enviar,comandoConfig,bannerPath,BANNERS,dadosDoGrupo};
