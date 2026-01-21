/**
 * Contrato base de serviço que pode ser acessado diretamente ou via proxy.
 */
export interface RemoteService {
  call(request: unknown): Promise<unknown>;
}

/**
 * Contrato de proxy que envolve um serviço remoto para prover
 * responsabilidades transversais como autorização, cache ou logging.
 */
export interface RemoteServiceProxy extends RemoteService {
  readonly target: RemoteService;
}

