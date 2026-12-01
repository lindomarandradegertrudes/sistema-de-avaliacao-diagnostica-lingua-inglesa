/**
 * Etapa 3: catálogo de habilidades por série (Mapa de Progressão 2026) e etiquetagem automática.
 * Toda questão (pelo "tópico") e todo cadeado (pela etiqueta sigla · foco) é ligado a um item do catálogo
 * por palavras-chave. Nada é gravado: a etiqueta é calculada na hora, então questões novas já entram etiquetadas.
 * Ordem importa: o primeiro item cujas palavras aparecem no texto vence (itens específicos vêm antes dos gerais).
 */

const HABILIDADES = {
  '6º': [
    { id: '6-genitivo', nome: "Genitive 's", codigo: 'EF06LI22', chaves: ["genitive", "'s", 'genitivo', 'caso possessivo'] },
    { id: '6-possessivos', nome: 'Possessive adjectives', codigo: 'EF06LI23', chaves: ['possessive', 'possessivo', 'his/her', 'his or her'] },
    { id: '6-pronomes', nome: 'Subject pronouns', codigo: 'EF06LI19', chaves: ['subject pronoun', 'pronomes pessoais', 'pronouns'] },
    { id: '6-presentcont', nome: 'Present continuous', codigo: 'EF06LI20', chaves: ['present continuous', 'continuous', '-ing'] },
    { id: '6-present3', nome: 'Simple present (he/she/it)', codigo: 'EF06LI19', chaves: ['3a pessoa', 'he/she', '+ -s', "doesn't", 'does'] },
    { id: '6-tobe', nome: 'Verb to be', codigo: 'EF06LI19', chaves: ['verb to be', 'to be', 'am/is/are', 'is/are'] },
    { id: '6-paises', nome: 'Countries and nationalities', codigo: 'EF06LI17', chaves: ['countr', 'nationalit', 'paises'] },
    { id: '6-familia', nome: 'Family', codigo: 'EF06LI17', chaves: ['family', 'familia'] },
    { id: '6-rotina', nome: 'Routine, days and time', codigo: 'EF06LI17', chaves: ['rotina', 'routine', 'horas', 'dias da semana', 'lugares da escola', 'i play', 'i + verbo', 'i/we'] },
    // Acrescentadas em 12/2026 (início do ano, referência BNCC; o Mapa 2027 ainda não saiu).
    { id: '6-imperativo', nome: 'Imperative (commands)', codigo: 'EF06LI21', chaves: ['imperative', 'imperativo', 'commands', 'comandos', 'instructions', 'instrucoes'] },
    { id: '6-classroom', nome: 'Classroom language and greetings', codigo: 'EF06LI01', chaves: ['classroom language', 'classroom', 'sala de aula', 'greetings', 'cumprimentos', 'saudacoes'] },
    { id: '6-oral', nome: 'Listening', codigo: 'EF06LI04', chaves: ['compreensao oral', 'oral', 'listening'] },
    { id: '6-inferencia', nome: 'Reading: inference and purpose', codigo: 'EF06LI07', chaves: ['implicita', 'inferencia', 'finalidade', 'assunto', 'genero'] },
    { id: '6-leitura', nome: 'Reading: specific information', codigo: 'EF06LI09', chaves: ['explicita', 'localizar', 'leitura', 'cruzar', 'informacao'] },
  ],
  '7º': [
    { id: '7-pasttobe', nome: 'Past of verb to be', codigo: 'EF07LI15', chaves: ['past of verb to be', 'was/were', 'was or were'] },
    { id: '7-past', nome: 'Simple past', codigo: 'EF07LI15', chaves: ['simple past', 'past', 'passado', 'regular', 'irregular'] },
    { id: '7-preposicoes', nome: 'Prepositions in / on / at', codigo: 'EF07LI15', chaves: ['prepositions of time', 'in/on/at', 'preposic'] },
    { id: '7-conectores', nome: 'Connectors', codigo: 'EF07LI15', chaves: ['connector', 'conector'] },
    { id: '7-can', nome: 'Can / could', codigo: 'EF07LI20', chaves: ['can/could', 'can', 'could', 'habilidades'] },
    { id: '7-pronomes', nome: 'Subject and object pronouns', codigo: 'EF07LI19', chaves: ['object pronoun', 'subject and object', 'pronomes'] },
    { id: '7-comida', nome: 'Food, countable and uncountable', codigo: 'EF07LI25-JO', chaves: ['food', 'countable', 'uncountable', 'quantifier', 'much', 'many', 'imperative', 'recipe', 'comida'] },
    { id: '7-presentcont', nome: 'Present continuous (review)', codigo: 'EF06LI20', chaves: ['present continuous', 'continuous', 'presente continuo', '-ing'] },
    { id: '7-present', nome: 'Simple present', codigo: 'EF07LI06', chaves: ['simple present'] },
    { id: '7-dicionario', nome: 'Bilingual dictionary', codigo: '', chaves: ['dictionary', 'dicionario', 'bilingual', 'bilingue'] },
    { id: '7-oral', nome: 'Listening', codigo: 'EF07LI04', chaves: ['compreensao oral', 'oral', 'listening'] },
    { id: '7-global', nome: 'Reading: global meaning', codigo: 'EF07LI06', chaves: ['genero', 'lingua franca', 'cognat', 'inferencia', 'global', 'cruzar'] },
    { id: '7-leitura', nome: 'Reading: specific information', codigo: 'EF07LI09', chaves: ['explicita', 'selecionar', 'localizar', 'leitura', 'informacao'] },
  ],
  '8º': [
    { id: '8-goingto', nome: 'Future: going to', codigo: 'EF08LI14', chaves: ['going to'] },
    { id: '8-will', nome: 'Future: will', codigo: 'EF08LI14', chaves: ['will'] },
    { id: '8-futuro', nome: 'Future time expressions', codigo: 'EF08LI12', chaves: ['future time', 'future', 'futuro'] },
    { id: '8-comparativos', nome: 'Comparatives and superlatives', codigo: 'EF08LI15', chaves: ['comparativ', 'superlativ'] },
    { id: '8-prefixos', nome: 'Prefixes and suffixes', codigo: 'EF08LI13', chaves: ['prefix', 'suffix', 'prefixo', 'sufixo', 'palavras novas'] },
    { id: '8-relativos', nome: 'Relative pronouns', codigo: 'EF08LI17', chaves: ['relative', 'relativo', 'who', 'which', 'whose'] },
    { id: '8-oral', nome: 'Listening', codigo: 'EF08LI03', chaves: ['compreensao oral', 'oral', 'listening'] },
    { id: '8-inferencia', nome: 'Reading: inference and literature', codigo: 'EF08LI05', chaves: ['inferencia', 'inference', 'narrativa', 'implicita', 'literatura', 'rima', 'cultural', 'cruzar'] },
    { id: '8-leitura', nome: 'Reading: specific information', codigo: 'EF08LI05', chaves: ['explicita', 'localizar', 'leitura', 'informacao'] },
  ],
  '9º': [
    { id: '9-presentperfect', nome: 'Present perfect', codigo: 'EF09LI21-JO', chaves: ['present perfect', 'has/have', 'particip'] },
    { id: '9-advtempo', nome: 'Since / for / already / yet / never', codigo: 'EF09LI020-JO', chaves: ['since', 'already', 'yet', 'never', 'ever'] },
    { id: '9-condicionais', nome: 'Conditionals (if)', codigo: 'EF09LI15', chaves: ['conditional', 'condicional', 'if-clause'] },
    { id: '9-modais', nome: 'Modals: should / must / have to', codigo: 'EF09LI16', chaves: ['modal', 'should', 'must', 'have to'] },
    { id: '9-conectores', nome: 'Connectors', codigo: 'EF09LI14', chaves: ['connector', 'conector'] },
    { id: '9-digital', nome: 'Digital language', codigo: 'EF09LI13', chaves: ['digital', 'abreviac', 'acronim'] },
    { id: '9-expansao', nome: 'English in the world', codigo: 'EF09LI17', chaves: ['expansao', 'expansion', 'colonizac', 'english in the world', 'emprestimo'] },
    { id: '9-fato', nome: 'Fact × opinion', codigo: 'EF09LI06', chaves: ['fato', 'opiniao', 'fact', 'opinion', 'fake news'] },
    { id: '9-argumentos', nome: 'Arguments and evidence', codigo: 'EF09LI07', chaves: ['argumento', 'evidencia'] },
    { id: '9-oral', nome: 'Listening', codigo: 'EF09LI07', chaves: ['compreensao oral', 'oral', 'listening'] },
    { id: '9-leitura', nome: 'Reading: specific information', codigo: 'EF09LI07', chaves: ['explicita', 'localizar', 'leitura', 'cruzar', 'informacao'] },
  ],
  // Habilidades da Trilha Base (iguais para todas as séries; etiquetas com código "BASE").
  base: [
    { id: 'b-possessivos', nome: 'Base: possessives', codigo: 'BASE', chaves: ['possessiv', 'his/her'] },
    { id: 'b-havehas', nome: 'Base: have / has', codigo: 'BASE', chaves: ['have/has'] },
    { id: 'b-presentcont', nome: 'Base: present continuous', codigo: 'BASE', chaves: ['present continuous', '-ing'] },
    { id: 'b-can', nome: "Base: can / can't", codigo: 'BASE', chaves: ['can', 'verbos de acao'] },
    { id: 'b-like', nome: "Base: like / don't like and food", codigo: 'BASE', chaves: ['like', 'comida', 'bebida'] },
    { id: 'b-lugares', nome: 'Base: places and there is / are', codigo: 'BASE', chaves: ['there is', 'lugares', 'preposicoes de lugar'] },
    { id: 'b-present3', nome: 'Base: he / she + -s', codigo: 'BASE', chaves: ['he/she', 'frequencia', 'dias da semana'] },
    { id: 'b-rotina', nome: 'Base: routine and time', codigo: 'BASE', chaves: ['rotina', 'horas', 'sequencia', 'i/we'] },
    { id: 'b-tobe', nome: 'Base: verb to be', codigo: 'BASE', chaves: ['to be', 'am/is/are', 'is/are'] },
    { id: 'b-familia', nome: 'Base: family and people', codigo: 'BASE', chaves: ['familia', 'descrever pessoas', 'idade'] },
    { id: 'b-oral', nome: 'Base: listening', codigo: 'BASE', chaves: ['compreensao oral', 'oral'] },
    { id: 'b-leitura', nome: 'Base: reading', codigo: 'BASE', chaves: ['localizar', 'cruzar', 'informacao'] },
  ],
};

function semAcento_(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'").replace(/[ºª]/g, 'a');
}

/** A palavra-chave aparece no texto? Chaves curtas (até 4 letras) precisam ser palavra inteira. */
function temChave_(texto, chave) {
  const c = semAcento_(chave);
  if (c.length > 4 || /[^a-z]/.test(c)) return texto.indexOf(c) !== -1;
  return new RegExp('(^|[^a-z])' + c + '([^a-z]|$)').test(texto);
}

/** Catálogo usado para uma série: os itens da série + os da Trilha Base. */
function catalogoDaSerie_(serie) {
  return (HABILIDADES[serie] || []).concat(HABILIDADES.base);
}

/**
 * Item do catálogo para um texto (tópico da questão ou foco do cadeado) e uma sigla opcional.
 * Etiqueta "BASE" procura só na Trilha Base; as outras procuram na série. Sem palavra-chave, usa a sigla.
 */
function habilidadeDe_(serie, texto, codigo) {
  const t = semAcento_(texto);
  if (t === 'tutorial') return null;
  const base = /^BASE/.test(String(codigo || ''));
  const lista = base ? HABILIDADES.base : (HABILIDADES[serie] || []);
  const porChave = lista.filter(function (h) { return h.chaves.some(function (k) { return temChave_(t, k); }); });
  if (porChave.length) {
    const mesmoCodigo = codigo ? porChave.filter(function (h) { return h.codigo === codigo; })[0] : null;
    return mesmoCodigo || porChave[0];
  }
  if (codigo && !base) return lista.filter(function (h) { return h.codigo === codigo; })[0] || null;
  return null;
}

// ============================================================
// Habilidades criadas pelo professor (aba HabilidadesExtras)
// Entram no fim do catálogo da série: em todo lugar que usa HABILIDADES['7º'] (editor da TDA, recuperação,
// Meu reforço, fichas, correção com IA, relatórios). Os itens fixos acima continuam vindo primeiro.
// ============================================================

var EXTRAS_HAB_ = null; // por execução

function habilidadesExtras_() {
  if (EXTRAS_HAB_) return EXTRAS_HAB_;
  // Durante o carregamento dos arquivos o resto do app ainda não existe: usa só o catálogo fixo.
  if (typeof lerTabela_ !== 'function' || typeof planilha_ !== 'function') return {};
  const res = {};
  try {
    if (planilha_().getSheetByName('HabilidadesExtras')) {
      lerTabela_('HabilidadesExtras').forEach(function (l) {
        const serie = String(l.serie);
        const id = String(l.id || '');
        if (!id || !l.nome) return;
        const chaves = String(l.chaves || '').split(',').map(function (c) { return c.trim(); }).filter(String);
        (res[serie] = res[serie] || []).push({ id: id, nome: String(l.nome), codigo: String(l.codigo || ''),
          chaves: chaves.length ? chaves : [String(l.nome)], extra: true });
      });
    }
  } catch (e) { /* sem a aba ou planilha indisponível: segue com o catálogo fixo */ }
  EXTRAS_HAB_ = res;
  return res;
}

(function () {
  ['6º', '7º', '8º', '9º'].forEach(function (serie) {
    const fixas = HABILIDADES[serie];
    Object.defineProperty(HABILIDADES, serie, {
      enumerable: true, configurable: true,
      get: function () {
        const extras = habilidadesExtras_()[serie];
        return extras && extras.length ? fixas.concat(extras) : fixas;
      },
    });
  });
})();

function idNovaHabilidade_(serie, nome) {
  const base = serie.charAt(0) + '-x-' + (semAcento_(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'hab');
  let id = base, n = 2;
  while (habilidadeExiste_(id)) id = base + '-' + (n++);
  return id;
}

/** Cria uma habilidade da série. dados: { serie, nome, codigo, chaves (texto separado por vírgula) }. Devolve o id. */
function criarHabilidade_(dados) {
  const serie = String(dados.serie || '');
  if (SERIES.indexOf(serie) === -1) throw new Error('Escolha a série da habilidade.');
  const nome = String(dados.nome || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (nome.length < 3) throw new Error('Dê um nome à habilidade (ex.: "Should / shouldn\'t").');
  const codigo = String(dados.codigo || '').replace(/\s+/g, '').toUpperCase().slice(0, 20);
  const igual = (HABILIDADES[serie] || []).filter(function (h) { return semAcento_(h.nome) === semAcento_(nome); })[0];
  if (igual) return igual.id;
  const chaves = String(dados.chaves || '').split(/[,;\n]+/).map(function (c) { return c.trim(); }).filter(String).slice(0, 12);
  const id = idNovaHabilidade_(serie, nome);
  comTrava_(function () {
    garantirAba_('HabilidadesExtras').appendRow(linhaDe_('HabilidadesExtras', {
      id: id, serie: serie, nome: nome, codigo: codigo, chaves: (chaves.length ? chaves : [nome]).join(', '), criado_em: new Date(),
    }));
  });
  EXTRAS_HAB_ = null; // a próxima leitura já inclui a nova
  return id;
}

/** Professor cria uma habilidade (aba Habilidades ou editor da TDA). Devolve { id, catalogo }. */
function profCriarHabilidade(dados) {
  exigirProfessor_();
  const id = criarHabilidade_(dados || {});
  return { id: id, catalogo: profHabilidadesTda() };
}

/** Exclui uma habilidade criada pelo professor (as fixas não podem ser excluídas). Não exclui se alguma TDA usa. */
function profExcluirHabilidade(id) {
  exigirProfessor_();
  id = String(id || '');
  const usada = lerQuestionarios_().filter(function (q) { return q.tipo === 'tda' && q.tda && (q.tda.habilidades || []).indexOf(id) !== -1; });
  if (usada.length) throw new Error('Esta habilidade está marcada em ' + usada.length + ' TDA(s) (ex.: "' + usada[0].titulo + '"). Desmarque no editor antes de excluir.');
  comTrava_(function () {
    const linha = lerTabela_('HabilidadesExtras').filter(function (l) { return String(l.id) === id; })[0];
    if (!linha) throw new Error('Só dá para excluir habilidades criadas por você.');
    aba_('HabilidadesExtras').deleteRow(linha._linha);
  });
  EXTRAS_HAB_ = null;
  return profHabilidadesTda();
}

/**
 * Habilidades vindas do JSON da TDA (planejamento): id, nome ou código BNCC, ou { nome, codigo }.
 * Acha no catálogo da série; o que não existir e tiver nome é criado como habilidade nova.
 * Devolve { ids (no máximo 3), avisos }.
 */
function resolverHabilidadesJson_(serie, lista) {
  const ids = [], avisos = [];
  (Array.isArray(lista) ? lista : lista ? [lista] : []).forEach(function (item) {
    const obj = item && typeof item === 'object' ? item : { texto: String(item || '') };
    const texto = String(obj.id || obj.nome || obj.texto || '').trim();
    const codigo = String(obj.codigo || (/^EF\d{2}LI\d{2}/i.test(texto) ? texto : '')).trim().toUpperCase();
    const cat = HABILIDADES[serie] || [];
    let h = cat.filter(function (x) { return x.id === texto; })[0]
      || cat.filter(function (x) { return texto && semAcento_(x.nome) === semAcento_(texto); })[0];
    if (!h && codigo) {
      const doCodigo = cat.filter(function (x) { return x.codigo.toUpperCase() === codigo; });
      if (doCodigo.length === 1) h = doCodigo[0];
      else if (doCodigo.length > 1 && !obj.nome) { avisos.push('O código ' + codigo + ' tem ' + doCodigo.length + ' habilidades no ' + serie + ' ano: marque a certa no editor.'); return; }
    }
    if (!h) {
      const nome = String(obj.nome || (codigo ? '' : texto)).trim();
      if (!nome) { if (codigo) avisos.push('Habilidade ' + codigo + ' não encontrada no ' + serie + ' ano: marque no editor.'); return; }
      const id = criarHabilidade_({ serie: serie, nome: nome, codigo: codigo });
      avisos.push('Habilidade nova criada no ' + serie + ' ano: "' + nome + '"' + (codigo ? ' (' + codigo + ')' : '') + '.');
      h = { id: id };
    }
    if (ids.indexOf(h.id) === -1) ids.push(h.id);
  });
  if (ids.length > MAX_HABILIDADES_TDA) avisos.push('A TDA veio com ' + ids.length + ' habilidades: ficaram as ' + MAX_HABILIDADES_TDA + ' primeiras.');
  return { ids: ids.slice(0, MAX_HABILIDADES_TDA), avisos: avisos };
}

// ============================================================
// Etapa 2: ficha e exercícios de treino de uma habilidade, gerados no claude.ai (sem custo)
// O pedido traz a habilidade e o formato; a resposta tem a 📖 ficha e de 6 a 12 exercícios curtos
// (os mesmos tipos do "Criar com IA": leitura e completar). A ficha entra na hora (dá para editar);
// os exercícios entram ocultos e só vão para os treinos (recuperação e Meu reforço) depois de "Liberar".
// ============================================================

const EXERCICIOS_MATERIAL_ = 10;

/** Por habilidade da série: tem ficha? quantos exercícios de treino (liberados e ocultos)? */
function materialDaSerie_(serie) {
  const lista = HABILIDADES[serie] || [];
  const editadas = fichasEditadas_();
  const padrao = fichasPadrao_();
  const cont = {};
  lista.forEach(function (h) { cont[h.id] = { liberados: 0, ocultos: 0 }; });
  lerCasos_().forEach(function (c) {
    if (c.dados.reforco || c.dados.recuperacao || c.dados.missao === 'tutorial') return;
    if (c.serie !== serie && c.serie !== SERIE_TODAS) return;
    if ((c.dados.evidencias || []).length) return;
    const oculto = c.dados.gerado && ehAvulso_(c) && c.status !== 'aberto';
    (c.dados.travas || []).forEach(function (t) {
      const e = (t.etiquetas || [])[0];
      const h = e ? habilidadeDe_(serie, e.foco, e.codigo) : null;
      if (h && cont[h.id]) cont[h.id][oculto ? 'ocultos' : 'liberados']++;
    });
  });
  return lista.map(function (h) {
    return { id: h.id, nome: h.nome, codigo: h.codigo, extra: !!h.extra, chaves: h.extra ? h.chaves.join(', ') : '',
      ficha: !!fichaDe_(h.id, editadas, padrao), exercicios: cont[h.id].liberados, ocultos: cont[h.id].ocultos };
  });
}

function profMaterialHabilidades(serie) {
  exigirProfessor_();
  if (SERIES.indexOf(String(serie)) === -1) throw new Error('Escolha a série.');
  return materialDaSerie_(String(serie));
}

function serieDaHabilidade_(id) {
  return SERIES.filter(function (s) { return (HABILIDADES[s] || []).some(function (h) { return h.id === id; }); })[0] || '';
}

/** Texto do pedido para o claude.ai: ficha + exercícios de uma habilidade. */
function profPedidoMaterialHabilidade(id) {
  exigirProfessor_();
  id = String(id || '');
  const serie = serieDaHabilidade_(id);
  if (!serie) throw new Error('Habilidade não encontrada.');
  const h = habilidadePorId_(serie, id);
  const temFicha = !!fichaDe_(id, fichasEditadas_(), fichasPadrao_());
  const L = [];
  L.push('Você vai criar material de estudo para um aplicativo de inglês de uma escola pública de Joinville (SC).');
  L.push('Os alunos do ' + serie + ' ano têm POUCO conhecimento de inglês: frases curtas, vocabulário simples, apoio visual (emojis).');
  L.push('');
  L.push('HABILIDADE: "' + h.id + '" = ' + h.nome + (h.codigo ? ' (' + h.codigo + ')' : '') + ' · ' + serie + ' ano');
  if (h.extra && h.chaves.length) L.push('Palavras-chave do professor: ' + h.chaves.join(', '));
  L.push('');
  L.push('TAREFA');
  L.push('1) "ficha"' + (temFicha ? ' (opcional: esta habilidade já tem ficha; mande só se quiser propor outra; senão, omita o campo)' : '') + ': a teoria antes do treino, em PORTUGUÊS simples, com exemplos em inglês:');
  L.push('   - "regra": 2 a 4 frases explicando a regra/uso; pode usar **negrito** e ==destaque==;');
  L.push('   - "atencao": 1 a 3 pontos de atenção curtos;');
  L.push('   - "exemplos": 3 a 5 itens { "en": frase em inglês, "pt": tradução };');
  L.push('   - "erro": o erro mais comum { "errado", "certo", "porque" };');
  L.push('   - "check": 1 pergunta de múltipla escolha sem nota { "pergunta", "opcoes" (3), "correta" (índice 0–2), "explicacao" }.');
  L.push('2) "itens": exatamente ' + EXERCICIOS_MATERIAL_ + ' EXERCÍCIOS CURTOS desta habilidade (6 "completar" e 4 "leitura"), todos com "habilidade": "' + h.id + '":');
  L.push('   - "completar": uma frase com UMA lacuna ___, 2 ou 3 "opcoes", "certa" = TEXTO exato da opção correta, "dica" curta em português e "figura" (emoji, opcional);');
  L.push('   - "leitura": "texto" de 1 a 3 frases + "pergunta" com 3 "opcoes"; "certa" = índice (0, 1 ou 2) da correta;');
  L.push('   - "foco": 2 a 5 palavras dizendo o que o exercício treina.');
  L.push('');
  L.push('REGRAS');
  L.push('- Cada resposta certa é única e sem ambiguidade; distratores plausíveis, mas claramente errados. Varie a posição da certa.');
  L.push('- Nada de violência, marcas reais, pessoas reais ou temas sensíveis. Comandos e frases curtíssimos.');
  L.push('- Não repita a mesma frase em dois exercícios. Responda SOMENTE com o JSON, dentro de um bloco ```json, sem comentários.');
  L.push('');
  L.push('FORMATO (o conteúdo é só exemplo de outra habilidade):');
  L.push('```json');
  L.push(JSON.stringify({ tipo: 'material', serie: serie, habilidade: h.id, tema: h.nome,
    ficha: { regra: 'Usamos **should** para dar ==conselhos==. Depois de should, o verbo fica na forma base.', atencao: ['Não use "to" depois de should.'],
      exemplos: [{ en: 'You should drink water.', pt: 'Você deveria beber água.' }],
      erro: { errado: 'You should to sleep.', certo: 'You should sleep.', porque: 'Depois de should não vem "to".' },
      check: { pergunta: 'Qual frase está certa?', opcoes: ['She should rests.', 'She should rest.', 'She should to rest.'], correta: 1, explicacao: 'Should + verbo base.' } },
    itens: [
      { tipo: 'completar', figura: '🤒', frase: 'You ___ stay in bed.', opcoes: ['should', 'shoulds'], certa: 'should', habilidade: h.id, foco: 'should + verbo', dica: 'should não muda' },
      { tipo: 'leitura', texto: 'Mia has a headache. Her mom says: "You should sleep."', pergunta: 'What should Mia do?', opcoes: ['sleep', 'run', 'eat candy'], certa: 0, habilidade: h.id, foco: 'conselho' },
    ] }, null, 1));
  L.push('```');
  return L.join('\n');
}

/** Importa a resposta: grava a ficha e os exercícios (ocultos até "Liberar"). */
function profImportarMaterialHabilidade(texto) {
  exigirProfessor_();
  const d = extrairJson_(texto);
  if (String(d.tipo || '') !== 'material') throw new Error('Esta resposta não é de material de habilidade ("tipo": "material"). Para casos e exercícios gerais, use Jogos › Criar com IA.');
  const id = String(d.habilidade || '');
  const serie = serieDaHabilidade_(id);
  if (!serie) throw new Error('A resposta não traz uma habilidade conhecida em "habilidade" (veio "' + id + '").');
  const h = habilidadePorId_(serie, id);
  let ficha = false;
  if (d.ficha) {
    profSalvarFicha(id, d.ficha);
    ficha = true;
  }
  let exercicios = 0;
  if (Array.isArray(d.itens) && d.itens.length) {
    // Todos os exercícios ficam com esta habilidade (mesmo que a IA tenha escrito outra).
    const itens = d.itens.map(function (it) { return Object.assign({}, it, { habilidade: id }); });
    const casos = exerciciosGerados_({ serie: serie, tema: 'Study · ' + h.nome, itens: itens }, carimbo_());
    casos.forEach(function (c) { c.materialHab = id; });
    salvarCasos_(casos);
    exercicios = casos.reduce(function (s, c) { return s + c.travas.length; }, 0);
  }
  if (!ficha && !exercicios) throw new Error('A resposta não tem "ficha" nem "itens".');
  return { habilidade: h.nome, ficha: ficha, exercicios: exercicios, serie: serie, material: materialDaSerie_(serie) };
}

/** Libera (ou oculta) os exercícios gerados para uma habilidade: entram nos treinos da recuperação e do Meu reforço. */
function profLiberarMaterialHabilidade(id, liberar) {
  exigirProfessor_();
  id = String(id || '');
  const serie = serieDaHabilidade_(id);
  if (!serie) throw new Error('Habilidade não encontrada.');
  comTrava_(function () {
    const col = CABECALHOS.Casos.indexOf('status') + 1;
    lerCasos_().filter(function (c) { return c.dados.gerado && ehAvulso_(c) && c.dados.materialHab === id; })
      .forEach(function (c) { garantirAba_('Casos').getRange(c._linha, col).setValue(liberar === false ? 'rascunho' : 'aberto'); });
  });
  return materialDaSerie_(serie);
}
