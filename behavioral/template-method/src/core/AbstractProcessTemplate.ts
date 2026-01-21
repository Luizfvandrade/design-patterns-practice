/**
 * Classe base abstrata que define o esqueleto de um processo,
 * deixando passos específicos para serem implementados por subclasses.
 */
export abstract class AbstractProcessTemplate {
  /**
   * Ponto de entrada que executa o algoritmo completo em uma ordem fixa.
   */
  async run(): Promise<void> {
    await this.readData();
    await this.validate();
    await this.process();
    await this.persist();
  }

  /**
   * Lê ou prepara os dados iniciais necessários para o processo.
   */
  protected abstract readData(): Promise<void>;

  /**
   * Valida os dados carregados previamente.
   */
  protected abstract validate(): Promise<void>;

  /**
   * Executa a lógica principal de processamento de negócio.
   */
  protected abstract process(): Promise<void>;

  /**
   * Persiste ou finaliza o resultado do processo.
   */
  protected abstract persist(): Promise<void>;
}

