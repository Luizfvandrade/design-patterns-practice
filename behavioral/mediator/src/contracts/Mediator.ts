/**
 * Contrato base para um mediador que coordena a comunicação
 * entre componentes colaboradores.
 */
export interface Mediator {
  notify(sender: MediatedComponent, event: string, payload?: unknown): void;
}

/**
 * Contrato para componentes que participam da mediação.
 * Eles delegam a comunicação entre componentes ao mediador.
 */
export interface MediatedComponent {
  setMediator(mediator: Mediator): void;
}

