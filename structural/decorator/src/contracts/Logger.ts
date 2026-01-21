/**
 * Contrato base de logging que tanto componentes concretos quanto
 * decorators devem implementar.
 */
export interface Logger {
  log(message: string, context?: Record<string, unknown>): Promise<void>;
}

/**
 * Decorator base que encaminha chamadas para um logger interno
 * permitindo adicionar comportamentos em camadas.
 */
export abstract class LoggerDecorator implements Logger {
  constructor(protected readonly inner: Logger) {}

  async log(message: string, context?: Record<string, unknown>): Promise<void> {
    await this.inner.log(message, context);
  }
}

