/**
 * Medição de desempenho (aba "⚡ Desempenho" do professor).
 * O navegador cronometra cada chamada ao servidor (Medicao.html) e envia em pacotes; aqui cada pacote vira
 * uma linha da aba Desempenho. Não guarda nome nem e-mail: só a página, a ação, o tempo e se deu erro.
 * Um "ping" (chamada vazia) mede quanto é só rede + Google, para separar do trabalho do app.
 */

const MAX_ITENS_DESEMPENHO = 60;
const PAGINAS_DESEMPENHO = ['aluno', 'teste', 'caso', 'professor'];

function medicaoLigada_() {
  return PropertiesService.getScriptProperties().getProperty('MEDIR_DESEMPENHO') !== 'NAO';
}

/** Chamada vazia: o tempo dela é a rede + o Google acordar o app (sem trabalho nenhum). */
function pingDesempenho() { return 1; }

/** Recebe um pacote de medições do navegador. Sem a trava única: cada pacote é uma linha nova. */
function registrarDesempenho(pagina, lote) {
  if (!medicaoLigada_()) return false;
  pagina = PAGINAS_DESEMPENHO.indexOf(String(pagina)) !== -1 ? String(pagina) : 'aluno';
  const itens = (Array.isArray(lote) ? lote : []).slice(0, MAX_ITENS_DESEMPENHO).map(function (x) {
    x = x || {};
    const f = String(x.f || '');
    const ms = Math.round(Number(x.ms));
    if (!/^[\w]{1,40}$/.test(f) || !(ms >= 0 && ms <= 600000)) return null;
    const item = { f: f, ms: ms, ok: x.ok ? 1 : 0, t: Math.min(Math.max(Math.round(Number(x.t) || 0), 0), 5) };
    if (!x.ok && x.e) item.e = String(x.e).slice(0, 80);
    return item;
  }).filter(Boolean);
  if (!itens.length) return true;
  garantirAba_('Desempenho').appendRow(linhaDe_('Desempenho', { registrado_em: new Date(), pagina: pagina, itens_json: JSON.stringify(itens) }));
  return true;
}

/** "dd/MM/yyyy HH:mm" (como lerTabela_ devolve as datas) → milissegundos. */
function msDeDataHora_(texto) {
  const m = String(texto || '').match(/^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2}))?/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4] || 0), Number(m[5] || 0)).getTime() : 0;
}

/** Resumo por página e ação: vezes, tempo típico (mediana), 90% das vezes, pior, erros e quantas caíram na fila. */
function profDesempenho(dias) {
  exigirProfessor_();
  dias = Math.min(Math.max(Number(dias) || 1, 1), 60);
  const hoje = new Date();
  const desde = dias === 1 ? new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()).getTime() : Date.now() - dias * 86400000;
  const grupos = {};
  let pacotes = 0;
  garantirAba_('Desempenho');
  lerTabela_('Desempenho').forEach(function (l) {
    if (msDeDataHora_(l.registrado_em) < desde) return;
    let itens = [];
    try { itens = JSON.parse(l.itens_json || '[]'); } catch (e) { return; }
    pacotes++;
    itens.forEach(function (x) {
      const k = String(l.pagina) + '|' + x.f;
      const g = grupos[k] = grupos[k] || { pagina: String(l.pagina), f: x.f, tempos: [], erros: 0, filas: 0, motivos: {} };
      g.tempos.push(Number(x.ms) || 0);
      if (!x.ok) { g.erros++; const m = x.e || '(sem motivo registrado)'; g.motivos[m] = (g.motivos[m] || 0) + 1; }
      if (x.t) g.filas++;
    });
  });
  const pct = function (lista, p) { return lista.length ? lista[Math.min(lista.length - 1, Math.floor(p * (lista.length - 1) + 0.5))] : null; };
  const linhas = Object.keys(grupos).map(function (k) {
    const g = grupos[k];
    const t = g.tempos.sort(function (a, b) { return a - b; });
    const motivos = Object.keys(g.motivos).sort(function (a, b) { return g.motivos[b] - g.motivos[a]; }).slice(0, 3)
      .map(function (m) { return g.motivos[m] + '× ' + m; });
    return { pagina: g.pagina, f: g.f, n: t.length, mediana: pct(t, 0.5), p90: pct(t, 0.9), max: t[t.length - 1], erros: g.erros, filas: g.filas, motivos: motivos };
  }).sort(function (a, b) { return a.pagina.localeCompare(b.pagina) || b.p90 - a.p90; });
  return { ligada: medicaoLigada_(), dias: dias, pacotes: pacotes, linhas: linhas };
}

function profLigarMedicao(ligar) {
  exigirProfessor_();
  PropertiesService.getScriptProperties().setProperty('MEDIR_DESEMPENHO', ligar ? 'SIM' : 'NAO');
  return profDesempenho(1);
}

function profApagarDesempenho() {
  exigirProfessor_();
  const aba = garantirAba_('Desempenho');
  const n = aba.getLastRow() - 1;
  // A planilha não deixa excluir todas as linhas abaixo do cabeçalho congelado: limpa a 1ª e exclui as demais.
  if (n > 0) aba.getRange(2, 1, n, CABECALHOS.Desempenho.length).clearContent();
  if (n > 1) aba.deleteRows(3, n - 1);
  return profDesempenho(1);
}
