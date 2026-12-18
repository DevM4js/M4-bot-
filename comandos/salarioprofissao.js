// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const TABELA = {
 'programador':['💻 Programador(a)','R$ 4.500 a R$ 18.000','Depende do nível: júnior começa menor, sênior/especialista voa.'],
 'medico':['🩺 Médico(a)','R$ 10.000 a R$ 40.000+','Plantão e especialidade mudam tudo.'],
 'professor':['🍎 Professor(a)','R$ 2.500 a R$ 9.000','Rede pública, particular e nível de ensino pesam muito.'],
 'engenheiro':['⚙️ Engenheiro(a)','R$ 6.000 a R$ 20.000','Área (civil, software, petróleo) manda no valor.'],
 'advogado':['⚖️ Advogado(a)','R$ 4.000 a R$ 30.000+','Escritório próprio e área de atuação fazem a diferença.'],
 'enfermeiro':['💉 Enfermeiro(a)','R$ 3.500 a R$ 9.000','Hospital, plantão e especialização contam.'],
 'designer':['🎨 Designer','R$ 3.000 a R$ 12.000','Portfólio forte = salário forte.'],
 'motorista':['🚗 Motorista','R$ 2.200 a R$ 6.000','App, caminhão ou particular: cada um tem seu teto.'],
 'vendedor':['🛍️ Vendedor(a)','R$ 1.800 a R$ 10.000+','Comissão é o jogo: quem vende bem, ganha bem.'],
 'pedreiro':['🧱 Pedreiro','R$ 2.500 a R$ 7.000','Por diária ou empreitada, experiência vale ouro.'],
 'eletricista':['⚡ Eletricista','R$ 2.800 a R$ 8.000','Autônomo bom nunca fica sem serviço.'],
 'mecanico':['🔧 Mecânico(a)','R$ 2.500 a R$ 8.000','Especialista em injeção/diesel ganha mais.'],
 'cabeleireiro':['✂️ Cabeleireiro(a)','R$ 2.000 a R$ 9.000','Clientela fiel é o verdadeiro salário.'],
 'cozinheiro':['👨‍🍳 Cozinheiro(a)/Chef','R$ 2.200 a R$ 15.000','Chef de restaurante famoso joga em outra liga.'],
 'policial':['👮 Policial','R$ 4.000 a R$ 14.000','Varia por estado e corporação.'],
 'bombeiro':['🚒 Bombeiro(a)','R$ 4.000 a R$ 12.000','Varia por estado e patente.'],
 'dentista':['🦷 Dentista','R$ 5.000 a R$ 25.000+','Consultório próprio muda o jogo.'],
 'psicologo':['🧠 Psicólogo(a)','R$ 3.500 a R$ 15.000','Agenda cheia de atendimentos particulares rende bem.'],
 'arquiteto':['🏛️ Arquiteto(a)','R$ 4.500 a R$ 18.000','Projeto autoral e nome no mercado pesam.'],
 'jornalista':['📰 Jornalista','R$ 3.000 a R$ 12.000','TV, portal ou assessoria: mundos diferentes.'],
 'streamer':['🎮 Streamer','R$ 0 a R$ 100.000+','O céu é o limite — e o chão também. Constância é tudo.'],
 'entregador':['🛵 Entregador(a)','R$ 1.800 a R$ 5.500','Horas rodadas e cidade fazem a conta.'],
 'faxineiro':['🧹 Profissional de limpeza','R$ 1.600 a R$ 4.500','Diárias em casas fixas rendem mais que registro.'],
 'farmaceutico':['💊 Farmacêutico(a)','R$ 3.800 a R$ 9.000','Indústria paga mais que balcão.'],
};
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
module.exports = { name: 'salarioprofissao', aliases: [], description: 'Faixa salarial aproximada de uma profissão',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const busca = norm(args.join(' '));
  if (!busca) { await responder(sock, jid, msg, '💰 *SALÁRIO DA PROFISSÃO*\n━━━━━━━━━━━━━━━\n📌 Exemplo: $salarioprofissao programador\n\nProfissões na tabela:\n' + Object.values(TABELA).map(v => v[0]).join(' • ') + '\n\n⚠️ Valores aproximados (Brasil), só pra ter noção!'); return; }
  const chave = Object.keys(TABELA).find(k => k === busca || k.startsWith(busca) || busca.startsWith(k));
  if (!chave) { await responder(sock, jid, msg, '💰 *SALÁRIO DA PROFISSÃO*\n━━━━━━━━━━━━━━━\n🤔 Não achei essa profissão na tabela ainda.\nTenta: programador, medico, professor, engenheiro, vendedor...\nOu manda $salarioprofissao sem nada pra ver a lista!'); return; }
  const [nome, faixa, obs] = TABELA[chave];
  await responder(sock, jid, msg, '💰 *SALÁRIO DA PROFISSÃO*\n━━━━━━━━━━━━━━━\n' + nome + '\n💵 Faixa aproximada: *' + faixa + '/mês*\n💬 ' + obs + '\n\n⚠️ Valor aproximado, varia por cidade, experiência e empresa.');
 } };
