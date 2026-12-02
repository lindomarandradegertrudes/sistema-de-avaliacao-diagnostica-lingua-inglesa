/**
 * English Learning App – Língua Inglesa
 * Instalação da planilha, acesso aos dados, permissões, cadastro de alunos e painel do professor.
 */

const FUSO = 'America/Sao_Paulo';
const SERIES = ['6º', '7º', '8º', '9º'];
const LETRAS = ['A', 'B', 'C'];
const MAX_ALUNOS_TURMA = 35;

const CABECALHOS = {
  Config: ['chave', 'valor', 'descricao'],
  Turmas: ['turma', 'serie'],
  Alunos: ['email', 'nome', 'turma', 'cadastrado_em', 'atualizado_em'],
  Questionarios: ['id', 'tipo', 'serie', 'mes', 'titulo', 'conteudo', 'questoes_json', 'status', 'form_id', 'criado_em', 'monitorar', 'tempo_min', 'cor'],
  Respostas: ['questionario_id', 'email', 'turma', 'pontuacao', 'total', 'percentual', 'acertos_json', 'origem', 'respondido_em'],
  Grupos: ['mes', 'turma', 'grupo', 'email', 'nome', 'nivel', 'media', 'aplicado_em'],
  Entregas: ['questionario_id', 'turma', 'grupo', 'membros', 'email', 'texto', 'link', 'anexos_json', 'enviado_em', 'atualizado_em', 'saidas_json', 'titulo', 'formato', 'origem'],
  Reescritas: ['questionario_id', 'turma', 'grupo', 'membros', 'email', 'texto', 'link', 'anexos_json', 'enviado_em', 'atualizado_em', 'saidas_json', 'titulo', 'formato', 'origem', 'correcao_json', 'corrigido_em'],
  Periodos: ['id', 'nome', 'inicio', 'fim', 'status', 'fechado_em', 'planilha_url'],
  Aulas: ['id', 'turma', 'data', 'descricao', 'criado_em'],
  EntregasDiarias: ['aula_id', 'email', 'status', 'atualizado_em'],
  Casos: ['id', 'serie', 'mes', 'titulo', 'status', 'dados_json', 'criado_em'],
  Ciclos: ['id', 'turma', 'serie', 'mes', 'titulo', 'missoes_json', 'prazo', 'status', 'extensoes_json', 'criado_em', 'fechado_em', 'reforco', 'reforcos_json'],
  Jogadas: ['id', 'caso_id', 'email', 'turma', 'numero', 'status', 'pontos', 'total', 'estado_json', 'final_texto', 'final_feedback', 'iniciado_em', 'atualizado_em', 'concluido_em'],
  Fichas: ['hab_id', 'ficha_json', 'atualizado_em'],
  HabilidadesExtras: ['id', 'serie', 'nome', 'codigo', 'chaves', 'criado_em'],
  FichasLidas: ['email', 'hab_id', 'lida_em'],
  Recuperacoes: ['questionario_id', 'email', 'turma', 'indicado_em', 'liberado_ate', 'dados_json', 'atualizado_em'],
  PacotesRec: ['questionario_id', 'itens_json', 'criado_em'],
  RascunhosTda: ['questionario_id', 'email', 'rascunho_json', 'criado_em'],
  Aberturas: ['questionario_id', 'turma', 'aberto_ate', 'aberto_em'],
  RascunhosEntrega: ['questionario_id', 'chave', 'titulo', 'texto', 'formato', 'link', 'anexos_json', 'atualizado_em', 'atualizado_por'],
  Desempenho: ['registrado_em', 'pagina', 'itens_json'],
};

const CONFIG_PADRAO = [
  ['dominio', 'edu.joinville.sc.gov.br', 'Domínio dos e-mails da escola, sem @. Vazio = aceita qualquer conta.'],
  ['professores', '', 'E-mails com acesso ao painel do professor, separados por vírgula.'],
  ['equipe', '', 'E-mails da equipe diretiva (só veem: turmas, alunos, questionários, TDAs, entregas diárias e relatórios), separados por vírgula.'],
  ['cadastro_aberto', 'SIM', 'SIM = alunos podem se cadastrar; NÃO = novos cadastros bloqueados.'],
  ['tamanho_max_grupo', 5, 'Máximo de alunos por grupo.'],
  ['faixa_basico', 40, 'Média mínima (%) para o nível Básico. Abaixo disso: Iniciante.'],
  ['faixa_intermediario', 60, 'Média mínima (%) para o nível Intermediário.'],
  ['faixa_avancado', 80, 'Média mínima (%) para o nível Avançado.'],
  ['diaria_verde', 100, 'Entregas diárias: % mínimo para o verde (bônus 1,0).'],
  ['diaria_amarelo', 80, 'Entregas diárias: % mínimo para o amarelo (bônus 0,5).'],
  ['diaria_laranja', 50, 'Entregas diárias: % mínimo para o laranja (bônus 0,2). Abaixo: vermelho (0).'],
  ['canva_tda', 'SIM', 'SIM = o botão "Abrir o Canva", o campo de link e os anexos aparecem nas TDAs (se a TDA também permitir); NÃO = bloqueados em todas.'],
  ['aluno_teste', 'SIM', 'SIM = qualquer conta da escola pode usar o link ?modo=teste (Aluno teste); NÃO = desligado.'],
];

// ============================================================
// Instalação
// ============================================================

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('English Learning App')
    .addItem('Instalar / atualizar planilha', 'instalar')
    .addItem('Mostrar link do sistema', 'mostrarLink')
    .addToUi();
}

/** Cria as abas, as 12 turmas e as configurações padrão. Pode ser executada várias vezes sem apagar dados. */
function instalar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Abra o Apps Script pela planilha (Extensões > Apps Script) e execute novamente.');
  PropertiesService.getScriptProperties().setProperty('PLANILHA_ID', ss.getId());
  ss.setSpreadsheetTimeZone(FUSO);

  Object.keys(CABECALHOS).forEach(function (nome) {
    const aba = ss.getSheetByName(nome) || ss.insertSheet(nome);
    const cab = CABECALHOS[nome];
    aba.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold').setBackground('#dbe4ff');
    aba.setFrozenRows(1);
  });

  const turmas = ss.getSheetByName('Turmas');
  if (turmas.getLastRow() < 2) {
    const linhas = [];
    SERIES.forEach(function (s) { LETRAS.forEach(function (l) { linhas.push([s + l, s]); }); });
    turmas.getRange(2, 1, linhas.length, 2).setValues(linhas);
  }

  const cfg = ss.getSheetByName('Config');
  const chaves = cfg.getLastRow() > 1
    ? cfg.getRange(2, 1, cfg.getLastRow() - 1, 1).getValues().map(function (l) { return l[0]; })
    : [];
  CONFIG_PADRAO.forEach(function (item) {
    if (chaves.indexOf(item[0]) !== -1) return;
    const linha = item.slice();
    if (linha[0] === 'professores') linha[1] = Session.getEffectiveUser().getEmail();
    cfg.appendRow(linha);
  });
  cfg.autoResizeColumns(1, 3);

  ['Página1', 'Planilha1', 'Sheet1'].forEach(function (n) {
    const a = ss.getSheetByName(n);
    if (a && a.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(a);
  });

  const msg = 'Instalação concluída. Agora publique o sistema em Implantar > Nova implantação > App da Web.';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { /* executado pelo editor: sem interface */ }
}

function mostrarLink() {
  const url = ScriptApp.getService().getUrl();
  SpreadsheetApp.getUi().alert(url ? 'Link do sistema:\n\n' + url : 'O sistema ainda não foi publicado (Implantar > Nova implantação).');
}

// ============================================================
// Acesso à planilha
// ============================================================

/** A planilha é aberta uma vez por execução (abrir é caro e acontecia dezenas de vezes por clique). */
var PLANILHA_MEMO_ = null;
function planilha_() {
  if (PLANILHA_MEMO_) return PLANILHA_MEMO_;
  const t0 = Date.now();
  // O script é ligado à planilha: pega ela direto, sem ler o armazenamento do Google
  // (essa leitura às vezes travava ~2 min e falhava com DEADLINE_EXCEEDED). O ID guardado fica de reserva.
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  if (!ss) {
    const id = propriedade_('PLANILHA_ID');
    if (id === undefined) throw new Error('O Google não respondeu agora. Tente de novo em alguns segundos.');
    if (!id) throw new Error('Sistema não instalado. Execute a função "instalar" no editor do Apps Script.');
    ss = SpreadsheetApp.openById(id);
  }
  PLANILHA_MEMO_ = ss;
  marcarTempo_('abrir a planilha', Date.now() - t0);
  return PLANILHA_MEMO_;
}

// ============================================================
// Propriedades do script sem depender do armazenamento a cada clique:
// memória da execução → cópia guardada (6 h) → armazenamento do Google. Se o Google falhar, devolve undefined.
// (A chave da API não passa por aqui: ela não vai para a cópia guardada.)
// ============================================================

var PROPS_MEMO_ = {};
const PROP_VAZIA_ = '__vazio__';

function propriedade_(nome) {
  if (Object.prototype.hasOwnProperty.call(PROPS_MEMO_, nome)) return PROPS_MEMO_[nome];
  let v;
  try {
    const c = CacheService.getScriptCache().get('prop:' + nome);
    if (c !== null) v = c === PROP_VAZIA_ ? null : c;
  } catch (e) { /* sem cache: lê o armazenamento */ }
  if (v === undefined) {
    try { v = PropertiesService.getScriptProperties().getProperty(nome); }
    catch (e) { return undefined; }
    try { CacheService.getScriptCache().put('prop:' + nome, v === null ? PROP_VAZIA_ : v, 21600); } catch (e) { /* tudo bem */ }
  }
  PROPS_MEMO_[nome] = v;
  return v;
}

function gravarPropriedade_(nome, valor) {
  PropertiesService.getScriptProperties().setProperty(nome, valor);
  PROPS_MEMO_[nome] = valor;
  try { CacheService.getScriptCache().put('prop:' + nome, valor, 21600); } catch (e) { /* tudo bem */ }
}

/** Há chave da API? Guarda só "sim/não" na cópia (nunca a chave). */
function temChaveApi_() {
  let c = null;
  try { c = CacheService.getScriptCache().get('prop:temChaveApi'); } catch (e) { /* sem cache */ }
  if (c !== null) return c === '1';
  let tem = false;
  try { tem = !!PropertiesService.getScriptProperties().getProperty('ANTHROPIC_API_KEY'); } catch (e) { return false; }
  try { CacheService.getScriptCache().put('prop:temChaveApi', tem ? '1' : '0', 21600); } catch (e) { /* tudo bem */ }
  return tem;
}

// ============================================================
// Medição por dentro (aba ⚡ Desempenho): quanto cada ação do professor gasta em cada parte no servidor
// (abrir a planilha, ler cada aba, usar o cache, esperar a trava). Não muda o funcionamento:
// o tempo de cada parte volta junto com a resposta (_tempos) e a página envia com as outras medições.
// ============================================================

var TEMPOS_ = null;

function marcarTempo_(nome, ms) {
  if (!TEMPOS_) return;
  const t = TEMPOS_[nome] || (TEMPOS_[nome] = [0, 0]);
  t[0] += ms;
  t[1]++;
}

/** Cronometra as partes de fn; se a resposta for um objeto, leva os tempos junto (em _tempos). */
function comTempos_(fn) {
  if (TEMPOS_) return fn();
  TEMPOS_ = {};
  const t0 = Date.now();
  try {
    const r = fn();
    if (r && typeof r === 'object' && !Array.isArray(r)) {
      marcarTempo_('total no servidor', Date.now() - t0);
      r._tempos = TEMPOS_;
    }
    return r;
  } finally {
    TEMPOS_ = null;
  }
}

/** Acesso para GRAVAR (ou mexer na estrutura): limpa o cache da aba, se ela estiver em cache. */
function aba_(nome) {
  invalidarCacheAba_(nome);
  return planilha_().getSheetByName(nome);
}

// ============================================================
// Cache das abas que mudam pouco (até 10 minutos, decidido com o professor em 02/12; antes 1 minuto)
// Leitura: lerTabela_ usa a memória desta execução e o CacheService (600 s, compactado em partes).
// Proteção: cada aba tem uma "versão" no cache (ver:<aba>), trocada a cada gravação. Quem leu a planilha
// só guarda a cópia se a versão não mudou durante a leitura (senão guardaria por 10 min um retrato antigo).
// Gravação: toda gravação passa por aba_ / garantirAba_, que limpam o cache da aba na hora.
// Busca por id que não acha no cache (ex.: treino recém-criado) relê a planilha antes de dar erro.
// ============================================================

const ABAS_EM_CACHE_ = { Casos: true, Questionarios: true, Turmas: true, Alunos: true, Config: true, Ciclos: true, Fichas: true, HabilidadesExtras: true };
const CACHE_ABAS_SEG = 600;
const PARTE_CACHE_ = 90000;
var MEMO_TABELAS_ = {};
var LEITURA_FRESCA_ = false;
// Ações que só leem (abrir o painel, abrir caso/TDA, resultados): cada aba é lida uma vez por clique.
var MEMO_LEITURA_ = false;
// Ações do professor que gravam e depois devolvem os alunos afetados (indicar, liberar, corrigir…):
// as abas lidas dentro da trava são reaproveitadas depois dela, menos as que a ação gravou (ESCRITAS_).
var MANTER_LEITURAS_ = false;
var ESCRITAS_ = {};

function comLeiturasDaTrava_(fn) {
  const antes = [MEMO_LEITURA_, MANTER_LEITURAS_, ESCRITAS_];
  MEMO_LEITURA_ = true;
  MANTER_LEITURAS_ = true;
  ESCRITAS_ = {};
  try { return fn(); } finally {
    MEMO_LEITURA_ = antes[0];
    MANTER_LEITURAS_ = antes[1];
    ESCRITAS_ = antes[2];
    if (!MANTER_LEITURAS_) MEMO_TABELAS_ = {};
  }
}

function comLeituraUnica_(fn) {
  const antes = MEMO_LEITURA_;
  MEMO_LEITURA_ = true;
  try { return fn(); } finally {
    MEMO_LEITURA_ = antes;
    if (!antes) MEMO_TABELAS_ = {};
  }
}

function invalidarCacheAba_(nome) {
  delete MEMO_TABELAS_[nome];
  if (MANTER_LEITURAS_) ESCRITAS_[nome] = true; // daqui em diante, esta aba é sempre relida da planilha
  if (!ABAS_EM_CACHE_[nome]) return;
  try {
    const cache = CacheService.getScriptCache();
    cache.put('ver:' + nome, String(Date.now()) + Math.random(), 21600);
    cache.remove('tab:' + nome);
  } catch (e) { /* sem cache: segue */ }
}

/**
 * Exclui várias linhas de uma aba de uma vez: linhas seguidas saem num único deleteRows
 * (excluir linha por linha custa quase 1 s cada uma). De baixo para cima, para os números não mudarem.
 */
function excluirLinhas_(aba, linhas) {
  const lista = linhas.filter(function (l) { return l > 1; }).sort(function (a, b) { return b - a; })
    .filter(function (l, i, arr) { return i === 0 || arr[i - 1] !== l; });
  let i = 0;
  while (i < lista.length) {
    let j = i;
    while (j + 1 < lista.length && lista[j + 1] === lista[j] - 1) j++;
    aba.deleteRows(lista[j], j - i + 1);
    i = j + 1;
  }
}

/** Lê uma aba como lista de objetos. Datas viram texto (google.script.run não transporta Date). */
function lerTabela_(nome) {
  // Aba gravada nesta ação: sempre da planilha, sem guardar na memória.
  if (ESCRITAS_[nome]) return lerTabelaPlanilha_(nome);
  if (!ABAS_EM_CACHE_[nome]) {
    // Abas que mudam o tempo todo (respostas, jogadas, entregas…): sem cache; nas ações só de leitura, uma leitura por clique.
    if (!MEMO_LEITURA_ || (LEITURA_FRESCA_ && !MANTER_LEITURAS_)) return lerTabelaPlanilha_(nome);
    if (!MEMO_TABELAS_[nome]) MEMO_TABELAS_[nome] = lerTabelaPlanilha_(nome);
    return MEMO_TABELAS_[nome].map(function (o) { return Object.assign({}, o); });
  }
  if (!MEMO_TABELAS_[nome]) MEMO_TABELAS_[nome] = LEITURA_FRESCA_ ? lerTabelaPlanilha_(nome) : lerTabelaCache_(nome);
  // Cópia rasa: quem lê pode alterar os objetos sem estragar a memória.
  return MEMO_TABELAS_[nome].map(function (o) { return Object.assign({}, o); });
}

function lerTabelaCache_(nome) {
  let cache = null;
  try { cache = CacheService.getScriptCache(); } catch (e) { return lerTabelaPlanilha_(nome); }
  const t0 = Date.now();
  let versao = null;
  try {
    const cab = cache.getAll(['tab:' + nome, 'ver:' + nome]);
    versao = cab['ver:' + nome] || '';
    const n = Number(cab['tab:' + nome]);
    if (n > 0) {
      const chaves = [];
      for (let i = 0; i < n; i++) chaves.push('tab:' + nome + ':' + i);
      const partes = cache.getAll(chaves);
      if (chaves.every(function (k) { return partes[k]; })) {
        const bytes = Utilities.base64Decode(chaves.map(function (k) { return partes[k]; }).join(''));
        const doCache = JSON.parse(Utilities.ungzip(Utilities.newBlob(bytes, 'application/x-gzip')).getDataAsString('UTF-8'));
        marcarTempo_('cache ' + nome, Date.now() - t0);
        return doCache;
      }
    }
  } catch (e) { /* cache corrompido ou indisponível: lê a planilha */ }
  marcarTempo_('cache ' + nome + ' (vazio)', Date.now() - t0);
  const linhas = lerTabelaPlanilha_(nome);
  const t1 = Date.now();
  try {
    const texto = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(linhas), 'application/json')).getBytes());
    const partes = {};
    let n = 0;
    for (let i = 0; i < texto.length; i += PARTE_CACHE_) partes['tab:' + nome + ':' + (n++)] = texto.slice(i, i + PARTE_CACHE_);
    // Alguém gravou a aba enquanto ela era lida: não guarda (a próxima leitura busca de novo).
    const mudou = versao === null || (cache.get('ver:' + nome) || '') !== versao;
    if (n <= 80 && !mudou) {
      cache.putAll(partes, CACHE_ABAS_SEG);
      cache.put('tab:' + nome, String(n), CACHE_ABAS_SEG);
    }
  } catch (e) { /* não coube no cache: tudo bem, só fica mais lento */ }
  marcarTempo_('guardar no cache ' + nome, Date.now() - t1);
  return linhas;
}

/** Linha do aluno na aba Alunos (ou undefined). Não achou no cache: relê a planilha (cadastro recente). */
function alunoPorEmail_(email) {
  const achar = function () { return lerTabela_('Alunos').filter(function (a) { return String(a.email).toLowerCase() === email; })[0]; };
  let a = achar();
  if (!a) { invalidarCacheAba_('Alunos'); a = achar(); }
  return a;
}

function lerTabelaPlanilha_(nome) {
  const ss = planilha_();
  const t0 = Date.now();
  const valores = ss.getSheetByName(nome).getDataRange().getValues();
  marcarTempo_('ler ' + nome, Date.now() - t0);
  const cab = valores.shift();
  return valores
    .map(function (linha, i) {
      const obj = { _linha: i + 2 };
      cab.forEach(function (c, j) {
        const v = linha[j];
        obj[c] = v instanceof Date ? Utilities.formatDate(v, FUSO, 'dd/MM/yyyy HH:mm') : v;
      });
      return obj;
    })
    .filter(function (o) { return cab.some(function (c) { return o[c] !== ''; }); });
}

function linhaDe_(nome, obj) {
  return CABECALHOS[nome].map(function (c) {
    const v = obj[c] === undefined ? '' : obj[c];
    // Texto digitado por alunos não pode virar fórmula na planilha.
    return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
  });
}

function lerConfig_() {
  const cfg = {};
  lerTabela_('Config').forEach(function (l) { cfg[l.chave] = l.valor; });
  return cfg;
}

function listarTurmas_() {
  return lerTabela_('Turmas').map(function (t) { return { turma: String(t.turma), serie: String(t.serie) }; });
}

function comTrava_(fn) {
  const trava = LockService.getScriptLock();
  const t0 = Date.now();
  trava.waitLock(28000);
  marcarTempo_('esperar a trava', Date.now() - t0);
  // Dentro da trava, as abas em cache são lidas direto da planilha (gravações usam o número da linha).
  const antes = LEITURA_FRESCA_;
  LEITURA_FRESCA_ = true;
  MEMO_TABELAS_ = {};
  try { return fn(); } finally {
    LEITURA_FRESCA_ = antes;
    // Nas ações com comLeiturasDaTrava_, o que foi lido aqui (fresco) serve para montar a resposta.
    if (!MANTER_LEITURAS_) MEMO_TABELAS_ = {};
    trava.releaseLock();
  }
}

// ============================================================
// Identificação e permissões
// ============================================================

function usuarioAtual_() {
  // Professor usando o Aluno Teste (AlunoTeste.gs): nesta execução, age como o aluno de teste.
  // (typeof: se o arquivo AlunoTeste não estiver instalado, o app segue normal.)
  if (typeof PERSONIFICADO_ !== 'undefined' && PERSONIFICADO_) return PERSONIFICADO_;
  return String(Session.getActiveUser().getEmail() || '').toLowerCase().trim();
}

function ehProfessor_(email, cfg) {
  if (!email) return false;
  const lista = String((cfg || lerConfig_()).professores || '')
    .toLowerCase().split(/[\s,;]+/).filter(String);
  return email === Session.getEffectiveUser().getEmail().toLowerCase() || lista.indexOf(email) !== -1;
}

/** Equipe diretiva: só vê o painel (turmas, alunos, questionários, TDAs, entregas diárias e relatórios). */
function ehEquipe_(email, cfg) {
  if (!email) return false;
  const lista = String((cfg || lerConfig_()).equipe || '').toLowerCase().split(/[\s,;]+/).filter(String);
  return lista.indexOf(email) !== -1;
}

/** Ações só de leitura do painel: professor ou equipe diretiva. Toda ação que altera algo continua em exigirProfessor_. */
function exigirLeitura_() {
  const email = usuarioAtual_();
  const cfg = lerConfig_();
  if (!ehProfessor_(email, cfg) && !ehEquipe_(email, cfg)) throw new Error('Acesso restrito ao professor.');
  return email;
}

function exigirProfessor_() {
  const email = usuarioAtual_();
  if (!ehProfessor_(email)) throw new Error('Acesso restrito ao professor.');
  return email;
}

function validarAluno_(email, cfg) {
  if (!email) throw new Error('Não foi possível identificar sua conta. Entre com a sua conta Google da escola.');
  if (typeof PERSONIFICADO_ !== 'undefined' && PERSONIFICADO_ && email === PERSONIFICADO_) return;
  const dominio = String(cfg.dominio || '').replace(/^@/, '').toLowerCase().trim();
  if (dominio && !email.endsWith('@' + dominio)) {
    throw new Error('Use a sua conta Google da escola (@' + dominio + '). Você entrou como ' + email + '.');
  }
}

// ============================================================
// Páginas
// ============================================================

function doGet(e) {
  try {
    const email = usuarioAtual_();
    const caso = e && e.parameter ? String(e.parameter.caso || '') : '';
    const modoTeste = !!(e && e.parameter && e.parameter.modo === 'teste');
    // ?como=7: o professor abre o app como o Aluno Teste do 7º (grava resultados; só para professores).
    const como = e && e.parameter && /^[6-9]$/.test(String(e.parameter.como || '')) && ehProfessor_(email) ? String(e.parameter.como) : '';
    if (caso) {
      // Tela do jogo (caso investigativo), em página própria.
      const tc = HtmlService.createTemplateFromFile('Caso');
      tc.casoId = caso.replace(/[^\w-]/g, '');
      tc.appUrl = ScriptApp.getService().getUrl() + (modoTeste ? '?modo=teste' : '');
      tc.como = como;
      tc.medir = medicaoLigada_() ? '1' : '';
      return tc.evaluate().setTitle('English Learning App – Missions')
        .addMetaTag('viewport', 'width=device-width, initial-scale=1');
    }
    // Equipe diretiva: painel do professor em modo "só ver". O link ?equipe nunca leva ao cadastro de aluno.
    const cfg = lerConfig_();
    const professor = ehProfessor_(email, cfg);
    const equipe = !professor && ehEquipe_(email, cfg);
    if (e && e.parameter && 'equipe' in e.parameter && !professor && !equipe) {
      return HtmlService.createHtmlOutput('<div style="font-family:sans-serif;max-width:520px;margin:40px auto;padding:24px;border:1px solid #ddd;border-radius:12px">' +
        '<h2 style="margin-top:0">Acesso não autorizado</h2><p>Este link é da equipe diretiva. A conta <strong>' + String(email || '(não identificada)').replace(/[<>&"]/g, '') +
        '</strong> não está na lista da equipe.</p><p style="color:#666">Peça ao professor para incluir o seu e-mail em Configurações › Equipe diretiva, ou entre com a conta da escola.</p></div>')
        .setTitle('English Learning App – Equipe diretiva').addMetaTag('viewport', 'width=device-width, initial-scale=1');
    }
    // ?modo=teste abre a tela do aluno em modo de demonstração (qualquer conta da escola, inclusive professores).
    const pagina = !modoTeste && !como && (professor || equipe) ? 'Professor' : 'Aluno';
    const t = HtmlService.createTemplateFromFile(pagina);
    t.email = email;
    t.equipe = pagina === 'Professor' && equipe ? '1' : '';
    t.modoTeste = modoTeste ? '1' : '';
    t.como = como;
    // Medição de desempenho (aba ⚡ Desempenho): o navegador só envia se estiver ligada.
    t.medir = medicaoLigada_() ? '1' : '';
    // ?rec=<id da TDA>: vindo do fim dos treinos da recuperação, abre direto as 10 atividades.
    t.rec = e && e.parameter ? String(e.parameter.rec || '').replace(/[^\w-]/g, '') : '';
    return t.evaluate()
      .setTitle(pagina === 'Professor' ? (t.equipe ? 'English Learning App – Equipe diretiva' : 'English Learning App – Professor') : 'English Learning App')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (e) {
    return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;padding:24px">' + e.message + '</p>');
  }
}

/** Manual do aluno (arquivo Manual.html), carregado só quando o aluno clica em "Como funciona". */
function alunoManual() {
  return HtmlService.createHtmlOutputFromFile('Manual').getContent();
}

function incluir(arquivo) {
  return HtmlService.createHtmlOutputFromFile(arquivo).getContent();
}

// ============================================================
// Utilitários de texto
// ============================================================

const MINUSCULAS = ['da', 'de', 'do', 'das', 'dos', 'e'];

function formatarNome_(nome) {
  return String(nome || '').trim().replace(/\s+/g, ' ').toLowerCase().split(' ')
    .map(function (p, i) { return i > 0 && MINUSCULAS.indexOf(p) !== -1 ? p : p.charAt(0).toUpperCase() + p.slice(1); })
    .join(' ');
}

function validarNome_(nome) {
  if (nome.split(' ').length < 2 || nome.length < 5) throw new Error('Informe nome e sobrenome.');
}

function validarTurma_(turma) {
  // As turmas TESTE (Aluno Teste do professor) não aceitam cadastro nem mudança de turma.
  const ok = turmasReais_().some(function (t) { return t.turma === turma; });
  if (!ok) throw new Error('Turma inválida.');
}

// ============================================================
// Área do aluno
// ============================================================

/** Painel do aluno em duas partes: este devolve o que é leve; as missões vêm em seguida (alunoMissoesPainel). */
/** Medida por dentro na aba ⚡ Desempenho (comTempos_). */
function alunoObterEstado() {
  return comTempos_(function () { return alunoObterEstadoMedido_(); });
}

function alunoObterEstadoMedido_() {
  return comLeituraUnica_(alunoObterEstado_);
}

/** Missões, ciclos, Trilha Base e Meu reforço (a parte mais pesada do painel), pedidas logo depois. */
/** Medida por dentro na aba ⚡ Desempenho (comTempos_). */
function alunoMissoesPainel() {
  return comTempos_(function () { return alunoMissoesPainelMedido_(); });
}

function alunoMissoesPainelMedido_() {
  return comLeituraUnica_(function () {
    const email = usuarioAtual_();
    validarAluno_(email, lerConfig_());
    const aluno = alunoPorEmail_(email);
    if (!aluno) throw new Error('Cadastro não encontrado. Recarregue a página.');
    return { missoes: alunoMissoes_(email, String(aluno.turma)), appUrl: ScriptApp.getService().getUrl() };
  });
}

function alunoObterEstado_() {
  const email = usuarioAtual_();
  const cfg = lerConfig_();
  validarAluno_(email, cfg);
  const aluno = alunoPorEmail_(email);
  return {
    email: email,
    cadastroAberto: String(cfg.cadastro_aberto).toUpperCase() !== 'NÃO' && String(cfg.cadastro_aberto).toUpperCase() !== 'NAO',
    turmas: turmasReais_(),
    aluno: aluno ? { nome: aluno.nome, turma: String(aluno.turma) } : null,
    grupo: aluno ? grupoDoAluno_(email, String(aluno.turma)) : null,
    questionarios: aluno ? pendentesDoAluno_(email, String(aluno.turma)) : [],
    tdas: aluno ? alunoTdas_(email, String(aluno.turma)) : [],
    diarias: aluno ? alunoDiarias_(email, String(aluno.turma), cfg) : null,
    missoes: null,
    missoesDepois: !!aluno,
    appUrl: ScriptApp.getService().getUrl(),
  };
}

function alunoCadastrar(nome, turma) {
  const email = usuarioAtual_();
  const cfg = lerConfig_();
  validarAluno_(email, cfg);
  const estado = alunoObterEstado();
  if (!estado.cadastroAberto) throw new Error('O cadastro está fechado. Fale com o professor.');
  nome = formatarNome_(nome);
  validarNome_(nome);
  validarTurma_(turma);

  comTrava_(function () {
    invalidarCacheAba_('Alunos');
    const existe = lerTabela_('Alunos').some(function (a) { return String(a.email).toLowerCase() === email; });
    if (existe) throw new Error('Você já está cadastrado. Recarregue a página.');
    const agora = new Date();
    aba_('Alunos').appendRow(linhaDe_('Alunos', { email: email, nome: nome, turma: turma, cadastrado_em: agora, atualizado_em: agora }));
  });
  return alunoObterEstado();
}

/** Colegas do grupo mais recente da turma. O aluno não vê níveis nem notas. */
function grupoDoAluno_(email, turma) {
  const linhas = lerTabela_('Grupos').filter(function (g) { return String(g.turma) === turma; });
  if (!linhas.length) return null;
  const ultimoMes = linhas.map(function (g) { return String(g.mes); }).sort().pop();
  const doMes = linhas.filter(function (g) { return String(g.mes) === ultimoMes; });
  const meu = doMes.filter(function (g) { return String(g.email).toLowerCase() === email; })[0];
  if (!meu) return null;
  return {
    mes: ultimoMes,
    grupo: meu.grupo,
    colegas: doMes.filter(function (g) { return g.grupo === meu.grupo; }).map(function (g) { return g.nome; }),
  };
}

// ============================================================
// Painel do professor
// ============================================================

function profResumo() {
  return comTempos_(function () { return profResumo_(); });
}

function profResumo_() {
  const email = exigirLeitura_();
  const cfg = lerConfig_();
  const soVer = !ehProfessor_(email, cfg);
  const alunos = lerTabela_('Alunos');
  const turmas = listarTurmas_().map(function (t) {
    t.total = alunos.filter(function (a) { return String(a.turma) === t.turma; }).length;
    return t;
  });
  return {
    turmas: turmas,
    series: SERIES,
    totalAlunos: alunos.filter(function (a) { return !ehEmailAlunoTeste_(a.email); }).length,
    maxPorTurma: MAX_ALUNOS_TURMA,
    link: ScriptApp.getService().getUrl(),
    temChaveApi: temChaveApi_(),
    config: {
      dominio: String(cfg.dominio || ''),
      professores: soVer ? '' : String(cfg.professores || ''),
      equipe: soVer ? '' : String(cfg.equipe || ''),
      cadastro_aberto: String(cfg.cadastro_aberto || 'SIM'),
      canva_tda: String(cfg.canva_tda || 'SIM'),
      faixa_basico: Number(cfg.faixa_basico),
      faixa_intermediario: Number(cfg.faixa_intermediario),
      faixa_avancado: Number(cfg.faixa_avancado),
      diaria_verde: Number(cfg.diaria_verde) || 100,
      diaria_amarelo: Number(cfg.diaria_amarelo) || 80,
      diaria_laranja: Number(cfg.diaria_laranja) || 50,
    },
  };
}

function profListarAlunos() {
  exigirLeitura_();
  const niveis = calcularNiveis_(lerConfig_());
  return lerTabela_('Alunos').map(function (a) {
    const email = String(a.email).toLowerCase();
    const n = niveis[email] || { media: null, nivel: '', avaliacoes: 0 };
    return {
      email: email, nome: String(a.nome), turma: String(a.turma), cadastrado_em: String(a.cadastrado_em),
      media: n.media, nivel: n.nivel, avaliacoes: n.avaliacoes,
    };
  });
}

/** Cria (emailOriginal vazio) ou edita um aluno. Se o e-mail mudar, o histórico acompanha. */
function profSalvarAluno(dados) {
  exigirProfessor_();
  const email = String(dados.email || '').toLowerCase().trim();
  const original = String(dados.emailOriginal || '').toLowerCase().trim();
  const nome = formatarNome_(dados.nome);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('E-mail inválido.');
  validarNome_(nome);
  validarTurma_(dados.turma);

  comTrava_(function () {
    const alunos = lerTabela_('Alunos');
    const duplicado = alunos.some(function (a) { return String(a.email).toLowerCase() === email && email !== original; });
    if (duplicado) throw new Error('Já existe um aluno com esse e-mail.');
    const aba = aba_('Alunos');

    if (!original) {
      const agora = new Date();
      aba.appendRow(linhaDe_('Alunos', { email: email, nome: nome, turma: dados.turma, cadastrado_em: agora, atualizado_em: agora }));
      return;
    }
    const atual = alunos.filter(function (a) { return String(a.email).toLowerCase() === original; })[0];
    if (!atual) throw new Error('Aluno não encontrado. Recarregue a página.');
    const cadastro = aba.getRange(atual._linha, 4).getValue();
    aba.getRange(atual._linha, 1, 1, CABECALHOS.Alunos.length)
      .setValues([linhaDe_('Alunos', { email: email, nome: nome, turma: dados.turma, cadastrado_em: cadastro, atualizado_em: new Date() })]);
    if (email !== original) trocarEmailNoHistorico_(original, email);
  });
  return profListarAlunos();
}

function trocarEmailNoHistorico_(antigo, novo) {
  ['Respostas', 'Grupos', 'Jogadas'].forEach(function (nome) {
    const aba = aba_(nome);
    const col = CABECALHOS[nome].indexOf('email') + 1;
    const n = aba.getLastRow() - 1;
    if (n < 1) return;
    const faixa = aba.getRange(2, col, n, 1);
    const valores = faixa.getValues().map(function (l) { return [String(l[0]).toLowerCase() === antigo ? novo : l[0]]; });
    faixa.setValues(valores);
  });
}

/** Remove o cadastro. As respostas antigas ficam guardadas e voltam a valer se o aluno se cadastrar de novo. */
function profExcluirAluno(email) {
  exigirProfessor_();
  email = String(email || '').toLowerCase();
  comTrava_(function () {
    const alvo = lerTabela_('Alunos').filter(function (a) { return String(a.email).toLowerCase() === email; })[0];
    if (!alvo) throw new Error('Aluno não encontrado. Recarregue a página.');
    aba_('Alunos').deleteRow(alvo._linha);
  });
  return profListarAlunos();
}

function profSalvarConfig(novos) {
  const email = exigirProfessor_();
  const b = Number(novos.faixa_basico), i = Number(novos.faixa_intermediario), a = Number(novos.faixa_avancado);
  if (!(b > 0 && b < i && i < a && a <= 100)) throw new Error('As faixas devem ser crescentes: Básico < Intermediário < Avançado ≤ 100.');
  const professores = String(novos.professores || '').toLowerCase();
  if (professores.split(/[\s,;]+/).indexOf(email) === -1 && email !== Session.getEffectiveUser().getEmail().toLowerCase()) {
    throw new Error('Seu próprio e-mail precisa continuar na lista de professores.');
  }
  const dv = Number(novos.diaria_verde), da = Number(novos.diaria_amarelo), dl = Number(novos.diaria_laranja);
  if (!(dl > 0 && dl < da && da < dv && dv <= 100)) {
    throw new Error('Faixas das entregas diárias devem ser crescentes: laranja < amarelo < verde ≤ 100.');
  }
  const valores = {
    diaria_verde: dv,
    diaria_amarelo: da,
    diaria_laranja: dl,
    dominio: String(novos.dominio || '').replace(/^@/, '').toLowerCase().trim(),
    professores: professores,
    equipe: String(novos.equipe || '').toLowerCase().split(/[\s,;]+/).filter(String).join(', '),
    cadastro_aberto: novos.cadastro_aberto === 'NÃO' ? 'NÃO' : 'SIM',
    canva_tda: novos.canva_tda === 'NÃO' ? 'NÃO' : 'SIM',
    faixa_basico: b,
    faixa_intermediario: i,
    faixa_avancado: a,
  };
  comTrava_(function () {
    const aba = aba_('Config');
    const existentes = {};
    lerTabela_('Config').forEach(function (l) {
      existentes[l.chave] = true;
      if (valores.hasOwnProperty(l.chave)) aba.getRange(l._linha, 2).setValue(valores[l.chave]);
    });
    // Chaves novas (de versões mais recentes) que ainda não existem na planilha.
    CONFIG_PADRAO.forEach(function (item) {
      if (!existentes[item[0]] && valores.hasOwnProperty(item[0])) aba.appendRow([item[0], valores[item[0]], item[2]]);
    });
  });
  return profResumo();
}
