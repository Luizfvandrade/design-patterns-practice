import { Command, CommandContext, CommandHistory } from "../contracts/Command";

/**
 * Componente de alto nível responsável por disparar a execução de comandos.
 *
 * Ele coordena quando os comandos são executados e como são rastreados,
 * sem conhecer detalhes específicos de negócio de cada comando.
 */
export class CommandInvoker {
  constructor(private readonly history: CommandHistory) {}

  /**
   * Executa o comando fornecido dentro do contexto informado
   * e o registra no histórico quando apropriado.
   *
   * O comportamento concreto de undo/redo e agendamento deve ser
   * expresso via testes e implementado posteriormente.
   */
  async execute(command: Command, context: CommandContext): Promise<void> {
    // Implementation to be provided by the candidate
    throw new Error("Method not implemented.");
  }
}

