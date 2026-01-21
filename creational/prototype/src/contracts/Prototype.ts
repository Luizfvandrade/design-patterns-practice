/**
 * Contrato genérico de protótipo que suporta clonagem.
 */
export interface Prototype<T> {
  clone(): T;
}

/**
 * Representa dados de configuração ou template que podem ser
 * usados como base para criar instâncias customizadas.
 */
export interface TemplateConfig {
  readonly name: string;
  readonly data: Record<string, unknown>;
}

