/**
 * Representa os dados mínimos que um handler na cadeia precisa para processar.
 * A forma concreta pode ser especializada conforme o domínio de negócio.
 */
export interface HandlerRequest {
  readonly payload: unknown;
  readonly metadata?: Record<string, unknown>;
}

/**
 * Representa um resultado genérico retornado por um handler na cadeia.
 */
export interface HandlerResult {
  readonly data: unknown;
  readonly handled: boolean;
}

/**
 * Contrato para uma etapa única no pipeline de processamento.
 * Cada handler decide se vai processar a requisição
 * ou delegar para o próximo na cadeia.
 */
export interface RequestHandler {
  /**
   * Define o próximo handler na cadeia.
   */
  setNext(next: RequestHandler): void;

  /**
   * Processa a requisição recebida.
   * As implementações podem decidir parar ou continuar a cadeia.
   */
  handle(request: HandlerRequest): Promise<HandlerResult>;
}

