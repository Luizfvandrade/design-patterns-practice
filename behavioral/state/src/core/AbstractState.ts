import { State, StateContextData } from "../contracts/State";

/**
 * Classe base opcional para implementações concretas de estado.
 *
 * Comportamentos compartilhados entre estados podem ser colocados aqui,
 * enquanto a lógica específica de cada estado fica nas subclasses.
 */
export abstract class AbstractState implements State {
  async handle(context: StateContextData): Promise<void> {
    await this.performHandle(context);
  }

  /**
   * Ponto de extensão do template method para estados concretos.
   */
  protected abstract performHandle(context: StateContextData): Promise<void>;
}

