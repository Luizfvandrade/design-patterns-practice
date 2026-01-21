/**
 * Contrato interno voltado ao domínio do qual o restante do sistema
 * deve depender ao interagir com provedores externos.
 */
export interface DomainPort<Request, Response> {
  execute(request: Request): Promise<Response>;
}

/**
 * Contrato que representa um cliente de serviço externo
 * com sua própria API nativa.
 */
export interface ExternalClient {
  // Intentionally left generic; concrete clients will define their own methods.
}

/**
 * Interface de marcação para adapters que traduzem entre o contrato
 * de um cliente externo e a porta interna de domínio.
 */
export interface Adapter<Request, Response> extends DomainPort<Request, Response> {
  readonly client: ExternalClient;
}

