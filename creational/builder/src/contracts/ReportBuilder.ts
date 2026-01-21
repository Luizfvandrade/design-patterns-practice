/**
 * Contrato que descreve os passos necessários para construir um relatório.
 * Cada builder pode gerar um formato de saída diferente
 * seguindo o mesmo processo de construção.
 */
export interface ReportBuilder {
  reset(): void;
  buildHeader(): void;
  buildCharts(): void;
  buildTables(): void;
  buildFooter(): void;
  getResult(): unknown;
}

/**
 * Abstração de diretor que orquestra a construção do relatório
 * usando um builder, sem conhecer a representação final.
 */
export interface ReportDirector {
  constructFullReport(builder: ReportBuilder): void;
}

