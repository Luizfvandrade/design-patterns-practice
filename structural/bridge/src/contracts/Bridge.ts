/**
 * Lado implementador da Bridge: responsável por realmente enviar
 * notificações por meio de um provedor específico.
 */
export interface NotificationSender {
  send(channel: string, recipient: string, message: string): Promise<void>;
}

/**
 * Lado de abstração da Bridge: representa um conceito de notificação
 * de alto nível (por exemplo, transacional, marketing) que delega
 * o envio para um componente de envio.
 */
export interface NotificationAbstraction {
  setSender(sender: NotificationSender): void;
  notify(recipient: string, message: string): Promise<void>;
}

