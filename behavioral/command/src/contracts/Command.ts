/**
 * Representa os dados mínimos necessários para executar um comando.
 * A forma deste contexto pode ser refinada para o domínio específico.
 */
export interface CommandContext {
  readonly payload: unknown;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Contrato de comando que encapsula uma ação que pode ser executada
 * e opcionalmente desfeita.
 */
export interface Command {
  execute(context: CommandContext): Promise<void>;
  undo?(context: CommandContext): Promise<void>;
}

/**
 * Abstração para um componente responsável por rastrear
 * comandos executados (por exemplo, para histórico, undo/redo).
 */
export interface CommandHistory {
  add(command: Command): void;
  getAll(): readonly Command[];
}

