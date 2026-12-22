// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// M4 BOT v2 - Node.js + Baileys
// Prefixo padrao: $ | Conexao: codigo de pareamento ou QR Code
// Jeito de ligar adaptado para ligar no Termux: pacote `baileys` 7.2.1,
// codigo pedido quando o WhatsApp responder (evento qr), timeout 120s,
// retry com backoff. O codigo NAO pode ser pedido antes: o socket ainda
// esta conectando e o pedido falha com "Connection Closed" (erro 401).
const fs=require('fs'); const path=require('path');
// Se faltar alguma biblioteca, avisa em portugues em vez de quebrar com erro em ingles.
// Isso acontece quando o `npm install` nao foi rodado, ou nao terminou.
try{ require.resolve('baileys'); require.resolve('pino'); require.resolve('dotenv'); }catch(e){
  console.log('\n❌ Falta instalar as bibliotecas do bot.');
  console.log('Rode isso dentro da pasta m4-bot:');
  console.log('  npm install');
  console.log('Depois ligue de novo:');
  console.log('  npm start\n');
  process.exit(1);
}
let qrcode=null; try{ qrcode=require('qrcode-terminal'); }catch(e){ console.log('⚠️ qrcode-terminal nao instalado. O QR Code nao vai aparecer, use a opcao 2 (codigo de pareamento). Para arrumar: npm install qrcode-terminal'); }
const pino=require('pino');
const {default:makeWASocket,useMultiFileAuthState,DisconnectReason,fetchLatestBaileysVersion,makeCacheableSignalKeyStore}=require('baileys');
const config=require('./config');
// v2.18.50: prazo padrao pra TODA chamada de API sem timeout
// proprio — fonte morta nao segura comando pra sempre.
// v2.19.6: 20s (celular em rede movel) + resiliencia de rede
// (IPv4 primeiro, retry curto) — tudo de API parando junto
// era padrao de DNS/IPv6 do aparelho, nao de uma fonte so.
try{ const ax=require('axios'); ax.defaults.timeout=20000; require('./utils/rede').instalarResiliencia(ax); }catch(e){}
const {aplicarNomeEmConteudo}=require('./utils/header');
const {comRitmo}=require('./utils/ritmo');
const terminal=require('./utils/terminal');
// Aceita numero com poucos digitos: se vier so DDD + numero (10 ou 11
// digitos), completa com o DDI do Brasil (55). Ex: 4199999999 vira
// 55xxxxxxxxxxx. Se ja tiver DDI (12 a 15 digitos), usa como esta.
function completarNumero(num){
  num=(num||'').replace(/[^0-9]/g,'');
  if(num.length===10||num.length===11) return '55'+num;
  return num;
}
// Comando sem diferenca de maiuscula/acento: $Áudio = $AUDIO = $audio.
// Os nomes/aliases sao registrados normalizados e o nome digitado
// tambem, entao a procura e a sugestao de parecido batem sempre.
const {normalizarNome}=require('./utils/sugestao');
function load(dir){ const m=new Map(); const walk=(d)=>{ for(const f of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,f.name); if(f.isDirectory()) walk(p); else if(f.name.endsWith('.js')){ try{ const c=require(p); if(c&&c.name) m.set(normalizarNome(c.name),c); if(c&&c.aliases) for(const a of c.aliases) m.set(normalizarNome(a),c); }catch(e){ terminal.logAviso('Comando com erro, pulando: '+f.name+' - '+e.message); } } } }; walk(dir); return m; }
const commands=load(path.join(__dirname,'comandos'));
// Cooldown da resposta inteligente (20s por usuario, so em memoria).
const iaCooldown=new Map();
// Aviso do modo so-ADM ($soadm): 1 por pessoa/grupo a cada 60s.
const soadmAviso=new Map();
let escolhaFeita=false, usePairingGlobal=null, botNumberGlobal='';
let versaoWA=null;
async function getVersaoWA(){ if(versaoWA) return versaoWA; const {version}=await fetchLatestBaileysVersion(); versaoWA=version; return version; }
let versaoBot=''; try{ versaoBot=require('./package.json').version; }catch(e){}
let totalComandos=0; try{ totalComandos=fs.readdirSync(path.join(__dirname,'comandos')).filter(f=>f.endsWith('.js')).length; }catch(e){}
terminal.banner({botName:config.botName,author:config.author,nickname:config.nickname,versao:versaoBot,comandos:totalComandos,prefixo:config.prefix});
// Cache do nome do grupo pro log do terminal (nao chama toda hora).
const nomesGrupos=new Map();
function registrarLogMensagem(sock,msg,jid,body,prefix){
  try{
    const ehGrupo=jid.endsWith('@g.us');
    const texto=(body||'').trim() || '[midia]';
    const mostrar=(grupo)=>terminal.logMensagem({
      comando:!!(prefix&&texto.startsWith(prefix)),
      nome:msg.pushName||(msg.key.fromMe?'Dono (proprio numero)':'alguem'),
      grupo:ehGrupo?(grupo||'grupo'):null,
      texto,
      quando:msg.messageTimestamp?Number(msg.messageTimestamp)*1000:undefined,
    });
    if(!ehGrupo){ mostrar(null); return; }
    const cache=nomesGrupos.get(jid);
    if(cache && Date.now()-cache.at<300000){ mostrar(cache.subject); return; }
    sock.groupMetadata(jid).then(meta=>{
      const subject=(meta&&meta.subject)||'grupo';
      nomesGrupos.set(jid,{subject,at:Date.now()});
      mostrar(subject);
    }).catch(()=>mostrar('grupo'));
  }catch(e){}
}
// Aviso claro se faltar ffmpeg/yt-dlp: sem eles, figurinha e
// download de musica/video falham. Nao trava o bot, so avisa com o
// comando exato de instalacao no Termux.
(async()=>{
  const { execFile }=require('child_process');
  // Executa o proprio binario (nunca `which`, que nem sempre existe no
  // Termux). Atencao: ffmpeg usa -version (1 traco); --version da erro
  // mesmo com ele instalado. yt-dlp usa --version.
  const checar=(cmd,args)=>new Promise(res=>execFile(cmd,args,{timeout:10000},(e,stdout,stderr)=>{
    const saida=String(stdout||'')+String(stderr||'');
    if(/version/i.test(saida)||/^\d{4}\.\d{2}/.test(saida.trim())) return res(true);
    res(!e);
  }));
  const [temFfmpeg,temYtdlp]=await Promise.all([checar('ffmpeg',['-version']),checar('yt-dlp',['--version'])]);
  if(!temFfmpeg) terminal.logAviso('ffmpeg NAO encontrado: figurinha e conversao de video nao vao funcionar. No Termux: pkg install ffmpeg -y');
  if(!temYtdlp) terminal.logAviso('yt-dlp NAO encontrado: $play/$baixar podem falhar ou ficar lentos. No Termux: pkg install yt-dlp -y');
})().catch(()=>{});

// Reconexao estilo M4 BOT: guarda contra reconexao duplicada, maximo 10
// tentativas com espera crescente (5s, 7.5s, 11s... ate 60s).
let isReconnecting=false, reconnectAttempts=0, reconnectTimer=null;
const MAX_RECONNECT_ATTEMPTS=10, RECONNECT_DELAY_BASE=5000;

async function start(){
  const {state,saveCreds,signalRepository}=await useMultiFileAuthState(config.sessionFolder, makeCacheableSignalKeyStore);
  const version=await getVersaoWA();
  terminal.logConexao('conectando','WhatsApp '+version.join('.')+' | '+config.botName);
  // Menu no terminal, igual aos outros bots:
  // 1: QR Code
  // 2: Codigo de pareamento
  let usePairing = escolhaFeita ? usePairingGlobal : config.usePairing;
  let botNumber = escolhaFeita ? botNumberGlobal : (config.botNumber||'').replace(/[^0-9]/g,'');
  // PRIMEIRA VEZ / .env NAO CONFIGURADO: guia em PT-BR passo a passo,
  // sem precisar perguntar pra ninguem nem editar arquivo na mao.
  // Pede o numero do DONO, depois o numero do BOT, grava os dois no
  // .env local sozinho (cria o .env se nao existir) e ja segue pro
  // codigo de pareamento. Nas proximas vezes nao pergunta nada.
  const faltaDono = !config.ownerNumber;
  const faltaBot = !state.creds.registered && !botNumber;
  if(!escolhaFeita && (!state.creds.registered || faltaDono)){
    const rl=require('readline').createInterface({input:process.stdin,output:process.stdout});
    const perguntar=(q)=>new Promise((res)=>rl.question(q,(a)=>res((a||'').trim())));
    // Aceita numero curto: so DDD+numero completa o 55; so o numero
    // local, pergunta o DDD. Repete ate vir um numero valido.
    const pedirNumero=async(rotulo)=>{
      for(;;){
        let n=(await perguntar(rotulo)).replace(/[^0-9]/g,'');
        if(n.length===8||n.length===9){
          const ddd=(await perguntar('   Qual o DDD desse numero? (ex: 41): ')).replace(/[^0-9]/g,'');
          if(ddd) n='55'+ddd+n;
        }
        n=completarNumero(n);
        if(/^\d{12,15}$/.test(n)) return n;
        console.log('   ⚠️ Numero nao entendi. Digite so os numeros, com DDD. Ex: 4199999999');
      }
    };
    const gravarEnv=(chave,valor)=>{
      try{
        const envPath=path.join(__dirname,'.env');
        let env=fs.existsSync(envPath)?fs.readFileSync(envPath,'utf-8'):'';
        if(new RegExp('^'+chave+'=','m').test(env)) env=env.replace(new RegExp('^'+chave+'=.*','m'),chave+'='+valor);
        else env+=(env&&!env.endsWith('\n')?'\n':'')+chave+'='+valor+'\n';
        fs.writeFileSync(envPath,env);
        return true;
      }catch(e){ console.log('   ⚠️ Nao consegui gravar no .env:',e.message); return false; }
    };
    if(faltaDono||faltaBot){
      terminal.caixa('👋 PRIMEIRA VEZ — CONEXAO GUIADA',[
        'Vou te guiar, e rapidinho. Sao so 2 numeros.',
        'Eles ficam salvos so no seu aparelho (.env),',
        'nunca vao pro codigo nem pro GitHub.',
      ],'magenta');
    }
    if(faltaDono){
      terminal.logSistema('PASSO 1 de 2 — Seu numero (o DONO do bot)');
      console.log('   E o seu WhatsApp pessoal. E ele que usa os comandos de dono.');
      const dono=await pedirNumero('   Digite o numero do DONO (ex: 4199999999): ');
      config.ownerNumber=dono;
      if(gravarEnv('OWNER_NUMBER',dono)) console.log('   ✅ Numero do dono salvo!\n');
    }
    if(!state.creds.registered){
      terminal.logSistema('PASSO 2 de 2 — Numero do BOT');
      console.log('   E o WhatsApp que vai virar o bot. Pode ser o seu mesmo');
      console.log('   ou outro numero. Qualquer numero de WhatsApp serve.');
      if(!botNumber) botNumber=await pedirNumero('   Digite o numero do BOT (ex: 4199999999): ');
      else botNumber=completarNumero(botNumber);
      config.botNumber=botNumber;
      if(gravarEnv('BOT_NUMBER',botNumber)) console.log('   ✅ Numero do bot salvo!\n');
      terminal.caixa('🔌 COMO CONECTAR',[
        '1: QR Code (precisa de outro aparelho pra escanear)',
        '2: Codigo de pareamento (recomendado, so apertar Enter)',
      ],'ciano');
      const escolha=await perguntar('Digite 1 ou 2 (Enter = 2): ');
      if(escolha==='1'){ if(!qrcode){ console.log('\n⚠️ QR Code indisponivel porque falta o qrcode-terminal.'); console.log('Vou usar codigo de pareamento. Para arrumar depois: npm install qrcode-terminal'); usePairing=true; } else usePairing=false; }
      else { usePairing=true; }
      if(usePairing) terminal.logSistema('Ja ja aparece o CODIGO DE PAREAMENTO aqui embaixo.');
    }
    rl.close();
    escolhaFeita=true; usePairingGlobal=usePairing; botNumberGlobal=botNumber;
  }
  // Numero vindo do .env tambem pode estar curto (so DDD + numero): completa.
  botNumber=completarNumero(botNumber);
  // Opcoes do socket (baileys 7.2.1):
  // sem `browser` personalizado (usa o padrao do Baileys),
  // timeout de conexao 120s (era 20s/60s — curto demais e dava 408),
  // keep-alive 30s, qr valido por 180s, retry de requisicao 5s.
  const sock=makeWASocket({version,auth:state,signalRepository,logger:pino({level:'silent'}),
    emitOwnEvents:true, fireInitQueries:true, generateHighQualityLinkPreview:true,
    syncFullHistory:false, markOnlineOnConnect:true,
    connectTimeoutMs:120000, retryRequestDelayMs:5000, qrTimeout:180000,
    keepAliveIntervalMs:30000, defaultQueryTimeoutMs:60000, maxMsgRetryCount:5,
    shouldSyncHistoryMessage:()=>false});
  sock.ev.on('creds.update',saveCreds);
  // IDs das mensagens que o proprio bot enviou: a resposta do bot tambem
  // chega como fromMe (emitOwnEvents:true), e sem isso ela seria confundida
  // com um comando digitado pelo dono no teste do proprio numero.
  const selfSentIds=new Set();
  const _sendMessage=sock.sendMessage.bind(sock);
  // Ritmo humano anti-ban (utils/ritmo.js): pequeno atraso aleatório
  // e presença de digitando antes de cada envio, fila por chat e
  // nada de rajada idêntica — sem mudar nenhum comando.
  sock.sendMessage=async(...a)=>comRitmo(sock,a[0],a[1],async()=>{ try{ aplicarNomeEmConteudo(a[1]); }catch(e){} const r=await _sendMessage(...a); const id=r&&r.key&&r.key.id; if(id){ selfSentIds.add(id); if(selfSentIds.size>200) selfSentIds.delete(selfSentIds.values().next().value); } return r; });
  // O menu clicavel vai por relayMessage: rastreia o ID tambem, pelo
  // mesmo motivo (resposta do bot nao pode virar comando nem loop).
  if(typeof sock.relayMessage==='function'){
    const _relayMessage=sock.relayMessage.bind(sock);
    sock.relayMessage=async(jid,content,opts)=>comRitmo(sock,jid,content,async()=>{ try{ aplicarNomeEmConteudo(content); }catch(e){} const r=await _relayMessage(jid,content,opts); const id=opts&&opts.messageId; if(id){ selfSentIds.add(id); if(selfSentIds.size>200) selfSentIds.delete(selfSentIds.values().next().value); } return r; });
  }
  // $x9: registro do que acontece no grupo (entrou/saiu/removido,
  // virou/perdeu ADM e quem promoveu, fechou/abriu, nome/foto/
  // descricao). So evento de grupo, nunca conteudo de mensagem.
  sock.ev.on('group-participants.update', async (u)=>{
    try{ await require('./utils/x9').registrarParticipantes(sock,u); }catch(e){}
  });
  sock.ev.on('groups.update', async (updates)=>{
    try{ await require('./utils/x9').registrarGrupos(sock,updates); }catch(e){}
  });
  // Bem-vindo e saida automaticos, com foto e texto editavel pelo ADM
  // v2.18.51: cada pessoa num try proprio (uma falha nao cancela as
  // outras), participante string ou objeto, sem buscar metadata
  // duas vezes, e erro no Termux em PT-BR sem stack repetido.
  sock.ev.on('group-participants.update', async (u)=>{
    try{
      if(!u||!u.id||!Array.isArray(u.participants)) return;
      if(u.action!=='add'&&u.action!=='remove') return;
      const wb=require('./utils/bemvindo');
      for(const part of u.participants){
        try{
          const partJid=wb.jidDeParticipante(part)||part;
          if(u.action==='add'){
            try{ require('./utils/atividade').registrarEntrada(u.id, require('./utils/identidade').normalizarJid(partJid)||partJid); }catch(e){}
            await wb.enviar(sock, u.id, 'bemvindo', part, 'o grupo', 'add', u.participants);
            try{
              const atividade=require('./utils/atividade');
              if(atividade.antifakeLigado(u.id)){
                let temFoto=true;
                try{ await sock.profilePictureUrl(partJid,'image'); }catch(e){ temFoto=false; }
                if(!temFoto){
                  await sock.sendMessage(u.id,{text:`🛡️ @${String(partJid).split('@')[0]}, perfil sem foto não pode ficar aqui. Coloca uma foto e volta! 📸`,mentions:[partJid]});
                  try{ await sock.groupParticipantsUpdate(u.id,[partJid],'remove'); }catch(e){}
                }
              }
            }catch(e){}
          } else {
            await wb.enviar(sock, u.id, 'saida', part, 'o grupo', 'remove', u.participants);
          }
        }catch(e){
          try{ require('./utils/bemvindo').logAmigavel('handler-'+u.action+'-'+(e&&e.message),
            `⚠️ ${u.action==='add'?'Bem-vindo':'Saída'} de um membro falhou (${e&&e.message?e.message:e}). O bot segue normal.`); }catch(e2){}
        }
      }
    }catch(e){
      try{ require('./utils/bemvindo').logAmigavel('handler-geral-'+(e&&e.message),
        `⚠️ Erro no bem-vindo/saída (${e&&e.message?e.message:e}). O bot segue normal.`); }catch(e2){}
    }
  });
  let forbidden403Attempts=0;
  // O codigo de pareamento so pode ser pedido quando o WhatsApp responder
  // (evento `qr`): ai o socket ja esta conectado. Pedir antes, logo apos
  // criar o socket, falha com "Connection Closed" e depois 401, porque o
  // WebSocket ainda esta conectando — principalmente no Termux/dados moveis.
  // Pede 1 vez por socket: o `qr` volta a aparecer a cada 180s/20s, mas um
  // codigo novo invalidaria o anterior enquanto a pessoa digita.
  let codigoPedido=false;
  sock.ev.on('connection.update',(u)=>{
    const {connection,lastDisconnect,qr}=u;
    if(qr&&!usePairing&&!sock.authState.creds.registered){ if(qrcode) qrcode.generate(qr,{small:true}); else console.log('QR Code recebido, mas qrcode-terminal nao esta instalado. Rode: npm install qrcode-terminal'); }
    if(qr&&usePairing&&!sock.authState.creds.registered&&!codigoPedido){
      codigoPedido=true;
      (async()=>{
        if(!botNumber){ console.log('⚠️ Numero do bot nao informado.'); codigoPedido=false; return; }
        if(!/^\d{10,15}$/.test(botNumber)){ console.log('⚠️ Numero invalido: +'+botNumber+'. Digite com DDD + numero (ex: 4199999999) ou com DDI + DDD + numero (ex: 55xxxxxxxxxxx). Arrume o .env e rode npm start de novo.'); process.exit(1); }
        terminal.logSistema('Pareamento para o numero do bot ('+terminal.mascararNumero(botNumber)+')');
        terminal.logAviso('O codigo so funciona no WhatsApp DESSE numero. Em outro numero da "Nao foi possivel conectar".');
        try{
          const raw=await sock.requestPairingCode(botNumber);
          const code=(raw||'').match(/.{1,4}/g)?.join('-')||raw;
          terminal.caixaPareamento(code,botNumber);
        }catch(e){
          codigoPedido=false; // tenta de novo quando o `qr` voltar
          terminal.logErro('Pareamento: '+e.message);
          terminal.logSistema('Vou tentar de novo sozinho quando o WhatsApp responder.');
        }
      })();
    }
    if(connection==='open'){ reconnectAttempts=0; forbidden403Attempts=0; terminal.caixaConectado(config.botName,config.prefix); try{ require('./utils/role').iniciarLembretes(sock); }catch(e){} try{ require('./utils/namoro').iniciar(sock); }catch(e){} }
    if(connection==='close'){
      const { Boom } = require('@hapi/boom');
      const reason=new Boom(lastDisconnect?.error)?.output?.statusCode;
      const nomes={ [DisconnectReason.loggedOut]:'Deslogado do WhatsApp', 401:'Sessao expirada', 403:'Acesso proibido (Forbidden)', [DisconnectReason.connectionClosed]:'Conexao fechada', [DisconnectReason.connectionLost]:'Conexao perdida', [DisconnectReason.connectionReplaced]:'Conexao substituida', [DisconnectReason.timedOut]:'Tempo de conexao esgotado (408)', [DisconnectReason.badSession]:'Sessao invalida', [DisconnectReason.restartRequired]:'Reinicio necessario' };
      terminal.logConexao('fechado','Codigo: '+reason+' | '+(nomes[reason]||'Motivo desconhecido'));
      if(reason===403){
        forbidden403Attempts++;
        console.log(`⚠️ Erro 403. Tentativa ${forbidden403Attempts}/3`);
        if(forbidden403Attempts>=3){ console.log('❌ Erro 403 tres vezes. Apagando sessao. Rode npm start de novo para gerar um codigo novo.'); try{ require('fs').rmSync(config.sessionFolder,{recursive:true,force:true}); }catch(e){} process.exit(1); }
        if(reconnectTimer) clearTimeout(reconnectTimer);
        reconnectTimer=setTimeout(()=>startNazu(),5000); return;
      }
      forbidden403Attempts=0;
      if(reason===DisconnectReason.badSession||reason===DisconnectReason.loggedOut){
        console.log('🗑️ Sessao invalida/deslogada. Apagando sessao, vai precisar parear de novo.');
        try{ require('fs').rmSync(config.sessionFolder,{recursive:true,force:true}); }catch(e){}
        escolhaFeita=false; // pergunta o menu e o numero de novo
      }
      if(reason===DisconnectReason.connectionReplaced){ console.log('⚠️ Conexao substituida por outra instancia. Nao vou reconectar para nao brigar com ela.'); return; }
      let delay=5000;
      if(reason===DisconnectReason.timedOut) delay=3000;
      else if(reason===DisconnectReason.connectionLost) delay=2000;
      else if(reason===DisconnectReason.loggedOut||reason===DisconnectReason.badSession) delay=10000;
      terminal.logConexao('reconectando','em '+(delay/1000)+'s... (nao feche o terminal)');
      if(reconnectTimer) clearTimeout(reconnectTimer);
      reconnectTimer=setTimeout(()=>startNazu(),delay);
    }
  });
  // O codigo de pareamento e pedido dentro do `connection.update` acima,
  // quando o evento `qr` chegar (socket ja conectado). Nao pedir aqui.
  sock.ev.on('messages.upsert',async(payload)=>{
    // $x9 aprende o nome de quem fala (so nome) e registra mudanca
    // de nome/foto/descricao/fechar/abrir vinda como stub. Sem
    // travar o tratamento da mensagem.
    try{ const x9=require('./utils/x9'); x9.aprenderDoPayload(payload); x9.registrarStubs(sock,payload).catch(()=>{}); }catch(e){}
    try{ await tratarMensagem(payload); }
    catch(e){
      // Rede de seguranca: erro em qualquer ponto do tratamento
      // NUNCA derruba nem trava o bot. Registra claro no terminal
      // e avisa quem mandou, se der.
      const msgErro=payload&&payload.messages&&payload.messages[0];
      terminal.logErro('Ao tratar mensagem: '+(e&&e.message?e.message:e));
      try{
        const jidErro=msgErro&&msgErro.key&&msgErro.key.remoteJid;
        if(jidErro) await sock.sendMessage(jidErro,{text:'Opa, deu ruim aqui do meu lado 😅 Tenta de novo daqui a pouquinho.'},{quoted:msgErro});
      }catch(e2){}
    }
  });
  async function tratarMensagem({messages}){
    const msg=messages[0]; if(!msg||!msg.message) return;
    const jid=msg.key.remoteJid;
    try{ const idAtiv=require('./utils/identidade').idDoRemetente(msg,sock); if(jid.endsWith('@g.us') && idAtiv && !msg.key.fromMe) require('./utils/atividade').registrar(jid, idAtiv); }catch(e){}
    require('./utils/midia').normalizarMensagem(msg);
    let body=require('./utils/midia').textoDaMensagem(msg.message);
    // prefixo dinamico salvo em database/config.json (carregado aqui porque
    // o teste do proprio numero, logo abaixo, ja precisa dele)
    let prefix=config.prefix; let prefixMsg=''; try{ const c=JSON.parse(fs.readFileSync('./database/config.json','utf-8')); prefix=c.prefix||prefix; prefixMsg=c.prefixMsg||''; }catch(e){}
    // Clique no menu clicavel: vira o comando do submenu escolhido e
    // segue o fluxo normal (moderacao, bloqueio e aluguel valem igual).
    // So IDs de menu conhecidos viram comando; qualquer outro clique
    // e ignorado como mensagem comum.
    try{
      const menuInterativo=require('./utils/menuInterativo');
      const clique=menuInterativo.extrairClique(msg);
      if(clique && menuInterativo.ehMenuClicavel(clique)) body=prefix+clique;
      // Botões do futebol (pênalti PVP): o clique vira a escolha na
      // mesma tela do jogo. A mensagem do clique é apagada do grupo
      // (se o bot for ADM) pra não poluir com a escolha da pessoa.
      const botoesFutebol={'fut_pen_esquerda':'penaltipvp esquerda','fut_pen_meio':'penaltipvp meio',
        'fut_pen_direita':'penaltipvp direita','fut_pen_revanche':'penaltipvp',
        'fut_pen_aceitar':'penaltipvp aceitar','fut_pen_recusar':'penaltipvp recusar','fut_pen_direto':'penaltipvp direto',
        'fut_jogo_aceitar':'jogar aceitar','fut_jogo_recusar':'jogar recusar'};
      if(clique && clique.startsWith('fut_pen_jog_')) botoesFutebol[clique]='penaltipvp jogador '+clique.slice('fut_pen_jog_'.length);
      if(clique && botoesFutebol[clique]){
        body=prefix+botoesFutebol[clique];
        if(jid.endsWith('@g.us')){ try{ await sock.sendMessage(jid,{delete:msg.key}); }catch(e){} }
      }
      // Botões do cassino (sessão): GIRAR DE NOVO continua a sessão
      // no mesmo valor; clique apagado do grupo pra não poluir.
      const botoesCassino={'cassino_girar':'cassino girar','cassino_parar':'cassino parar'};
      if(clique && botoesCassino[clique]){
        body=prefix+botoesCassino[clique];
        if(jid.endsWith('@g.us')){ try{ await sock.sendMessage(jid,{delete:msg.key}); }catch(e){} }
      }
    }catch(e){}
    // Log bonito no terminal: comando/mensagem com nome, grupo,
    // data e hora. Resposta do proprio bot nao entra no log.
    if(!(msg.key.fromMe && selfSentIds.has(msg.key.id))) registrarLogMensagem(sock,msg,jid,body,prefix);
    // Proprio numero do bot usando o bot: o bot ignora mensagens fromMe,
    // MENOS comando digitado pelo dono no proprio numero (com prefixo e
    // ID fora dos sentIds, pra resposta do bot nao dar loop). Vale em
    // qualquer chat: grupo, PV ou conversa consigo mesmo.
    if(msg.key.fromMe && !require('./utils/selftest').isSelfTest(msg, body, prefix, config.ownerNumber, config.botNumber||botNumber, selfSentIds)){
      // Mensagem digitada pelo dono no proprio numero do bot (sem
      // prefixo) nao vira comando, mas TEM que encerrar o AFK dele:
      // antes retornava aqui e o AFK ficava travado pra sempre.
      // Eco/resposta do bot nao conta (sentIds + travas do utils/afk).
      try{
        const afkUtil=require('./utils/afk');
        afkUtil.registrarIdentidade(msg,sock);
        const idsDono=[config.ownerNumber,config.botNumber||botNumber].filter(Boolean).map(n=>String(n).replace(/[^0-9]/g,'')+'@s.whatsapp.net');
        const voltou=afkUtil.registrarVolta(msg,sock,{sentIds:selfSentIds,idsExtras:idsDono});
        if(voltou){
          const idVolta=voltou.jid;
          await sock.sendMessage(jid,{text:afkUtil.painelVoltou(voltou,idVolta),mentions:[idVolta]},{quoted:msg});
        }
      }catch(e){ console.log('Erro AFK fromMe:',e.message); }
      return;
    }
    // Msg propria no grupo nao traz participant: o autor e o proprio bot.
    if(msg.key.fromMe && jid.endsWith('@g.us') && !msg.key.participant) msg.key.participant=require('./utils/identidade').normalizarJid(sock.user?.id)||((config.botNumber||botNumber)?(config.botNumber||botNumber)+'@s.whatsapp.net':undefined);
    // Anti-PV ($antipv, so dono liga): ligado, estranho que mandar
    // mensagem/comando no PV recebe o aviso de proibido e e
    // bloqueado no WhatsApp, antes de XP/comando/conversa. Dono,
    // proprio numero e VIP BOT sao isentos (dentro do utils).
    // Grupo nunca entra aqui.
    if(!jid.endsWith('@g.us') && !msg.key.fromMe){
      try{ if(await require('./utils/antipv').processar(sock,msg)) return; }
      catch(e){ console.log('Erro anti-PV:',e.message); }
    }
    // XP por mensagem: cada mensagem da XP e sobe de nivel (Bronze ate Desafiante).
    // Vale para qualquer mensagem, com ou sem comando. Cooldown de 60s anti-spam.
    // XP so vale para mensagens de outras pessoas: dono (qualquer um
    // dos dois numeros) e o proprio bot NAO ganham XP — o dono ja e
    // nivel maximo (patente DONO Lv.777) e isso evita o nivel de um
    // contar pra todo mundo de novo.
    if(!msg.key.fromMe && !require('./utils/grupo').ehDono(msg,sock)){
    try{
      const nv2=require('./utils/nivel');
      // Identidade real de quem mandou (participant/participantAlt/
      // remoteJidAlt). Sem identidade, NAO credita: creditar no JID
      // do grupo fazia o nivel de um valer pra todo mundo.
      const idXp=require('./utils/identidade').idDoRemetente(msg,sock);
      const res=idXp?nv2.award(idXp, msg.pushName):null;
      if(res&&res.subiu){
        await sock.sendMessage(jid,{text:`🎉 ${msg.pushName||'Você'} subiu para o nível ${res.level}! 🎖️ Rank: ${res.rank.emoji} ${res.rank.nome}`},{quoted:msg});
      }
    }catch(e){}
    }
    // Moderacao, bloqueio e aluguel (nesta ordem, depois do XP):
    // 1) anti-link / anti-flood, 2) grupo bloqueado, 3) aluguel.
    // Mensagem propria (fromMe) e o dono usando o bot do proprio
    // numero: nao sofre moderacao, bloqueio nem aluguel.
    const ehGrupo=jid.endsWith('@g.us');
    const ehComando=body.startsWith(prefix);
    const nomeCmd=ehComando?normalizarNome(body.slice(prefix.length).trim().split(/\s+/)[0]||''):'';
    const semPrefixo=normalizarNome(body.trim());
    const ehPalavraPrefixo=['prefixo','prefix','qual o prefixo','qual e o prefixo','qual é o prefixo'].includes(semPrefixo);
    // Contadores do $perfil/$rankativo: mensagens, comandos e
    // figurinhas por pessoa/grupo (figurinha normal, com som ou
    // Lottie conta no contador de figurinhas).
    if(ehGrupo && !msg.key.fromMe){
      try{ const idPerfil=require('./utils/identidade').idDoRemetente(msg,sock);
        const ehFigurinha=require('./utils/midia').ehFigurinha(msg.message);
        if(idPerfil) require('./utils/atividade').registrarMensagem(jid, idPerfil, {comando:ehComando, figurinha:ehFigurinha, nome:msg.pushName||''});
      }catch(e){}
    }
    const grupoUtil=require('./utils/grupo');
    const ehDono=grupoUtil.ehDono(msg,sock);
    // Mute1/mute2 (so ADM aplica): mute1 apaga tudo que a pessoa
    // mandar; mute2 bane se ela mandar qualquer coisa. Vale pra
    // mensagem comum e pra comando, antes de qualquer outra coisa.
    // ADM e dono nunca sofrem mute (checado dentro do utils/mute).
    if(ehGrupo && !msg.key.fromMe && !ehDono){
      try{ if(await require('./utils/mute').processar(sock,msg)) return; }
      catch(e){ console.log('Erro mute:',e.message); }
    }
    if(ehGrupo && !msg.key.fromMe && !ehDono){
      // Anti-payment: flood de pagamento invisível (marca geral
      // escondido, ADM não vê nem apaga na mão). O bot enxerga o
      // tipo cru da mensagem, apaga e bane quem mandou. Vem
      // ligado por padrão; $antipayment off desliga no grupo.
      try{ if(await require('./utils/antipayment').processar(sock,msg)) return; }
      catch(e){ console.log('Erro anti-payment:',e.message); }
      // Anti-link: vale para qualquer mensagem em grupo. Se agiu
      // (apagou/removeu/avisou), a mensagem nao vira comando.
      try{ if(await require('./utils/antilink').processar(sock,msg,body)) return; }
      catch(e){ console.log('Erro anti-link:',e.message); }
      // Anti-midia ($antifigurinha/$antiaudio/$antifoto/$antivideo)
      // e anti-palavra: apaga a mensagem de quem nao e ADM e avisa.
      try{ if(await require('./utils/antimidia').processar(sock,msg,body)) return; }
      catch(e){ console.log('Erro anti-midia:',e.message); }
      // Anti-flood: conta a mensagem; quem flooda e avisado uma vez
      // e fica com os comandos travados por 60 segundos.
      try{
        const antiflood=require('./utils/antiflood');
        if(antiflood.ligado(jid)){
          const sender=require('./utils/identidade').idDoRemetente(msg,sock);
          if(sender && !(await grupoUtil.ehAdmin(sock,jid,sender))){
            const r=antiflood.registrar(jid,sender);
            if(r.flood){
              await sock.sendMessage(jid,{text:`🌊 @${grupoUtil.digitos(sender)}, calma com o flood! Seus comandos ficaram travados por 60 segundos.`,mentions:[sender]});
            }
            if(r.travado && (ehComando||ehPalavraPrefixo)) return;
          }
        }
      }catch(e){ console.log('Erro anti-flood:',e.message); }
    }
    // Grupo bloqueado pelo dono: silencio total, so o dono usa
    // (pra poder desbloquear com $desbloqueargrupo).
    if(ehGrupo && !ehDono){
      try{ if(require('./utils/bloqueio').bloqueado(jid)) return; }catch(e){}
    }
    // AFK funcional: se quem mandou estava ausente, o AFK sai
    // sozinho e o bot avisa que voltou (o proprio $afk/$ausente
    // nao conta como volta; eco do bot, reentrega, evento interno
    // e os primeiros segundos tambem nao — travas no utils/afk,
    // era isso que mandava "BEM VINDO DE VOLTA" 1s depois do
    // $afk). Se a mensagem marca alguem ausente no grupo, mostra
    // o painel de usuario ausente com o tempo (anti-spam de 60s
    // por pessoa/grupo dentro do utils/afk).
    if(!msg.key.fromMe || ehDono){
      try{
        const afkUtil=require('./utils/afk');
        afkUtil.registrarIdentidade(msg,sock);
        const ehCmdAfk=ehComando && (nomeCmd==='afk' || nomeCmd==='ausente');
        if(!ehCmdAfk){
          const idsDono=ehDono?[config.ownerNumber,config.botNumber||botNumber].filter(Boolean).map(n=>String(n).replace(/[^0-9]/g,'')+'@s.whatsapp.net'):[];
          const voltou=afkUtil.registrarVolta(msg,sock,{sentIds:selfSentIds,idsExtras:idsDono});
          if(voltou){
            const idVolta=require('./utils/identidade').idDoRemetente(msg,sock)||voltou.jid;
            await sock.sendMessage(jid,{text:afkUtil.painelVoltou(voltou,idVolta),mentions:[idVolta]},{quoted:msg});
          }
        }
        if(ehGrupo && !ehCmdAfk){
          for(const aviso of afkUtil.avisosDeMencao(msg,sock,jid)){
            await sock.sendMessage(jid,{text:aviso.texto,mentions:aviso.mentions},{quoted:msg});
          }
        }
      }catch(e){ console.log('Erro AFK:',e.message); }
    }
    // Eleicao (modelo antigo): mensagem so com o numero do
    // candidato no grupo conta como voto. Antes do aluguel, pra
    // voto nunca ser barrado em silencio.
    if(!ehComando && !msg.key.fromMe){
      try{ if(await require('./utils/eleicao').processarVotoNumero(sock,msg,body)) return; }
      catch(e){ console.log('Erro voto eleicao:',e.message); }
    }
    // Gartic: com rodada ativa no grupo, a resposta sem prefixo
    // conta como chute. Antes do aluguel (a rodada só abre por
    // comando, que ja passou pelo aluguel) e sem flood: chute
    // errado nao responde nada.
    if(!ehComando && !msg.key.fromMe){
      try{ const g=require('./utils/gartic');
        if(g.temRodada(jid) && await g.processarChute(sock,msg,body)) return;
      }catch(e){ console.log('Erro gartic:',e.message); }
    }
    // Desafio de pênalti PVP: o desafiado responde "sim"/"não" sem
    // prefixo. Antes do aluguel, senao em grupo sem aluguel o
    // aceite era barrado em silencio e o jogo nunca comecava.
    if(!ehComando && !msg.key.fromMe){
      try{ const fut=require('./utils/futebol');
        if(fut.temPenaltiAtivo(jid) && await fut.processarRespostaFutebol(sock,msg,body)) return;
      }catch(e){ console.log('Erro penalti aceite:',e.message); }
    }
    // Aluguel: grupo sem aluguel ativo nao executa comando; responde
    // o aviso curto uma vez por comando. Excecoes: dono e $aluguel.
    // PV nao tem aluguel. Moderacao acima continua valendo.
    if(ehGrupo && !ehDono){
      try{
        const aluguel=require('./utils/aluguel');
        if(aluguel.sistemaLigado() && !aluguel.ativo(jid)){
          if(ehComando && nomeCmd!=='aluguel' && !(nomeCmd==='penaltipvp' && require('./utils/futebol').temPenaltiAtivo(jid))){
            await sock.sendMessage(jid,{text:aluguel.avisoSemAluguel()},{quoted:msg});
            return;
          }
          if(ehPalavraPrefixo){
            await sock.sendMessage(jid,{text:aluguel.avisoSemAluguel()},{quoted:msg});
            return;
          }
          if(!ehComando) return; // sem resposta inteligente sem aluguel
        }
      }catch(e){ console.log('Erro aluguel:',e.message); }
    }
    // Pedido de namoro/casamento ($namorar/$casar): a pessoa que
    // recebeu responde so "sim" ou "nao", SEM prefixo. So quem
    // recebeu pode responder (outra pessoa falando sim/nao nao
    // buga nada); pedido expira em 5 minutos com aviso. Vem depois
    // do aluguel (grupo sem aluguel nem cria pedido) e antes da
    // conversa automatica, pra resposta nao virar pergunta pra IA.
    if(!ehComando && !msg.key.fromMe){
      try{ if(await require('./utils/namoro').processarResposta(sock,msg,body)) return; }
      catch(e){ console.log('Erro namoro:',e.message); }
      // Desafio de pênalti PVP: desafiado responde "sim"/"não" sem
      // prefixo, igual ao namoro (só quem foi desafiado).
      try{ if(await require('./utils/futebol').processarRespostaFutebol(sock,msg,body)) return; }
      catch(e){ console.log('Erro penalti aceite:',e.message); }
    }
    // Modo lento / so ADM ($slowmode, $soadm): vale so pra comando
    // em grupo, dono e ADM passam direto.
    if(ehGrupo && ehComando && !ehDono && !msg.key.fromMe && !(nomeCmd==='penaltipvp' && require('./utils/futebol').temPenaltiAtivo(jid))){
      try{
        const novos4=require('./utils/novos4');
        const cfgGrupo=novos4.configGrupo(jid);
        if(cfgGrupo.soadm || cfgGrupo.slowmode>0){
          const idRem=require('./utils/identidade').idDoRemetente(msg,sock);
          const ehAdm=idRem?await grupoUtil.ehAdmin(sock,jid,idRem):false;
          if(!ehAdm){
            if(cfgGrupo.soadm){
              // Avisa curto, sem floodar: no maximo 1 aviso por
              // pessoa a cada 60s; depois disso, silencio total.
              const chaveAviso=jid+':'+(idRem||'');
              if(Date.now()-(soadmAviso.get(chaveAviso)||0)>=60000){
                soadmAviso.set(chaveAviso,Date.now());
                await sock.sendMessage(jid,{text:'🛡️ Neste grupo só ADM pode usar o bot agora. Fala com um administrador! 😉'},{quoted:msg});
              }
              return;
            }
            if(idRem && !novos4.podeComandar(jid,idRem,cfgGrupo.slowmode)) return;
          }
        }
      }catch(e){ console.log('Erro slowmode/soadm:',e.message); }
    }
    // Anti-flood de COMANDOS por pessoa ($antifloodcmd): rajada de
    // comandos em 8s bloqueia so quem floodou por 2 min (padrao),
    // com um aviso so. Dono e ADM isentos; voto ($votar), escolha
    // de penalti em andamento e o proprio $antifloodcmd nunca
    // bloqueiam. Resposta sem prefixo (voto por numero, sim/nao)
    // nem chega aqui, porque so conta comando com prefixo.
    if(ehComando && !msg.key.fromMe && !ehDono && commands.has(nomeCmd)
      && nomeCmd!=='antifloodcmd' && nomeCmd!=='antifloodcomando' && nomeCmd!=='votar'
      && !(nomeCmd==='penaltipvp' && require('./utils/futebol').temPenaltiAtivo(jid))){
      try{
        const afc=require('./utils/antifloodcmd');
        if(afc.config(ehGrupo?jid:null).on){
          const sender=require('./utils/identidade').idDoRemetente(msg,sock);
          const ehAdm=ehGrupo&&sender?await grupoUtil.ehAdmin(sock,jid,sender):false;
          if(sender && !ehAdm){
            const r=afc.registrar(jid,grupoUtil.digitos(sender)||sender);
            if(r.bloqueado){
              if(r.avisar){
                const texto=r.grupo
                  ? `⏳ Muita gente usando comando ao mesmo tempo, @${grupoUtil.digitos(sender)}! Espera uns segundos e tenta de novo.`
                  : `⏳ Calma aí, @${grupoUtil.digitos(sender)}! Flood de comando: espera ${Math.max(1,Math.round(r.restanteSeg/60))}min pra usar comando de novo.`;
                await sock.sendMessage(jid,{text:texto,mentions:[sender]},{quoted:msg});
              }
              return;
            }
          }
        }
      }catch(e){ console.log('Erro anti-flood de comando:',e.message); }
    }
    // prefixo dinamico ja carregado acima, antes do teste do proprio numero
    // Sem prefixo: mandar so "prefixo" e o bot responde com a mensagem editavel (estilo M4 BOT)
    if(ehPalavraPrefixo){
      const { responder } = require('./utils/header');
      const texto=(prefixMsg||'Caramba usaram meus comandos e nn sabe o prefixo toma logo isso {prefix}').replaceAll('{prefix}',prefix).replaceAll('{prefixo}',prefix);
      await responder(sock, jid, msg, texto);
      return;
    }
    // Resposta inteligente (conversa automatica): se a mensagem NAO e
    // comando e (a) responde a uma mensagem enviada pelo proprio bot OU
    // (b) menciona o JID do bot, o texto vira pergunta para a IA.
    // Cooldown 20s por usuario. Se a IA falhar, silencio (sem spam).
    // Ignora vazio ou mais de 500 chars. Sem loop: fromMe ja foi
    // filtrado antes (salvo selftest, que so vale para comandos com
    // prefixo), e comandos com prefixo nao entram aqui.
    // $conversa off desliga isso (ADM no grupo = so aquele grupo;
    // dono no PV = global): desligado, o bot so responde comandos.
    const textoLimpo=body.trim();
    if(textoLimpo && textoLimpo.length<=500 && !body.startsWith(prefix) && require('./utils/conversa').ligada(jid)){
      const ctx=msg.message.extendedTextMessage?.contextInfo;
      const citouBot=!!(ctx&&ctx.quotedMessage&&ctx.stanzaId&&selfSentIds.has(ctx.stanzaId));
      const botNum=(sock.user?.id||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'');
      const mencionouBot=!!(botNum&&(ctx?.mentionedJid||[]).some(j=>(j||'').replace(/[^0-9]/g,'')===botNum));
      if(citouBot||mencionouBot){
        const idUsuario=require('./utils/identidade').idDoRemetente(msg,sock)||jid;
        const agora=Date.now();
        if(agora-(iaCooldown.get(idUsuario)||0)>=20000){
          iaCooldown.set(idUsuario,agora);
          try{ const {perguntar}=require('./utils/ia'); const resp=await perguntar(textoLimpo); if(resp) await sock.sendMessage(jid,{text:resp},{quoted:msg}); }catch(e){}
        }
      }
    }
    if(!body.startsWith(prefix)) return;
    const parts=body.slice(prefix.length).trim().split(/\s+/); const name=normalizarNome(parts[0]); const args=parts.slice(1);
    const cmd=commands.get(name);
    if(!cmd){
      // Comando desconhecido: sugere os mais parecidos com porcentagem
      // de semelhanca ("voce quis dizer"). Grupo bloqueado e grupo sem
      // aluguel ja retornaram nos hooks acima, entao aqui so chega onde
      // comando executaria mesmo.
      const sugestoes=require('./utils/sugestao').sugerir(name,commands);
      const texto=require('./utils/vida').desconhecido(name,prefix,sugestoes,config.botName);
      await sock.sendMessage(jid,{text:texto},{quoted:msg});
      return;
    }
    try{ await cmd.run(sock,msg,args); }
    catch(e){
      terminal.logErro('Comando '+prefix+name+': '+(e&&e.message?e.message:e));
      try{ await sock.sendMessage(jid,{text:`Opa, deu ruim no comando ${prefix}${name} 😅 Tenta de novo aí, e se continuar avisa o dono com $bug.`},{quoted:msg}); }catch(e2){}
    }
  }
  return sock;
}
async function startNazu(){
  if(isReconnecting){ console.log('⚠️ Reconexao ja em andamento, ignorando chamada duplicada...'); return; }
  isReconnecting=true;
  try{ await start(); }
  catch(e){
    reconnectAttempts++;
    console.log(`❌ Erro ao iniciar o bot (tentativa ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}): ${e.message}`);
    if(reconnectAttempts>=MAX_RECONNECT_ATTEMPTS){ console.log('❌ Maximo de tentativas atingido. Rode npm start de novo.'); process.exit(1); }
    const delay=Math.min(RECONNECT_DELAY_BASE*Math.pow(1.5,reconnectAttempts-1),60000);
    console.log(`🔄 Tentando de novo em ${Math.round(delay/1000)}s...`);
    if(reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer=setTimeout(()=>startNazu(),delay);
  } finally { isReconnecting=false; }
}
process.on('uncaughtException',e=>terminal.logErro('Bot continua ligado: '+e.message));
process.on('unhandledRejection',e=>terminal.logErro('Bot continua ligado: '+(e?.message||e)));
startNazu();
