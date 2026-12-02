// ============================================================
// Virada de ano letivo
// Etapa 1: arquivar o ano (cópia de todas as abas numa planilha nova no Drive).
// A cópia leva só os dados (abas), não o script: o app continua um só, com o mesmo link.
// ============================================================

/** Ano letivo dos dados: em janeiro e fevereiro os dados ainda são do ano anterior; depois de virar, já é o ano seguinte. */
function anoLetivoAtual_() {
  const hoje = new Date();
  const ano = Number(Utilities.formatDate(hoje, FUSO, 'yyyy'));
  const mes = Number(Utilities.formatDate(hoje, FUSO, 'M'));
  const base = mes <= 2 ? ano - 1 : ano;
  const v = viradaFeita_();
  return v && v.ano >= base ? v.ano + 1 : base;
}

/** Última virada feita (ou null): { ano, em, quando }. */
function viradaFeita_() {
  const bruto = propriedade_('VIRADA_FEITA');
  if (!bruto) return null;
  try { return JSON.parse(bruto); } catch (e) { return null; }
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
  return { ano: anoLetivoAtual_(), arquivo: ultimoArquivo_(), arquivoValido: arquivoRecente_(), plano: situacaoPlano_(), virada: viradaFeita_() };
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

// ============================================================
// Etapa 3: virar o ano (a única que apaga dados).
// Exige: arquivo feito nas últimas 24 h, rascunho da promoção com todos os alunos e a frase de confirmação.
// ============================================================
const VALIDADE_ARQUIVO_MS = 24 * 60 * 60 * 1000;
/** Registros dos alunos do ano: vão para o arquivo e são limpos. O conteúdo do professor fica. */
const ABAS_LIMPAR_VIRADA = ['Respostas', 'Grupos', 'Entregas', 'Reescritas', 'Periodos', 'Aulas', 'EntregasDiarias', 'Ciclos', 'Jogadas',
  'FichasLidas', 'Recuperacoes', 'RascunhosTda', 'Aberturas', 'RascunhosEntrega', 'Desempenho'];

function arquivoRecente_() {
  const a = ultimoArquivo_();
  return !!(a && Date.now() - Number(a.em) < VALIDADE_ARQUIVO_MS);
}

/** Como está o rascunho em relação aos alunos de hoje: quantos continuam, saem e quantos estão sem turma. */
function situacaoPlano_() {
  const plano = lerPlanoVirada_();
  const validas = {};
  listarTurmas_().forEach(function (t) { if (!ehTurmaTeste_(t.turma)) validas[t.turma] = true; });
  const res = { total: 0, ficam: 0, saem: 0, sem: 0, salvo: Object.keys(plano).length > 0 };
  lerTabela_('Alunos').forEach(function (a) {
    const email = String(a.email).toLowerCase();
    if (ehEmailAlunoTeste_(email) || ehTurmaTeste_(a.turma)) return;
    res.total++;
    const nova = plano[email];
    if (nova === SAI_VIRADA) res.saem++;
    else if (nova && validas[nova]) res.ficam++;
    else res.sem++;
  });
  return res;
}

function profVirarAno(confirmacao) {
  exigirProfessor_();
  const ano = anoLetivoAtual_();
  const frase = 'VIRAR ' + (ano + 1);
  if (String(confirmacao || '').trim().toUpperCase() !== frase) throw new Error('Confirmação incorreta: digite ' + frase + '.');
  if (!arquivoRecente_()) throw new Error('Faça o arquivo do ano (passo 1) antes: ele precisa ter sido criado nas últimas 24 horas.');
  return comTrava_(function () {
    const sit = situacaoPlano_();
    if (!sit.salvo) throw new Error('Monte e salve a promoção (passo 2) antes de virar o ano.');
    if (sit.sem) throw new Error(sit.sem + ' aluno(s) sem turma no rascunho da promoção (alunos novos ou turma apagada). Abra a promoção, escolha e salve.');
    const plano = lerPlanoVirada_();
    const agora = new Date();

    // 1) Alunos: aplica a promoção e remove quem sai (o Aluno Teste fica como está).
    const abaAl = aba_('Alunos');
    const dados = abaAl.getDataRange().getValues();
    const cab = dados[0];
    const iEmail = cab.indexOf('email'), iTurma = cab.indexOf('turma'), iAtual = cab.indexOf('atualizado_em');
    let promovidos = 0, sairam = 0;
    const novas = [];
    dados.slice(1).forEach(function (l) {
      const email = String(l[iEmail] || '').trim().toLowerCase();
      if (!email) return;
      if (ehEmailAlunoTeste_(email) || ehTurmaTeste_(l[iTurma])) { novas.push(l); return; }
      const nova = plano[email];
      if (nova === SAI_VIRADA) { sairam++; return; }
      const linha = l.slice();
      linha[iTurma] = nova;
      if (iAtual !== -1) linha[iAtual] = agora;
      promovidos++;
      novas.push(linha);
    });
    if (dados.length > 1) abaAl.getRange(2, 1, dados.length - 1, cab.length).clearContent();
    if (novas.length) abaAl.getRange(2, 1, novas.length, cab.length).setValues(novas);

    // 2) Registros do ano: limpa (ficam no arquivo).
    const limpas = [];
    ABAS_LIMPAR_VIRADA.forEach(function (nome) {
      const aba = planilha_().getSheetByName(nome);
      if (!aba) return;
      const ultima = aba.getLastRow();
      if (ultima > 1) aba_(nome).getRange(2, 1, ultima - 1, Math.max(1, aba.getLastColumn())).clearContent();
      limpas.push(nome);
    });

    // 3) TDAs e questionários: todos voltam a rascunho (prontos para reaproveitar).
    const abaQ = aba_('Questionarios');
    const q = abaQ.getDataRange().getValues();
    const iStatus = q[0].indexOf('status');
    let rascunhos = 0;
    if (q.length > 1 && iStatus !== -1) {
      const col = q.slice(1).map(function (l) { if (l[0] !== '' && l[iStatus] !== 'rascunho') rascunhos++; return [l[0] === '' ? l[iStatus] : 'rascunho']; });
      abaQ.getRange(2, iStatus + 1, col.length, 1).setValues(col);
    }

    // 4) Rascunho da promoção já usado: limpa. Registra a virada.
    const abaV = planilha_().getSheetByName('Virada');
    if (abaV && abaV.getLastRow() > 1) abaV.getRange(2, 1, abaV.getLastRow() - 1, CABECALHO_VIRADA.length).clearContent();
    const quando = Utilities.formatDate(agora, FUSO, 'dd/MM/yyyy HH:mm');
    gravarPropriedade_('VIRADA_FEITA', JSON.stringify({ ano: ano, em: agora.getTime(), quando: quando }));
    return { ano: ano, novoAno: ano + 1, promovidos: promovidos, sairam: sairam, limpas: limpas, rascunhos: rascunhos, quando: quando };
  });
}
