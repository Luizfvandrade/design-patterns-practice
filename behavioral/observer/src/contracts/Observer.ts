/**
 * Representa o payload de um evento de domínio ao qual observers podem reagir.
 */
export interface DomainEvent {
  readonly type: string;
  readonly payload: unknown;
}

/**
 * Contrato para componentes interessados em ser notificados
 * sobre mudanças em um sujeito observável.
 */
export interface Observer {
  update(event: DomainEvent): Promise<void>;
}

/**
 * Contrato para um sujeito observável que gerencia observers
 * e propaga eventos para eles.
 */
export interface ObservableSubject {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(event: DomainEvent): Promise<void>;
}

