// ============================================================
// Virada de ano letivo
// Etapa 1: arquivar o ano (cópia de todas as abas numa planilha nova no Drive).
// A cópia leva só os dados (abas), não o script: o app continua um só, com o mesmo link.
// ============================================================

/** Ano letivo dos dados: em janeiro e fevereiro os dados ainda são do ano anterior. */
function anoLetivoAtual_() {
  const hoje = new Date();
  const ano = Number(Utilities.formatDate(hoje, FUSO, 'yyyy'));
  const mes = Number(Utilities.formatDate(hoje, FUSO, 'M'));
  return mes <= 2 ? ano - 1 : ano;
}

/** Último arquivo feito (ou null). Guardado nas propriedades do script. */
function ultimoArquivo_() {
  const bruto = propriedade_('ARQUIVO_ANO');
  if (!bruto) return null;
  try { return JSON.parse(bruto); } catch (e) { return null; }
}

/** Situação para o cartão da virada no painel. */
function profInfoVirada() {
  exigirProfessor_();
  return { ano: anoLetivoAtual_(), arquivo: ultimoArquivo_() };
}

/** Cria a planilha de arquivo com uma cópia de cada aba (valores e formatação). Não altera nada no app. */
function profArquivarAno() {
  exigirProfessor_();
  return comTrava_(function () {
    const ss = planilha_();
    const ano = anoLetivoAtual_();
    const quando = Utilities.formatDate(new Date(), FUSO, 'dd/MM/yyyy HH:mm');
    const nome = 'English Learning App – Arquivo ' + ano + ' (' + quando.replace(/\//g, '-').replace(':', 'h') + ')';
    const destino = SpreadsheetApp.create(nome);
    const vazia = destino.getSheets()[0].setName('__vazia__'); // evita conflito se o app tiver uma aba "Página1"
    const abas = ss.getSheets();
    let linhas = 0;
    abas.forEach(function (aba) {
      const copia = aba.copyTo(destino);
      copia.setName(aba.getName());
      linhas += Math.max(0, aba.getLastRow() - 1);
    });
    destino.deleteSheet(vazia);
    // Guarda o arquivo na mesma pasta da planilha do app (se não der, fica na raiz do Drive).
    try {
      const pais = DriveApp.getFileById(ss.getId()).getParents();
      if (pais.hasNext()) DriveApp.getFileById(destino.getId()).moveTo(pais.next());
    } catch (e) { /* fica na raiz */ }
    const info = { id: destino.getId(), url: destino.getUrl(), nome: nome, ano: ano, em: Date.now(), quando: quando, abas: abas.length, linhas: linhas };
    gravarPropriedade_('ARQUIVO_ANO', JSON.stringify(info));
    return info;
  });
}

// ============================================================
// Etapa 2: plano de promoção (só o rascunho; os alunos só mudam na etapa 3).
// O rascunho fica numa aba própria, "Virada" (email, turma_nova, salvo_em).
// turma_nova = nome de uma turma da aba Turmas, ou SAI (sai da escola / do app).
// ============================================================
const SAI_VIRADA = 'SAI';
const CABECALHO_VIRADA = ['email', 'turma_nova', 'salvo_em'];

function abaVirada_() {
  const ss = planilha_();
  let aba = ss.getSheetByName('Virada');
  if (!aba) {
    aba = ss.insertSheet('Virada');
    aba.getRange(1, 1, 1, CABECALHO_VIRADA.length).setValues([CABECALHO_VIRADA]);
  }
  return aba;
}

/** Rascunho salvo: { email: turma_nova }. */
function lerPlanoVirada_() {
  const aba = planilha_().getSheetByName('Virada');
  const plano = {};
  if (!aba) return plano;
  aba.getDataRange().getValues().slice(1).forEach(function (l) {
    const email = String(l[0] || '').trim().toLowerCase();
    if (email) plano[email] = String(l[1] || '');
  });
  return plano;
}

/** Sugestão: 9º sai; nas outras séries, a turma da série seguinte com a mesma letra (7ºA → 8ºA). */
function sugestaoVirada_(turma, serie, turmas) {
  const i = SERIES.indexOf(serie);
  if (i === -1) return '';
  if (i === SERIES.length - 1) return SAI_VIRADA;
  const proxima = SERIES[i + 1];
  const alvo = String(turma).replace(/\d/, proxima.charAt(0));
  const achou = turmas.filter(function (t) { return t.serie === proxima && t.turma === alvo; })[0];
  return achou ? achou.turma : '';
}

/** Tela de promoção: todos os alunos (sem o Aluno Teste), com a turma de 2027 sugerida ou a do rascunho. */
function profPlanoVirada() {
  exigirProfessor_();
  const turmas = listarTurmas_().filter(function (t) { return !ehTurmaTeste_(t.turma); });
  const serieDe = {};
  turmas.forEach(function (t) { serieDe[t.turma] = t.serie; });
  const plano = lerPlanoVirada_();
  const alunos = lerTabela_('Alunos').map(function (a) {
    const email = String(a.email).toLowerCase();
    const turma = String(a.turma);
    const serie = serieDe[turma] || '';
    const sugestao = sugestaoVirada_(turma, serie, turmas);
    const salvo = Object.prototype.hasOwnProperty.call(plano, email);
    return { email: email, nome: String(a.nome), turma: turma, serie: serie, sugestao: sugestao, nova: salvo ? plano[email] : sugestao, salvo: salvo };
  }).filter(function (a) { return !ehEmailAlunoTeste_(a.email) && !ehTurmaTeste_(a.turma); });
  alunos.sort(function (a, b) { return a.turma.localeCompare(b.turma) || a.nome.localeCompare(b.nome); });
  return { ano: anoLetivoAtual_(), turmas: turmas, alunos: alunos, temRascunho: Object.keys(plano).length > 0 };
}

/** Salva o rascunho da promoção (não altera os alunos). itens = [{ email, nova }]. */
function profSalvarPlanoVirada(itens) {
  exigirProfessor_();
  if (!Array.isArray(itens)) throw new Error('Plano inválido.');
  const validas = {};
  listarTurmas_().forEach(function (t) { if (!ehTurmaTeste_(t.turma)) validas[t.turma] = true; });
  const alunos = {};
  lerTabela_('Alunos').forEach(function (a) { alunos[String(a.email).toLowerCase()] = true; });
  const agora = new Date();
  const linhas = [];
  itens.forEach(function (it) {
    const email = String(it && it.email || '').trim().toLowerCase();
    const nova = String(it && it.nova || '');
    if (!alunos[email]) return;
    if (nova && nova !== SAI_VIRADA && !validas[nova]) throw new Error('Turma "' + nova + '" não existe na aba Turmas.');
    linhas.push([email, nova, agora]);
  });
  comTrava_(function () {
    const aba = abaVirada_();
    if (aba.getLastRow() > 1) aba.getRange(2, 1, aba.getLastRow() - 1, CABECALHO_VIRADA.length).clearContent();
    if (linhas.length) aba.getRange(2, 1, linhas.length, CABECALHO_VIRADA.length).setValues(linhas);
  });
  return profPlanoVirada();
}
