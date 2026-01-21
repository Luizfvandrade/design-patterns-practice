/**
 * Representa os dados de entrada necessários para executar uma regra de negócio
 * no contexto de estratégia.
 */
export interface StrategyInput {
  readonly payload: unknown;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Representa o resultado genérico produzido por uma estratégia.
 */
export interface StrategyResult {
  readonly data: unknown;
}

/**
 * Contrato para algoritmos intercambiáveis que podem ser selecionados
 * em tempo de execução pelo contexto.
 */
export interface Strategy {
  execute(input: StrategyInput): Promise<StrategyResult>;
}

/**
 * Abstração para o contexto que delega para uma estratégia
 * sem depender de implementações concretas.
 */
export interface StrategyContext {
  setStrategy(strategy: Strategy): void;
  execute(input: StrategyInput): Promise<StrategyResult>;
}

