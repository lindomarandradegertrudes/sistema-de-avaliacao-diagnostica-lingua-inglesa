/**
 * Reescrita da TDA (1ª chance de recuperação).
 * Depois da correção, quem ficou abaixo de 10 refaz o texto usando o feedback do professor.
 * - O professor abre a reescrita por turma, com tempo (como a TDA com tempo). Aberturas: "<id>#r|turma".
 * - O editor começa com o texto original; o trabalho é salvo no servidor (RascunhosEntrega, "<id>#r")
 *   e o aluno continua de qualquer Chromebook na próxima abertura.
 * - Dá para atualizar a reescrita até o professor corrigir. Em grupo, o grupo reescreve um texto só.
 * - Aba Reescritas: uma linha por aluno (individual) ou grupo, com as mesmas colunas da aba Entregas
 *   e, depois, a correção da reescrita (correcao_json, corrigido_em).
 * Também aqui: o professor digita o texto entregue no papel, que fica como a 1ª entrega (origem "papel").
 */

const SUFIXO_REESCRITA = '#r';
const MINUTOS_REESCRITA_PADRAO = 60;

function idReescrita_(id) { return String(id) + SUFIXO_REESCRITA; }

function lerReescritas_() { return lerEntregasDaAba_('Reescritas'); }

/** Pode reescrever: a TDA foi corrigida e a nota da TDA ficou abaixo de 10 (100%). */
function podeReescrever_(q, correcao) {
  return !!(correcao && q.status !== 'rascunho' && Number(correcao.percentual) < 100);
}

/**
 * De quem é a reescrita: a mesma "unidade" da entrega (o aluno ou o grupo).
 * Devolve { grupo, membros, linha (a reescrita já enviada, ou null), chave (do rascunho no servidor) }.
 */
function donoReescrita_(q, aluno, entregas, reescritas) {
  const r = reescritas.filter(function (x) { return x.questionario_id === q.id && x.membros.indexOf(aluno.email) !== -1; })[0];
  if (r) return { grupo: r.grupo, membros: r.membros, linha: r, chave: r.grupo != null ? 'g:' + r.turma + ':' + r.grupo : aluno.email };
  const e = entregas.filter(function (x) { return x.questionario_id === q.id && x.membros.indexOf(aluno.email) !== -1; })[0];
  if (e) return { grupo: e.grupo, membros: e.membros, linha: null, chave: e.grupo != null ? 'g:' + e.turma + ':' + e.grupo : aluno.email };
  if (q.tda.modo === 'grupo') {
    const g = grupoAtualDoAluno_(aluno.email, aluno.turma);
    if (g) return { grupo: g.numero, membros: g.membros, linha: null, chave: 'g:' + aluno.turma + ':' + g.numero };
  }
  return { grupo: null, membros: [aluno.email], linha: null, chave: aluno.email };
}

/** A reescrita está aberta para a turma? { aberta, restanteMs, ate }. */
function aberturaReescrita_(q, turma, tolerancia) {
  const a = lerAberturas_()[idReescrita_(q.id) + '|' + turma];
  const agora = Date.now();
  const aberta = !!(a && a.aberto_ate + (tolerancia || 0) > agora);
  return { aberta: aberta, restanteMs: aberta ? Math.max(0, a.aberto_ate - agora) : null,
    ate: aberta ? Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm') : '' };
}

function motivoReescritaFechada_(q, turma) {
  const a = lerAberturas_()[idReescrita_(q.id) + '|' + turma];
  if (!a) return 'a turma ' + turma + ' ainda não foi aberta para a reescrita';
  return 'a reescrita da turma ' + turma + ' fechou às ' + Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm');
}

function rascunhoPublico_(r) {
  return r && !rascunhoVazio_(r) ? { titulo: r.titulo, texto: r.formato === 'html' ? limparHtmlTda_(r.texto) : r.texto, formato: r.formato,
    atualizado_em: r.atualizado_em, atualizado_por: r.atualizado_por } : null;
}

/** O que o aluno vê da reescrita na tela da TDA (ou null, se ele não pode reescrever). */
function reescritaParaAluno_(q, aluno, correcao, entregas, nomes) {
  if (!podeReescrever_(q, correcao)) return null;
  const dono = donoReescrita_(q, aluno, entregas, lerReescritas_());
  const corrigida = !!(dono.linha && dono.linha.corrigido_em);
  const ab = aberturaReescrita_(q, aluno.turma, 0);
  const cr = correcaoReescritaDe_(dono.linha, aluno.email);
  if (cr && cr.feedback) {
    cr.feedback = Object.assign({}, cr.feedback, {
      versao_corrigida: q.tda.mostrarCorrigida === true ? cr.feedback.versao_corrigida : '',
      estudar: (cr.feedback.estudar || []).map(function (s) { return Object.assign({}, s, { nome: nomeHabilidade_(s.habilidade).replace(/^Base: /, '') }); }),
    });
  }
  return {
    aberta: ab.aberta && !corrigida, restanteMs: ab.restanteMs, ate: ab.ate, corrigida: corrigida, correcao: cr,
    entrega: dono.linha ? entregaPublica_(dono.linha, nomes) : null,
    rascunho: corrigida ? null : rascunhoPublico_(lerRascunhoEntrega_(idReescrita_(q.id), dono.chave)),
  };
}

/** Confere tudo antes de salvar/enviar a reescrita. Devolve { aluno, q, dono }. */
function reescritaAbertaDoAluno_(id) {
  const aluno = alunoAtual_();
  const q = buscarTda_(id);
  if (q.serie !== serieDaTurma_(aluno.turma)) throw new Error('Esta TDA não é da sua série.');
  const correcao = correcaoDe_(lerRespostas_().filter(function (r) { return r.questionario_id === id && r.email === aluno.email; })[0]);
  if (!podeReescrever_(q, correcao)) throw new Error('A reescrita é para quem teve a TDA corrigida com nota menor que 10.');
  const dono = donoReescrita_(q, aluno, lerEntregas_(), lerReescritas_());
  if (dono.linha && dono.linha.corrigido_em) throw new Error('A sua reescrita já foi corrigida pelo professor e não pode mais ser alterada.');
  if (!aberturaReescrita_(q, aluno.turma, TOLERANCIA_ENVIO_MS).aberta) {
    throw new Error('A reescrita não está aberta agora (' + motivoReescritaFechada_(q, aluno.turma) + '): o seu trabalho continua guardado neste Chromebook.');
  }
  return { aluno: aluno, q: q, dono: dono };
}

function textoDaReescrita_(dados) {
  const html = dados.formato === 'html';
  const texto = html ? limparHtmlTda_(dados.texto) : String(dados.texto || '').trim().slice(0, 20000);
  if (texto.length > MAX_HTML_TDA) throw new Error('O texto ficou muito longo.');
  return { texto: html && !textoPuroTda_(texto) ? '' : texto, formato: html ? 'html' : '',
    titulo: String(dados.titulo || '').replace(/\s+/g, ' ').trim().slice(0, 200) };
}

/** Salvamento automático da reescrita (no máximo a cada 1 minuto, como a TDA com tempo). */
function alunoSalvarRascunhoReescrita(id, dados) {
  const x = reescritaAbertaDoAluno_(id);
  const t = textoDaReescrita_(dados || {});
  gravarRascunhoEntrega_(idReescrita_(x.q.id), x.dono.chave, { titulo: t.titulo, texto: t.texto, formato: t.formato, link: '', anexos: [] }, x.aluno.email);
  return { salvo_em: Utilities.formatDate(new Date(), FUSO, 'HH:mm') };
}

/** Envia (ou atualiza) a reescrita. Vale até o professor corrigir. */
function alunoEnviarReescrita(id, dados) {
  dados = dados || {};
  const x = reescritaAbertaDoAluno_(id);
  const q = x.q, aluno = x.aluno;
  const t = textoDaReescrita_(dados);
  if (!t.texto) throw new Error('Escreva o seu texto antes de enviar a reescrita.');
  comTrava_(function () {
    // Dentro da trava, com leitura fresca: ninguém corrigiu nem enviou no meio do caminho.
    const dono = donoReescrita_(q, aluno, lerEntregas_(), lerReescritas_());
    if (dono.linha && dono.linha.corrigido_em) throw new Error('A sua reescrita já foi corrigida pelo professor e não pode mais ser alterada.');
    const atual = dono.linha;
    const saidas = atual ? atual.saidas : {};
    const novas = normalizarSaidas_(q.monitorar ? dados.saidas : null);
    const antes = saidas[aluno.email] || { vezes: 0, segundos: 0 };
    saidas[aluno.email] = { vezes: antes.vezes + novas.vezes, segundos: antes.segundos + novas.segundos };
    const agora = new Date();
    const linha = linhaDe_('Reescritas', {
      questionario_id: id, turma: aluno.turma, grupo: dono.grupo == null ? '' : dono.grupo, membros: dono.membros.join(','),
      email: aluno.email, texto: t.texto, link: '', anexos_json: '[]', titulo: t.titulo, formato: t.formato,
      enviado_em: atual ? atual.enviado_em : agora, atualizado_em: agora, saidas_json: JSON.stringify(saidas), origem: '',
    });
    const aba = garantirAba_('Reescritas');
    if (atual) aba.getRange(atual._linha, 1, 1, linha.length).setValues([linha]);
    else aba.appendRow(linha);
  });
  // Enviada: o rascunho do servidor fica vazio (a reescrita enviada passa a ser a versão em uso).
  gravarRascunhoEntrega_(idReescrita_(q.id), x.dono.chave, { titulo: '', texto: '', formato: '', link: '', anexos: [] }, aluno.email);
  return alunoAbrirTda(id);
}

// ============================================================
// Professor: abrir/encerrar por turma e digitar o texto do papel
// ============================================================

/** { turma: { aberta, ate } } da reescrita desta TDA. */
function aberturasReescritaDaTda_(q) {
  const ab = lerAberturas_();
  const agora = Date.now();
  const res = {};
  // Inclui a turma TESTE (Aluno Teste do professor), por último.
  listarTurmas_().filter(function (t) { return t.serie === q.serie; })
    .sort(function (a, b) { return (ehTurmaTeste_(a.turma) ? 1 : 0) - (ehTurmaTeste_(b.turma) ? 1 : 0); }).forEach(function (t) {
    const a = ab[idReescrita_(q.id) + '|' + t.turma];
    res[t.turma] = a && a.aberto_ate > agora ? { aberta: true, ate: Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm') } : { aberta: false, ate: '' };
  });
  return res;
}

function profAbrirReescritaTurmas(id, turmas, minutos) {
  exigirProfessor_();
  const q = buscarTda_(id);
  const min = Math.round(Number(minutos) || MINUTOS_REESCRITA_PADRAO);
  if (min < 5 || min > 600) throw new Error('Escolha entre 5 e 600 minutos.');
  const validas = listarTurmas_().filter(function (t) { return t.serie === q.serie; }).map(function (t) { return t.turma; });
  const alvo = (turmas || []).map(String).filter(function (t) { return validas.indexOf(t) !== -1; });
  if (!alvo.length) throw new Error('Marque pelo menos uma turma do ' + q.serie + ' ano.');
  comTrava_(function () { gravarAberturas_(idReescrita_(q.id), alvo, Date.now() + min * 60 * 1000); });
  return { aberturasReescrita: aberturasReescritaDaTda_(q) };
}

function profEncerrarReescritaTurmas(id, turmas) {
  exigirProfessor_();
  const q = buscarTda_(id);
  const alvo = (turmas || []).map(String);
  if (!alvo.length) throw new Error('Marque pelo menos uma turma.');
  comTrava_(function () { gravarAberturas_(idReescrita_(q.id), alvo, Date.now()); });
  return { aberturasReescrita: aberturasReescritaDaTda_(q) };
}

/**
 * O professor digita o texto entregue no papel: vira a 1ª entrega do aluno (ou do grupo), marcada como "papel".
 * Pode ser editado depois. Não substitui uma entrega feita online. grupo: número do grupo (TDA em grupo) ou null.
 */
function profDigitarEntregaPapel(id, turma, emails, grupo, titulo, texto) {
  exigirProfessor_();
  const q = buscarTda_(id);
  turma = String(turma);
  if (!listarTurmas_().some(function (t) { return t.turma === turma && t.serie === q.serie; })) throw new Error('Turma inválida para esta TDA.');
  const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); }).filter(String);
  if (!alvos.length) throw new Error('Nenhum aluno selecionado.');
  const turmaDe = {};
  lerTabela_('Alunos').forEach(function (a) { turmaDe[String(a.email).toLowerCase()] = String(a.turma); });
  if (alvos.some(function (e) { return turmaDe[e] !== turma; })) throw new Error('Há um aluno que não é da turma ' + turma + '. Recarregue a página.');
  const txt = String(texto || '').replace(/\r/g, '').trim().slice(0, 20000);
  if (!txt) throw new Error('Digite (ou cole) o texto entregue no papel.');
  const tit = String(titulo || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const nGrupo = grupo == null || grupo === '' ? null : Number(grupo);
  comTrava_(function () {
    const atuais = lerEntregas_().filter(function (e) {
      return e.questionario_id === id && e.membros.some(function (m) { return alvos.indexOf(m) !== -1; });
    });
    if (atuais.length > 1) throw new Error('Estes alunos têm entregas diferentes. Corrija um de cada vez.');
    const atual = atuais[0];
    if (atual && atual.origem !== 'papel') throw new Error('Já existe uma entrega online: o texto do papel não a substitui.');
    const agora = new Date();
    const linha = linhaDe_('Entregas', {
      questionario_id: id, turma: turma, grupo: atual ? (atual.grupo == null ? '' : atual.grupo) : (nGrupo == null ? '' : nGrupo),
      membros: (atual ? atual.membros : alvos).join(','), email: atual ? atual.email : alvos[0],
      texto: txt, link: '', anexos_json: '[]', titulo: tit, formato: '',
      enviado_em: atual ? atual.enviado_em : agora, atualizado_em: agora, saidas_json: '{}', origem: 'papel',
    });
    const aba = garantirAba_('Entregas');
    if (atual) aba.getRange(atual._linha, 1, 1, linha.length).setValues([linha]);
    else aba.appendRow(linha);
  });
  const nova = lerEntregas_().filter(function (e) { return e.questionario_id === id && e.membros.indexOf(alvos[0]) !== -1; })[0];
  return Object.assign(entregaResumoProf_(nova, nomesPorEmail_()), { texto: nova.texto, formato: nova.formato });
}

// ============================================================
// Etapa 2: correção da reescrita (vale a maior nota entre a TDA e a reescrita)
// ============================================================

/** Notas das reescritas corrigidas: { "questionario|email": percentual }. Usado em lerRespostas_. */
function notasReescrita_(lista) {
  const res = {};
  const juntar = function (qid, c) {
    Object.keys(c || {}).forEach(function (email) {
      const p = Number(c[email] && c[email].percentual);
      if (!isNaN(p)) res[String(qid) + '|' + email] = p;
    });
  };
  // Reescritas já lidas nesta ação: usa as mesmas (não lê a aba de novo).
  if (lista) { lista.forEach(function (r) { if (r.correcao) juntar(r.questionario_id, r.correcao); }); return res; }
  if (!planilha_().getSheetByName('Reescritas')) return res;
  lerTabela_('Reescritas').forEach(function (l) {
    if (!l.correcao_json) return;
    let c = null;
    try { c = JSON.parse(l.correcao_json); } catch (e) { return; }
    juntar(l.questionario_id, c);
  });
  return res;
}

/** Correção da reescrita de um aluno no formato de correcaoDe_ (ou null). */
function correcaoReescritaDe_(rw, email) {
  const x = rw && rw.correcao && rw.correcao[email];
  if (!x) return null;
  const d = x.detalhe || {};
  return { pontuacao: x.pontuacao, total: x.total, percentual: x.percentual, respondido_em: x.corrigido_em || rw.corrigido_em,
    niveis: d.rubrica || [], comentario: d.comentario || '', feedback: d.feedback || null };
}

/** Reescrita para a lista de Resultados: o resumo da entrega, a correção de cada aluno e quando foi corrigida. */
function resumoReescritaProf_(e, nomes) {
  const correcoes = {};
  e.membros.forEach(function (m) { const c = correcaoReescritaDe_(e, m); if (c) correcoes[m] = c; });
  return Object.assign(entregaResumoProf_(e, nomes), { corrigido_em: e.corrigido_em, correcoes: correcoes });
}

function profCorrigirReescrita(id, emails, niveis, comentario, feedback) {
  return comTempos_(function () { return comLeiturasDaTrava_(function () { return profCorrigirReescrita_(id, emails, niveis, comentario, feedback); }); });
}

function profCorrigirReescrita_(id, emails, niveis, comentario, feedback) {
  exigirProfessor_();
  const q = buscarTda_(id);
  const n = q.tda.rubrica.length;
  if (!Array.isArray(niveis) || niveis.length !== n) throw new Error('Marque um nível em todos os ' + n + ' critérios.');
  const lv = niveis.map(function (v) { return Number(v); });
  if (lv.some(function (v) { return [1, 2, 3, 4].indexOf(v) === -1; })) throw new Error('Marque um nível em todos os critérios.');
  const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); }).filter(String);
  if (!alvos.length) throw new Error('Nenhum aluno selecionado.');
  const soma = lv.reduce(function (s, v) { return s + v; }, 0);
  const detalhe = { rubrica: lv, comentario: String(comentario || '').trim().slice(0, 5000) };
  const fb = q.tda.modo === 'grupo' ? null : validarFeedbackIa_(feedback, q);
  if (fb) detalhe.feedback = fb;
  const agora = Utilities.formatDate(new Date(), FUSO, 'dd/MM/yyyy HH:mm');
  comTrava_(function () {
    const rw = lerReescritas_().filter(function (r) { return r.questionario_id === id && r.membros.indexOf(alvos[0]) !== -1; })[0];
    if (!rw) throw new Error('Este aluno não enviou reescrita.');
    if (alvos.some(function (e) { return rw.membros.indexOf(e) === -1; })) throw new Error('Há um aluno que não é desta reescrita. Recarregue a página.');
    const corr = rw.correcao || {};
    alvos.forEach(function (e) {
      corr[e] = { pontuacao: soma, total: 4 * n, percentual: Math.round((soma / (4 * n)) * 1000) / 10, detalhe: detalhe, corrigido_em: agora };
    });
    const col = CABECALHOS.Reescritas.indexOf('correcao_json') + 1;
    // Corrigida: a reescrita fecha para o aluno (não dá mais para atualizar).
    garantirAba_('Reescritas').getRange(rw._linha, col, 1, 2).setValues([[JSON.stringify(corr), rw.corrigido_em || agora]]);
    apagarRascunhosIa_(idReescrita_(id), alvos);
  });
  return resultadosParciaisTda_(id, alvos, [], { reescrita: true, semRascunhoIa: alvos });
}

/** Apaga a correção da reescrita (dos alunos marcados). Sem nenhuma correção, a reescrita volta a poder ser atualizada. */
function profApagarCorrecaoReescrita(id, emails) {
  exigirProfessor_();
  buscarTda_(id);
  const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); }).filter(String);
  comTrava_(function () {
    const rw = lerReescritas_().filter(function (r) { return r.questionario_id === id && r.membros.indexOf(alvos[0]) !== -1; })[0];
    if (!rw) throw new Error('Este aluno não enviou reescrita.');
    const corr = rw.correcao || {};
    alvos.forEach(function (e) { delete corr[e]; });
    const vazio = !Object.keys(corr).length;
    const col = CABECALHOS.Reescritas.indexOf('correcao_json') + 1;
    garantirAba_('Reescritas').getRange(rw._linha, col, 1, 2).setValues([[vazio ? '' : JSON.stringify(corr), vazio ? '' : rw.corrigido_em]]);
  });
  return resultadosParciaisTda_(id, alvos, [], { reescrita: true });
}

/** Reescritas individuais ainda não corrigidas, com o texto puro (para a correção com IA). */
function textosReescritaParaIa_(qid) {
  const res = {};
  lerReescritas_().filter(function (e) { return e.questionario_id === qid && e.grupo == null && !(e.correcao && e.correcao[e.membros[0]]); })
    .forEach(function (e) {
      const texto = e.formato === 'html' ? textoPuroTda_(e.texto) : String(e.texto || '').trim();
      res[e.membros[0]] = { titulo: e.titulo, texto: texto, palavras: (texto.match(/[A-Za-zÀ-ÿ']+/g) || []).length };
    });
  return res;
}
