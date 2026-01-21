/**
 * Contratos para os subsistemas internos envolvidos no processamento de pedidos.
 * Estas interfaces representam as capacidades usadas pela facade.
 */
export interface InventoryService {
  reserveItems(orderId: string): Promise<void>;
}

export interface PaymentService {
  charge(orderId: string): Promise<void>;
}

export interface ShippingService {
  arrangeShipment(orderId: string): Promise<void>;
}

export interface InvoiceService {
  generateInvoice(orderId: string): Promise<void>;
}

/**
 * Contrato de Facade que orquestra a interação entre
 * múltiplos subsistemas para o processamento de pedidos.
 */
export interface OrderFacade {
  placeOrder(orderId: string): Promise<void>;
}

