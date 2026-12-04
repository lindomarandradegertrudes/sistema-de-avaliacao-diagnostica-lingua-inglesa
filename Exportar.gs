// ============================================================
// Exportar para o app novo (Vercel + Firebase)
// Baixa no computador um .json com todas as abas da planilha (menos Desempenho), por partes.
// Só lê: nada muda no app. As propriedades do script (ex.: a chave da API) NÃO vão no arquivo.
// ============================================================

const EXPORTAR_POR_PARTE_ = 2000000; // ~2 MB de texto por chamada
const EXPORTAR_BLOCO_ = 500;          // linhas lidas da planilha por vez
const ABAS_NAO_EXPORTAR_ = { Desempenho: true };

/** Lista das abas (com quantas linhas cada uma tem) e o ano letivo. */
function profExportarInfo() {
  exigirProfessor_();
  const abas = planilha_().getSheets()
    .map(function (a) { return { nome: a.getName(), linhas: Math.max(0, a.getLastRow() - 1) }; })
    .filter(function (a) { return !ABAS_NAO_EXPORTAR_[a.nome]; });
  return {
    ano: anoLetivoAtual_(),
    virada: viradaFeita_(),
    abas: abas,
    geradoEm: Utilities.formatDate(new Date(), FUSO, "yyyy-MM-dd'T'HH:mm:ssXXX"),
    quando: Utilities.formatDate(new Date(), FUSO, 'dd-MM-yyyy HH\'h\'mm'),
  };
}

/**
 * Uma parte de uma aba, a partir da linha "inicio" (2 = 1ª linha de dados).
 * Devolve texto JSON { cabecalho, linhas, proximo } (texto porque google.script.run perde os null).
 * Datas viram { _data: 'ISO' }; linhas totalmente vazias ficam de fora.
 */
function profExportarParte(nome, inicio) {
  exigirProfessor_();
  const aba = planilha_().getSheetByName(String(nome));
  if (!aba || ABAS_NAO_EXPORTAR_[nome]) throw new Error('Aba inválida: ' + nome);
  const ultima = aba.getLastRow();
  const largura = aba.getLastColumn();
  if (ultima < 1 || largura < 1) return JSON.stringify({ cabecalho: [], linhas: [], proximo: null });
  const cabecalho = aba.getRange(1, 1, 1, largura).getValues()[0].map(String);
  const linhas = [];
  let tamanho = 0;
  let i = Math.max(2, Number(inicio) || 2);
  while (i <= ultima && tamanho < EXPORTAR_POR_PARTE_) {
    const n = Math.min(EXPORTAR_BLOCO_, ultima - i + 1);
    const valores = aba.getRange(i, 1, n, largura).getValues();
    for (let k = 0; k < valores.length; k++) {
      i++;
      const l = valores[k].map(function (v) { return v instanceof Date ? { _data: v.toISOString() } : v; });
      if (l.every(function (v) { return v === ''; })) continue;
      linhas.push(l);
      tamanho += JSON.stringify(l).length;
      if (tamanho >= EXPORTAR_POR_PARTE_) break;
    }
  }
  return JSON.stringify({ cabecalho: cabecalho, linhas: linhas, proximo: i <= ultima ? i : null });
}
