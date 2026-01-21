/**
 * Contrato que representa o contexto no qual o comportamento
 * dependente de estado será executado.
 */
export interface StateContextData {
  readonly payload: unknown;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Contrato para todos os objetos de estado que encapsulam comportamento
 * associado a uma fase específica do ciclo de vida.
 */
export interface State {
  handle(context: StateContextData): Promise<void>;
}

/**
 * Abstração para um contexto que delega o comportamento
 * ao seu estado atual.
 */
export interface StatefulContext {
  getCurrentState(): State;
  setState(next: State): void;
  handle(context: StateContextData): Promise<void>;
}

