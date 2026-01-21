/**
 * Contrato para uma notificação que pode ser enviada por
 * um determinado canal de comunicação.
 */
export interface Notification {
  send(recipient: string, message: string): Promise<void>;
}

/**
 * Abstração de Factory Method para criar notificações
 * sem expor tipos concretos de canal ao cliente.
 */
export interface NotificationFactory {
  createNotification(): Notification;
}

