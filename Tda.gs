/**
 * TDAs (Tarefas de Desempenho Autêntico): entrega pelo aluno (texto, link, anexos),
 * correção pelo professor com rubrica de 4 níveis e retorno da correção ao aluno.
 * A nota vai para a aba Respostas e entra na média do nível com o mesmo peso de um questionário.
 */

const MODOS_TDA = ['individual', 'grupo'];
const MAX_ANEXOS = 3;
const MAX_BYTES_ANEXO = 10 * 1024 * 1024;

function validarTda_(t, serie) {
  t = t || {};
  const texto = function (v) { return String(v || '').trim(); };
  const lista = function (v) {
    return (Array.isArray(v) ? v : String(v || '').split('\n')).map(texto).filter(String);
  };
  const tda = {
    modo: MODOS_TDA.indexOf(t.modo) !== -1 ? t.modo : 'individual',
    situacao: texto(t.situacao),
    produto: texto(t.produto),
    tarefas: lista(t.tarefas),
    criterios: lista(t.criterios),
    canva: t.canva !== false,
    // Habilidades do Mapa que a TDA cobra (1 a 3): a recuperação é montada com elas.
    habilidades: validarHabilidadesTda_(t.habilidades, serie),
    // Correção com apoio da IA (opcional): mostrar a versão corrigida ao aluno e orientações do professor para o pedido.
    mostrarCorrigida: t.mostrarCorrigida === true,
    obsIa: texto(t.obsIa).slice(0, 2000),
    rubrica: (Array.isArray(t.rubrica) ? t.rubrica : []).map(function (r) {
      // soProfessor: critério que a IA não avalia pelo texto (ex.: apresentação oral); fica fora do pedido da correção com IA.
      return { criterio: texto(r.criterio), n4: texto(r.n4), n3: texto(r.n3), n2: texto(r.n2), n1: texto(r.n1), soProfessor: r.soProfessor === true };
    }).filter(function (r) { return r.criterio; }),
  };
  if (!tda.situacao) throw new Error('Preencha a situação-problema da TDA.');
  if (!tda.produto) throw new Error('Preencha o produto final da TDA.');
  if (!tda.rubrica.length) throw new Error('A TDA precisa de pelo menos um critério na rubrica.');
  tda.rubrica.forEach(function (r, i) {
    if (!r.n4 || !r.n3 || !r.n2 || !r.n1) throw new Error('Rubrica, critério ' + (i + 1) + ' ("' + r.criterio + '"): descreva os 4 níveis.');
  });
  return tda;
}

/** O botão do Canva, o campo de link e os anexos aparecem se a chave geral e a opção da TDA permitirem. */
function canvaLiberado_(q, cfg) {
  const geral = String((cfg || lerConfig_()).canva_tda || 'SIM').toUpperCase();
  return geral !== 'NÃO' && geral !== 'NAO' && !(q.tda && q.tda.canva === false);
}

function buscarTda_(id) {
  const q = buscarQuestionario_(id);
  if (q.tipo !== 'tda' || !q.tda) throw new Error('Esta atividade não é uma TDA.');
  return q;
}

function lerEntregas_() { return lerEntregasDaAba_('Entregas'); }

/** Entregas (aba Entregas) ou reescritas (aba Reescritas): as mesmas colunas, e a correção da reescrita. */
function lerEntregasDaAba_(nome) {
  prepararAba_(nome);
  return lerTabela_(nome).map(function (e) {
    let anexos = [];
    let saidas = {};
    let correcao = null;
    try { anexos = e.anexos_json ? JSON.parse(e.anexos_json) : []; } catch (err) { /* ignora */ }
    try { saidas = e.saidas_json ? JSON.parse(e.saidas_json) : {}; } catch (err) { /* ignora */ }
    try { correcao = e.correcao_json ? JSON.parse(e.correcao_json) : null; } catch (err) { /* ignora */ }
    return {
      origem: String(e.origem || ''), correcao: correcao, corrigido_em: String(e.corrigido_em || ''),
      _linha: e._linha, questionario_id: String(e.questionario_id), turma: String(e.turma),
      grupo: e.grupo === '' ? null : Number(e.grupo),
      membros: String(e.membros || '').split(',').map(function (m) { return m.trim().toLowerCase(); }).filter(String),
      email: String(e.email).toLowerCase(), texto: String(e.texto || ''), link: String(e.link || ''),
      anexos: anexos, enviado_em: String(e.enviado_em), atualizado_em: String(e.atualizado_em),
      saidas: saidas, titulo: String(e.titulo || ''), formato: String(e.formato || ''),
    };
  });
}

/** Grupo mais recente do aluno na turma: { numero, membros:[emails] } ou null. */
function grupoAtualDoAluno_(email, turma) {
  const linhas = lerGrupos_().filter(function (g) { return g.turma === turma; });
  if (!linhas.length) return null;
  const mes = linhas.map(function (g) { return g.mes; }).sort().pop();
  const doMes = linhas.filter(function (g) { return g.mes === mes; });
  const meu = doMes.filter(function (g) { return g.email === email; })[0];
  if (!meu) return null;
  return { numero: meu.grupo, membros: doMes.filter(function (g) { return g.grupo === meu.grupo; }).map(function (g) { return g.email; }) };
}

/** Grupos mais recentes de cada turma: { turma: [{numero, membros}] } */
function gruposAtuaisPorTurma_() {
  const res = {};
  const ultimo = {};
  const linhas = lerGrupos_();
  linhas.forEach(function (g) { if (!ultimo[g.turma] || g.mes > ultimo[g.turma]) ultimo[g.turma] = g.mes; });
  linhas.filter(function (g) { return g.mes === ultimo[g.turma]; }).forEach(function (g) {
    res[g.turma] = res[g.turma] || {};
    (res[g.turma][g.grupo] = res[g.turma][g.grupo] || []).push(g.email);
  });
  Object.keys(res).forEach(function (t) {
    res[t] = Object.keys(res[t]).map(Number).sort(function (a, b) { return a - b; })
      .map(function (n) { return { numero: n, membros: res[t][n] }; });
  });
  return res;
}

function nomesPorEmail_() {
  const m = {};
  lerTabela_('Alunos').forEach(function (a) { m[String(a.email).toLowerCase()] = String(a.nome); });
  return m;
}

function correcaoDe_(r) {
  if (!r) return null;
  const d = r.detalhe || {};
  return {
    // percentual = nota da TDA; final = a que vale (a maior entre a TDA e a recuperação).
    pontuacao: r.pontuacao, total: r.total, percentual: r.percentual_tda, final: r.percentual, recuperacao: r.recuperacao, reescrita: r.reescrita == null ? null : r.reescrita,
    respondido_em: r.respondido_em,
    niveis: d.rubrica || [], comentario: d.comentario || '', feedback: d.feedback || null,
  };
}

/** incluirSaidas: só o professor vê as saídas da tela de cada integrante. */
function entregaPublica_(e, nomes, incluirSaidas) {
  if (!e) return null;
  const pub = {
    turma: e.turma, grupo: e.grupo, membros: e.membros.map(function (m) { return { email: m, nome: nomes[m] || m }; }),
    enviadoPor: e.origem === 'papel' ? 'professor (texto do papel)' : nomes[e.email] || e.email, origem: e.origem || '', titulo: e.titulo, formato: e.formato,
    texto: e.formato === 'html' ? limparHtmlTda_(e.texto) : e.texto, link: e.link,
    anexos: e.anexos.map(function (a) { return { id: a.id, nome: a.nome, url: a.url }; }),
    enviado_em: e.enviado_em, atualizado_em: e.atualizado_em,
  };
  if (incluirSaidas) pub.saidas = e.saidas;
  return pub;
}

// ============================================================
// Anexos no Drive do professor
// ============================================================

function pastaAnexos_(q) {
  let raiz = null;
  const idRaiz = propriedade_('PASTA_ANEXOS_ID');
  if (idRaiz) { try { raiz = DriveApp.getFolderById(idRaiz); } catch (e) { raiz = null; } }
  if (!raiz) {
    raiz = DriveApp.createFolder('English Learning App – Anexos das TDAs');
    gravarPropriedade_('PASTA_ANEXOS_ID', raiz.getId());
  }
  const nome = q.serie + ' ano – ' + q.titulo;
  const existentes = raiz.getFoldersByName(nome);
  return existentes.hasNext() ? existentes.next() : raiz.createFolder(nome);
}

function salvarAnexos_(q, arquivos, prefixo) {
  if (!arquivos.length) return [];
  const pasta = pastaAnexos_(q);
  return arquivos.map(function (a) {
    const bytes = Utilities.base64Decode(String(a.base64 || ''));
    if (!bytes.length) throw new Error('O arquivo "' + a.nome + '" está vazio.');
    if (bytes.length > MAX_BYTES_ANEXO) throw new Error('O arquivo "' + a.nome + '" passa de 10 MB.');
    const nome = prefixo + ' – ' + String(a.nome || 'anexo').slice(0, 120);
    const arquivo = pasta.createFile(Utilities.newBlob(bytes, a.tipo || 'application/octet-stream', nome));
    return { id: arquivo.getId(), nome: String(a.nome || 'anexo'), url: arquivo.getUrl() };
  });
}

// ============================================================
// Área do aluno
// ============================================================

/** TDAs da série do aluno: abertas, ou já entregues/corrigidas (mesmo que encerradas). */
function alunoTdas_(email, turma) {
  const serie = serieDaTurma_(turma);
  const entregas = lerEntregas_();
  const aberturas = lerAberturas_();
  const agora = Date.now();
  const respostas = lerRespostas_().filter(function (r) { return r.email === email; });
  const recs = lerRecuperacoes_().filter(function (r) { return r.email === email; });
  const reescritas = lerReescritas_().filter(function (r) { return r.membros.indexOf(email) !== -1; });
  return lerQuestionarios_()
    .filter(function (q) { return q.tipo === 'tda' && q.serie === serie && q.status !== 'rascunho'; })
    .map(function (q) {
      const corr = respostas.filter(function (r) { return r.questionario_id === q.id; })[0];
      const ent = entregas.filter(function (e) { return e.questionario_id === q.id && e.membros.indexOf(email) !== -1; })[0];
      // TDA com tempo: só está aberta quando o professor abre para a turma (e fecha sozinha).
      const ab = q.tempo ? aberturas[q.id + '|' + turma] : null;
      const abertaAgora = q.status === 'aberto' && (!q.tempo || !!(ab && ab.aberto_ate > agora));
      return {
        id: q.id, titulo: q.titulo, mes: q.mes, modo: q.tda.modo, aberta: abertaAgora, cor: q.cor,
        comTempo: q.tempo > 0, aguardando: q.tempo > 0 && q.status === 'aberto' && !abertaAgora,
        ate: abertaAgora && q.tempo ? Utilities.formatDate(new Date(ab.aberto_ate), FUSO, 'HH:mm') : '',
        situacao: corr ? 'corrigida' : ent ? 'enviada' : 'pendente',
        nota: corr ? corr.percentual : null,
        nota_tda: corr ? corr.percentual_tda : null,
        // 2ª chance: na lista, só aparece quando está liberada agora (para esta TDA), com o horário.
        recuperacao: (function () {
          const r = recs.filter(function (x) { return x.questionario_id === q.id; })[0];
          if (!r) return null;
          const liberada = r.liberado_ate > agora;
          return { liberada: liberada, ate: liberada ? Utilities.formatDate(new Date(r.liberado_ate), FUSO, 'HH:mm') : '' };
        })(),
        reescrita: (function () {
          if (!podeReescrever_(q, corr ? { percentual: corr.percentual_tda } : null)) return null;
          const rw = reescritas.filter(function (r) { return r.questionario_id === q.id; })[0];
          const a = aberturas[idReescrita_(q.id) + '|' + turma];
          const aberta = !!(a && a.aberto_ate > agora) && !(rw && rw.corrigido_em);
          return { aberta: aberta, ate: aberta ? Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm') : '', enviada: !!rw, corrigida: !!(rw && rw.corrigido_em) };
        })(),
      };
    })
    .filter(function (t) { return t.aberta || t.aguardando || t.situacao !== 'pendente'; })
    .sort(function (a, b) { return b.mes.localeCompare(a.mes); });
}

/** Medida por dentro na aba ⚡ Desempenho (comTempos_). */
function alunoAbrirTda(id) {
  return comTempos_(function () { return alunoAbrirTdaMedido_(id); });
}

function alunoAbrirTdaMedido_(id) {
  return comLeituraUnica_(function () { return alunoAbrirTda_(id); });
}

function alunoAbrirTda_(id) {
  const aluno = alunoAtual_();
  const q = buscarTda_(id);
  if (q.serie !== serieDaTurma_(aluno.turma) || q.status === 'rascunho') throw new Error('Esta TDA não está disponível para você.');
  const nomes = nomesPorEmail_();
  const entrega = lerEntregas_().filter(function (e) { return e.questionario_id === id && e.membros.indexOf(aluno.email) !== -1; })[0];
  const correcao = correcaoDe_(lerRespostas_().filter(function (r) { return r.questionario_id === id && r.email === aluno.email; })[0]);
  // A versão corrigida só vai ao aluno se a TDA permitir.
  if (correcao && correcao.feedback) {
    correcao.feedback = Object.assign({}, correcao.feedback, {
      versao_corrigida: q.tda.mostrarCorrigida === true ? correcao.feedback.versao_corrigida : '',
      estudar: (correcao.feedback.estudar || []).map(function (s) { return Object.assign({}, s, { nome: nomeHabilidade_(s.habilidade).replace(/^Base: /, '') }); }),
    });
  }
  const grupo = q.tda.modo === 'grupo' ? grupoAtualDoAluno_(aluno.email, aluno.turma) : null;
  const ab = aberturaTda_(q, aluno.turma, 0);
  const rasc = ab.comTempo ? lerRascunhoEntrega_(q.id, chaveRascunhoEntrega_(q, aluno)) : null;
  return {
    id: q.id, titulo: q.titulo, aberta: ab.aberta, modo: q.tda.modo, monitorar: q.monitorar, canva: canvaLiberado_(q),
    // Com tempo: até que horas está aberta, quanto falta e o rascunho salvo no servidor (continua de qualquer Chromebook).
    comTempo: ab.comTempo, restanteMs: ab.restanteMs, ate: ab.ate,
    rascunho: rasc && !rascunhoVazio_(rasc) ? { titulo: rasc.titulo, texto: rasc.formato === 'html' ? limparHtmlTda_(rasc.texto) : rasc.texto, formato: rasc.formato,
      link: rasc.link, anexos: rasc.anexos.map(function (a) { return { id: a.id, nome: a.nome }; }), atualizado_em: rasc.atualizado_em, atualizado_por: rasc.atualizado_por } : null,
    situacao: q.tda.situacao, produto: q.tda.produto, tarefas: q.tda.tarefas, criterios: q.tda.criterios,
    // A rubrica só é mostrada ao aluno depois da correção, junto com os níveis que ele recebeu.
    rubrica: correcao ? q.tda.rubrica : null,
    correcao: correcao,
    entrega: entregaPublica_(entrega, nomes),
    grupo: grupo ? { numero: grupo.numero, nomes: grupo.membros.map(function (m) { return nomes[m] || m; }) } : null,
    recuperacao: recuperacaoDoAluno_(q.id, aluno.email),
    reescrita: reescritaParaAluno_(q, aluno, correcao, lerEntregas_(), nomes),
  };
}

/**
 * Envia (ou reenvia) a TDA. dados: { texto, link, manterAnexos:[ids], arquivos:[{nome, tipo, base64}] }.
 * No modo grupo, a entrega vale para todo o grupo e qualquer integrante pode atualizá-la.
 */
/** Medida por dentro na aba ⚡ Desempenho (comTempos_). */
function alunoEnviarTda(id, dados) {
  return comTempos_(function () { return alunoEnviarTdaMedido_(id, dados); });
}

function alunoEnviarTdaMedido_(id, dados) {
  const aluno = alunoAtual_();
  const q = buscarTda_(id);
  if (q.serie !== serieDaTurma_(aluno.turma)) throw new Error('Esta TDA não é da sua série.');
  // Fechada na 1ª leitura? Confere de novo sem cache antes de recusar, e diz o motivo.
  if (q.status !== 'aberto' || (q.tempo && !aberturaTda_(q, aluno.turma, TOLERANCIA_ENVIO_MS).aberta)) {
    const c = tdaAbertaConferida_(q, aluno.turma, TOLERANCIA_ENVIO_MS);
    if (c.q.status !== 'aberto') throw new Error('Esta TDA não está mais recebendo entregas (' + c.motivo + ').');
    if (!c.aberta) throw new Error('A TDA não está aberta agora (' + c.motivo + '): o seu trabalho continua salvo para a próxima aula.');
  }
  const chaveRasc = q.tempo ? chaveRascunhoEntrega_(q, aluno) : '';
  const rasc = q.tempo ? lerRascunhoEntrega_(q.id, chaveRasc) : null;

  const html = dados.formato === 'html';
  const texto = html ? limparHtmlTda_(dados.texto) : String(dados.texto || '').trim().slice(0, 20000);
  if (texto.length > MAX_HTML_TDA) throw new Error('O texto ficou muito longo. Divida em partes ou anexe um arquivo.');
  const titulo = String(dados.titulo || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const temTexto = !!(html ? textoPuroTda_(texto) : texto);
  // Com o Canva bloqueado nesta TDA, não aparecem o campo de link nem os anexos: nenhum link ou arquivo novo é aceito.
  const liberado = canvaLiberado_(q);
  const link = liberado ? String(dados.link || '').trim() : '';
  if (link && !/^https?:\/\/\S+$/i.test(link)) throw new Error('O link precisa começar com http:// ou https://');
  const novos = liberado && Array.isArray(dados.arquivos) ? dados.arquivos : [];
  const manter = Array.isArray(dados.manterAnexos) ? dados.manterAnexos.map(String) : [];

  const nomes = nomesPorEmail_();
  comTrava_(function () {
    const jaCorrigida = lerRespostasLinhas_().some(function (r) { return r.questionario_id === id && r.email === aluno.email; });
    if (jaCorrigida) throw new Error('Esta TDA já foi corrigida pelo professor e não pode mais ser alterada.');

    const entregas = lerEntregas_();
    const atual = entregas.filter(function (e) { return e.questionario_id === id && e.membros.indexOf(aluno.email) !== -1; })[0];
    let grupo = null;
    let membros = [aluno.email];
    if (atual) {
      grupo = atual.grupo;
      membros = atual.membros;
    } else if (q.tda.modo === 'grupo') {
      const g = grupoAtualDoAluno_(aluno.email, aluno.turma);
      if (g) { grupo = g.numero; membros = g.membros; }
    }

    // Bloqueado: os anexos já enviados antes ficam guardados.
    // Na TDA com tempo, os anexos do rascunho (já no Drive) também podem ser mantidos.
    const disponiveis = (atual ? atual.anexos : []).concat(rasc ? rasc.anexos : []);
    const anexosMantidos = disponiveis.filter(function (a) { return !liberado || manter.indexOf(a.id) !== -1; });
    if (anexosMantidos.length + novos.length > MAX_ANEXOS) throw new Error('Envie no máximo ' + MAX_ANEXOS + ' anexos.');
    if (!temTexto && !link && !anexosMantidos.length && !novos.length) throw new Error('Escreva sua resposta, cole um link ou anexe um arquivo.');

    const prefixo = aluno.turma + (grupo ? ' – Grupo ' + grupo : ' – ' + (nomes[aluno.email] || aluno.email));
    const anexos = anexosMantidos.concat(salvarAnexos_(q, novos, prefixo));
    // Saídas da tela: soma o que este aluno informou agora ao que já estava registrado para ele.
    const saidas = atual ? atual.saidas : {};
    const novasSaidas = normalizarSaidas_(q.monitorar ? dados.saidas : null);
    const anteriores = saidas[aluno.email] || { vezes: 0, segundos: 0 };
    saidas[aluno.email] = { vezes: anteriores.vezes + novasSaidas.vezes, segundos: anteriores.segundos + novasSaidas.segundos };
    const agora = new Date();
    const linha = linhaDe_('Entregas', {
      questionario_id: id, turma: aluno.turma, grupo: grupo === null ? '' : grupo, membros: membros.join(','),
      email: aluno.email, texto: temTexto ? texto : '', link: link, anexos_json: JSON.stringify(anexos), titulo: titulo, formato: html ? 'html' : '',
      enviado_em: atual ? aba_('Entregas').getRange(atual._linha, 9).getValue() : agora, atualizado_em: agora,
      saidas_json: JSON.stringify(saidas),
    });
    const aba = garantirAba_('Entregas');
    if (atual) aba.getRange(atual._linha, 1, 1, linha.length).setValues([linha]);
    else aba.appendRow(linha);
  });
  // Enviada: o rascunho do servidor fica vazio (a entrega passa a ser a versão em uso).
  if (rasc) gravarRascunhoEntrega_(q.id, chaveRasc, { titulo: '', texto: '', formato: '', link: '', anexos: [] }, aluno.email);
  return alunoAbrirTda(id);
}

// ============================================================
// TDA com tempo (aberta por turma) e rascunho salvo no servidor
// ============================================================

/** Situação da TDA para a turma: { comTempo, aberta, restanteMs, ate }. tolerancia (ms): salvar/enviar logo depois do fim. */
function aberturaTda_(q, turma, tolerancia) {
  if (q.status !== 'aberto') return { comTempo: q.tempo > 0, aberta: false, restanteMs: null, ate: '' };
  if (!q.tempo) return { comTempo: false, aberta: true, restanteMs: null, ate: '' };
  const a = lerAberturas_()[q.id + '|' + turma];
  const agora = Date.now();
  const aberta = !!(a && a.aberto_ate + (tolerancia || 0) > agora);
  return { comTempo: true, aberta: aberta, restanteMs: aberta ? Math.max(0, a.aberto_ate - agora) : null,
    ate: aberta ? Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm') : '' };
}

/** Dono do rascunho: o aluno (individual) ou o grupo ("g:turma:número"), igual à entrega. Guardado 10 min (lê a aba Entregas). */
function chaveRascunhoEntrega_(q, aluno) {
  const k = 'chaveRasc:' + q.id + ':' + aluno.email;
  let guardada = null;
  try { guardada = CacheService.getScriptCache().get(k); } catch (e) { /* sem cache */ }
  if (guardada) return guardada;
  const chave = calcularChaveRascunho_(q, aluno);
  try { CacheService.getScriptCache().put(k, chave, 600); } catch (e) { /* sem cache */ }
  return chave;
}

function calcularChaveRascunho_(q, aluno) {
  const atual = lerEntregas_().filter(function (e) { return e.questionario_id === q.id && e.membros.indexOf(aluno.email) !== -1; })[0];
  if (atual) return atual.grupo != null ? 'g:' + atual.turma + ':' + atual.grupo : aluno.email;
  if (q.tda.modo === 'grupo') {
    const g = grupoAtualDoAluno_(aluno.email, aluno.turma);
    if (g) return 'g:' + aluno.turma + ':' + g.numero;
  }
  return aluno.email;
}

function lerRascunhoEntrega_(qid, chave) {
  prepararAba_('RascunhosEntrega');
  const linhas = lerTabela_('RascunhosEntrega').filter(function (l) { return String(l.questionario_id) === qid && String(l.chave) === chave; });
  const l = linhas[linhas.length - 1]; // se dois do grupo criaram ao mesmo tempo, vale a última
  if (!l) return null;
  let anexos = [];
  try { anexos = JSON.parse(l.anexos_json || '[]'); } catch (e) { /* ignora */ }
  return { _linha: l._linha, titulo: String(l.titulo || ''), texto: String(l.texto || ''), formato: String(l.formato || ''), link: String(l.link || ''),
    anexos: anexos, atualizado_em: String(l.atualizado_em), atualizado_por: String(l.atualizado_por || '') };
}

function rascunhoVazio_(r) { return !r.titulo && !r.texto && !r.link && !r.anexos.length; }

/**
 * Grava o rascunho (cria ou atualiza a linha). Sem a trava única: cada rascunho é de um aluno ou grupo,
 * as linhas nunca são apagadas (enviar só esvazia) e, no grupo, vale o último salvamento.
 */
function gravarRascunhoEntrega_(qid, chave, r, email, atualLido) {
  const atual = atualLido === undefined ? lerRascunhoEntrega_(qid, chave) : atualLido;
  const linha = linhaDe_('RascunhosEntrega', {
    questionario_id: qid, chave: chave, titulo: r.titulo, texto: r.texto, formato: r.formato, link: r.link,
    anexos_json: JSON.stringify(r.anexos || []), atualizado_em: new Date(), atualizado_por: nomesPorEmail_()[email] || email,
  });
  const aba = garantirAba_('RascunhosEntrega');
  if (atual) aba.getRange(atual._linha, 1, 1, linha.length).setValues([linha]);
  else aba.appendRow(linha);
}

/** Por que a TDA não está aberta para a turma (vai na mensagem do aluno e na aba ⚡ Desempenho). */
function motivoTdaFechada_(q, turma) {
  if (q.status !== 'aberto') return 'a TDA está ' + ({ encerrado: 'encerrada', rascunho: 'em rascunho' }[q.status] || '"' + q.status + '"');
  const a = lerAberturas_()[q.id + '|' + turma];
  if (!a) return 'a turma ' + turma + ' não foi aberta';
  return 'a turma ' + turma + ' fechou às ' + Utilities.formatDate(new Date(a.aberto_ate), FUSO, 'HH:mm');
}

/**
 * A TDA está aberta para a turma? Se a 1ª leitura disser que não, confere de novo direto na planilha
 * (sem cache) antes de recusar: uma cópia desatualizada não pode bloquear o aluno.
 * Devolve { q (a versão conferida), aberta, motivo }.
 */
function tdaAbertaConferida_(q, turma, tolerancia) {
  if (q.status === 'aberto' && aberturaTda_(q, turma, tolerancia).aberta) return { q: q, aberta: true, motivo: '' };
  invalidarCacheAba_('Questionarios');
  invalidarCacheAba_('Aberturas');
  const fresco = buscarTda_(q.id);
  const aberta = fresco.status === 'aberto' && aberturaTda_(fresco, turma, tolerancia).aberta;
  return { q: fresco, aberta: aberta, motivo: aberta ? '' : motivoTdaFechada_(fresco, turma) };
}

/** Confere que a TDA com tempo está aberta para a turma do aluno (com a tolerância de envio). */
function tdaComTempoAberta_(id) {
  const aluno = alunoAtual_();
  const q = buscarTda_(id);
  if (q.serie !== serieDaTurma_(aluno.turma)) throw new Error('Esta TDA não é da sua série.');
  if (!q.tempo) throw new Error('Esta TDA não tem tempo de abertura.');
  const c = tdaAbertaConferida_(q, aluno.turma, TOLERANCIA_ENVIO_MS);
  if (!c.aberta) throw new Error('A TDA não está aberta agora (' + c.motivo + '): o rascunho não foi salvo no servidor, mas continua guardado neste Chromebook.');
  return { aluno: aluno, q: c.q };
}

/** Salvamento automático do texto, título e link (TDA com tempo). */
/** Medida por dentro na aba ⚡ Desempenho (comTempos_). */
function alunoSalvarRascunhoTda(id, dados) {
  return comTempos_(function () { return alunoSalvarRascunhoTdaMedido_(id, dados); });
}

function alunoSalvarRascunhoTdaMedido_(id, dados) {
  const x = tdaComTempoAberta_(id);
  const q = x.q, aluno = x.aluno;
  dados = dados || {};
  const html = dados.formato === 'html';
  const texto = html ? limparHtmlTda_(dados.texto) : String(dados.texto || '').trim().slice(0, 20000);
  if (texto.length > 49000) throw new Error('O texto ficou muito longo para salvar. Divida em partes ou anexe um arquivo.');
  const link = canvaLiberado_(q) ? String(dados.link || '').trim().slice(0, 500) : '';
  const chave = chaveRascunhoEntrega_(q, aluno);
  const atual = lerRascunhoEntrega_(q.id, chave);
  gravarRascunhoEntrega_(q.id, chave, {
    titulo: String(dados.titulo || '').replace(/\s+/g, ' ').trim().slice(0, 200), texto: html && !textoPuroTda_(texto) ? '' : texto,
    formato: html ? 'html' : '', link: link, anexos: atual ? atual.anexos : [],
  }, aluno.email, atual || null);
  return { salvo_em: Utilities.formatDate(new Date(), FUSO, 'HH:mm') };
}

/** Anexo escolhido: sobe na hora para a pasta da TDA no Drive e fica no rascunho. */
function alunoAnexarRascunhoTda(id, arquivo) {
  const x = tdaComTempoAberta_(id);
  const q = x.q, aluno = x.aluno;
  if (!canvaLiberado_(q)) throw new Error('Esta TDA não aceita anexos.');
  const chave = chaveRascunhoEntrega_(q, aluno);
  const atual = lerRascunhoEntrega_(q.id, chave) || { titulo: '', texto: '', formato: '', link: '', anexos: [] };
  if (atual.anexos.length >= MAX_ANEXOS) throw new Error('No máximo ' + MAX_ANEXOS + ' anexos.');
  const nomes = nomesPorEmail_();
  const prefixo = aluno.turma + (chave.indexOf('g:') === 0 ? ' – Grupo ' + chave.split(':')[2] : ' – ' + (nomes[aluno.email] || aluno.email));
  const novos = salvarAnexos_(q, [arquivo], prefixo);
  // Relê depois do upload (o colega do grupo pode ter salvo enquanto o arquivo subia).
  const r = lerRascunhoEntrega_(q.id, chave) || atual;
  r.anexos = r.anexos.concat(novos).slice(0, MAX_ANEXOS);
  gravarRascunhoEntrega_(q.id, chave, r, aluno.email);
  return { anexos: r.anexos.map(function (a) { return { id: a.id, nome: a.nome }; }) };
}

function alunoRemoverAnexoRascunhoTda(id, anexoId) {
  const x = tdaComTempoAberta_(id);
  const chave = chaveRascunhoEntrega_(x.q, x.aluno);
  const r = lerRascunhoEntrega_(x.q.id, chave);
  if (!r) return { anexos: [] };
  r.anexos = r.anexos.filter(function (a) { return a.id !== String(anexoId); });
  gravarRascunhoEntrega_(x.q.id, chave, r, x.aluno.email);
  return { anexos: r.anexos.map(function (a) { return { id: a.id, nome: a.nome }; }) };
}

// ============================================================
// Painel do professor
// ============================================================

function profTdaResultados(id) {
  return comTempos_(function () { return comLeituraUnica_(function () { return profTdaResultados_(id); }); });
}

function profTdaResultados_(id) {
  exigirLeitura_();
  const q = buscarTda_(id);
  delete q._linha;
  const nomes = nomesPorEmail_();
  const turmas = listarTurmas_().filter(function (t) { return t.serie === q.serie; }).map(function (t) { return t.turma; });
  const respostas = lerRespostas_().filter(function (r) { return r.questionario_id === id; });
  const alunos = lerTabela_('Alunos')
    .filter(function (a) { return turmas.indexOf(String(a.turma)) !== -1; })
    .map(function (a) {
      const email = String(a.email).toLowerCase();
      return { email: email, nome: String(a.nome), turma: String(a.turma),
        correcao: correcaoDe_(respostas.filter(function (r) { return r.email === email; })[0]) };
    });
  const grupos = gruposAtuaisPorTurma_();
  const gruposSerie = {};
  turmas.forEach(function (t) { gruposSerie[t] = grupos[t] || []; });
  return {
    questionario: q, turmas: turmas, alunos: alunos, grupos: gruposSerie,
    entregas: lerEntregas_().filter(function (e) { return e.questionario_id === id; })
      .map(function (e) { return entregaResumoProf_(e, nomes); }),
    recuperacoes: recuperacoesDaTda_(id),
    correcaoIa: situacaoCorrecaoIa_(q),
    reescritas: lerReescritas_().filter(function (e) { return e.questionario_id === id; })
      .map(function (e) { return resumoReescritaProf_(e, nomes); }),
    aberturasReescrita: aberturasReescritaDaTda_(q),
    pacoteRec: (function (p) { return p ? { questoes: p.itens.length, criado_em: p.criado_em } : null; })(lerPacoteRec_(id)),
    habilidades: (q.tda.habilidades || []).map(nomeHabilidade_),
    // Material das habilidades da TDA: sem ficha ou com menos de 2 exercícios liberados, o treino da recuperação não monta.
    materialRec: (q.tda.habilidades || []).length ? materialDaSerie_(q.serie).filter(function (m) { return q.tda.habilidades.indexOf(m.id) !== -1; })
      .map(function (m) { return { nome: m.nome, ficha: m.ficha, exercicios: m.exercicios, ocultos: m.ocultos }; }) : [],
  };
}

/**
 * Depois de uma ação do professor (corrigir, indicar, liberar…): devolve só o que mudou para os alunos afetados
 * (a correção e a recuperação de cada um), em vez da tela inteira de Resultados. A tela junta isso ao que já tem.
 * semRascunhoIa: e-mails cujo rascunho da IA saiu da fila.
 */
function resultadosParciaisTda_(id, emails, semRascunhoIa, opcoes) {
  return comLeituraUnica_(function () {
    const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); });
    const q = buscarTda_(id);
    const correcoes = {}, recuperacoes = {};
    alvos.forEach(function (e) { correcoes[e] = null; recuperacoes[e] = null; });
    lerRespostas_().forEach(function (r) {
      if (r.questionario_id === id && alvos.indexOf(r.email) !== -1) correcoes[r.email] = correcaoDe_(r);
    });
    const recs = recuperacoesAtualizadas_(id, null).filter(function (r) { return alvos.indexOf(r.email) !== -1; });
    // Os treinos (aba Jogadas, a mais pesada) só importam para quem já começou a recuperação.
    const jogadas = recs.some(comecouRecuperacao_) ? jogadasRec_(null) : {};
    const agora = Date.now();
    const habs = q.tda.habilidades || [];
    recs.forEach(function (r) { recuperacoes[r.email] = situacaoRecuperacao_(r, agora, habs, jogadas); });
    const res = { parcial: true, questionario_id: id, correcoes: correcoes, recuperacoes: recuperacoes, semRascunhoIa: semRascunhoIa || [] };
    // Correção da reescrita: também a reescrita atualizada (correção de cada aluno e se fechou).
    if (opcoes && opcoes.reescrita) {
      const nomes = nomesPorEmail_();
      res.reescritas = lerReescritas_().filter(function (e) {
        return e.questionario_id === id && e.membros.some(function (m) { return alvos.indexOf(m) !== -1; });
      }).map(function (e) { return resumoReescritaProf_(e, nomes); });
      res.semRascunhoIaReescrita = opcoes.semRascunhoIa || [];
    }
    return res;
  });
}

/**
 * Entrega para a lista de Resultados, sem o texto inteiro (ele vem só ao abrir a correção, em profEntregaTda):
 * um trecho do começo, para reconhecer o trabalho, e a chave (quem enviou) para buscar o resto.
 */
function entregaResumoProf_(e, nomes) {
  const puro = e.formato === 'html' ? textoPuroTda_(e.texto) : String(e.texto || '').trim();
  const pub = entregaPublica_(Object.assign({}, e, { texto: '' }), nomes, true);
  delete pub.texto;
  pub.temTexto = !!puro;
  pub.trecho = puro.slice(0, 300);
  pub.chave = e.email;
  return pub;
}

/** Texto completo de uma entrega (ao abrir a correção). chave = e-mail de quem enviou. */
function profEntregaTda(id, turma, chave, qual) {
  return comTempos_(function () { return profEntregaTda_(id, turma, chave, qual); });
}

/** qual: 'reescrita' busca na aba Reescritas; senão, a entrega. */
function profEntregaTda_(id, turma, chave, qual) {
  exigirLeitura_();
  return comLeituraUnica_(function () {
    const e = (qual === 'reescrita' ? lerReescritas_() : lerEntregas_()).filter(function (x) {
      return x.questionario_id === id && x.turma === String(turma) && x.email === String(chave).toLowerCase();
    })[0];
    if (!e) throw new Error('Entrega não encontrada. Clique em ↻ para atualizar os resultados.');
    return { formato: e.formato, texto: e.formato === 'html' ? limparHtmlTda_(e.texto) : e.texto };
  });
}

/** Grava a correção (níveis 1–4 por critério + comentário) para um ou mais alunos. */
/** feedback (opcional): o feedback detalhado revisado (correção com IA ou escrito pelo professor). */
function profCorrigirTda(id, emails, niveis, comentario, feedback) {
  return comTempos_(function () { return comLeiturasDaTrava_(function () { return profCorrigirTda_(id, emails, niveis, comentario, feedback); }); });
}

function profCorrigirTda_(id, emails, niveis, comentario, feedback) {
  exigirProfessor_();
  const q = buscarTda_(id);
  const n = q.tda.rubrica.length;
  if (!Array.isArray(niveis) || niveis.length !== n) throw new Error('Marque um nível em todos os ' + n + ' critérios.');
  const lv = niveis.map(function (v) { return Number(v); });
  if (lv.some(function (v) { return [1, 2, 3, 4].indexOf(v) === -1; })) throw new Error('Marque um nível em todos os critérios.');
  const turmas = listarTurmas_().filter(function (t) { return t.serie === q.serie; }).map(function (t) { return t.turma; });
  const turmaDe = {};
  lerTabela_('Alunos').forEach(function (a) { turmaDe[String(a.email).toLowerCase()] = String(a.turma); });
  const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); });
  if (!alvos.length) throw new Error('Nenhum aluno selecionado.');
  alvos.forEach(function (e) {
    if (turmas.indexOf(turmaDe[e]) === -1) throw new Error('Há um aluno que não é do ' + q.serie + ' ano. Recarregue a página.');
  });

  const soma = lv.reduce(function (s, v) { return s + v; }, 0);
  const resultado = {
    pontuacao: soma, total: 4 * n, percentual: Math.round((soma / (4 * n)) * 1000) / 10,
    detalhe: { rubrica: lv, comentario: String(comentario || '').trim().slice(0, 5000) },
  };
  const fb = q.tda.modo === 'grupo' ? null : validarFeedbackIa_(feedback, q);
  if (fb) resultado.detalhe.feedback = fb;
  comTrava_(function () {
    // Uma leitura da aba Respostas para todos (antes era uma por aluno).
    const existentes = {};
    lerRespostasLinhas_().forEach(function (r) { if (r.questionario_id === id) existentes[r.email] = r; });
    alvos.forEach(function (e) { gravarResposta_(q, e, turmaDe[e], resultado, 'tda', existentes[e] || null); });
    // Publicado: o rascunho da IA (se havia) sai da fila.
    apagarRascunhosIa_(id, alvos);
  });
  return resultadosParciaisTda_(id, alvos, alvos);
}

function profApagarCorrecaoTda(id, emails) {
  return comTempos_(function () { return comLeiturasDaTrava_(function () { return profApagarCorrecaoTda_(id, emails); }); });
}

function profApagarCorrecaoTda_(id, emails) {
  exigirProfessor_();
  const alvos = (emails || []).map(function (e) { return String(e).toLowerCase(); });
  comTrava_(function () {
    excluirLinhas_(aba_('Respostas'), lerRespostasLinhas_()
      .filter(function (r) { return r.questionario_id === id && alvos.indexOf(r.email) !== -1; })
      .map(function (r) { return r._linha; }));
    removerRecuperacoesNaoIniciadas_(id, alvos);
  });
  return resultadosParciaisTda_(id, alvos);
}

// ============================================================
// Texto formatado das TDAs (editor do aluno)
// ============================================================

const TAGS_TDA = { p: 1, br: 1, b: 1, strong: 1, i: 1, em: 1, u: 1, h2: 1, h3: 1, ul: 1, ol: 1, li: 1, div: 1, span: 1, font: 1 };
const MAX_HTML_TDA = 60000;

/**
 * Deixa passar só a formatação do editor: negrito, itálico, sublinhado, títulos, listas, alinhamento e cor.
 * Qualquer outra marcação (scripts, links, imagens, eventos) é removida; "<" solto vira texto.
 */
function limparHtmlTda_(html) {
  const s = String(html || '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|object|embed|svg|math|template|textarea|select)\b[\s\S]*?<\/\1\s*>/gi, '');
  return s.split(/(<[^<>]*>)/).map(function (parte) {
    const m = parte.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9]*)(\s[^>]*|\/)?>$/);
    if (!m) return parte.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    let nome = m[2].toLowerCase();
    if (!TAGS_TDA[nome]) return '';
    if (nome === 'font') nome = 'span';
    if (m[1]) return '</' + nome + '>';
    if (nome === 'br') return '<br>';
    const attrs = m[3] || '';
    const estilo = [];
    const st = attrs.match(/style\s*=\s*("([^"]*)"|'([^']*)')/i);
    const css = st ? (st[2] || st[3] || '') : '';
    let cor = (css.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i) || [])[1] || (attrs.match(/\bcolor\s*=\s*["']?([#\w(),\s]+?)["'\s>]/i) || [])[1] || '';
    cor = cor.trim();
    if (/^#[0-9a-f]{3,8}$/i.test(cor) || /^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/i.test(cor)) estilo.push('color:' + cor);
    const al = ((css.match(/text-align\s*:\s*([a-z]+)/i) || [])[1] || (attrs.match(/\balign\s*=\s*["']?([a-z]+)/i) || [])[1] || '').toLowerCase();
    if (['left', 'center', 'right', 'justify'].indexOf(al) !== -1) estilo.push('text-align:' + al);
    if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(css)) estilo.push('font-weight:bold');
    if (/font-style\s*:\s*italic/i.test(css)) estilo.push('font-style:italic');
    if (/text-decoration(-line)?\s*:[^;]*underline/i.test(css)) estilo.push('text-decoration:underline');
    return '<' + nome + (estilo.length ? ' style="' + estilo.join(';') + '"' : '') + '>';
  }).join('');
}

/** Só o texto (sem marcação), para conferir se o aluno escreveu algo e para o resumo do professor. */
function textoPuroTda_(html) {
  return String(html || '').replace(/<(br|\/p|\/div|\/h2|\/h3|\/li)\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[ \t]+\n/g, '\n').trim();
}
