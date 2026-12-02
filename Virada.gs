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
