/**
 * Representa valores de configuração que devem ser compartilhados
 * ao longo do ciclo de vida da aplicação.
 */
export interface Configuration {
  readonly [key: string]: unknown;
}

/**
 * Contrato para um provedor de configurações. A implementação concreta
 * pode optar por impor um ciclo de vida de singleton.
 */
export interface ConfigurationProvider {
  get<T = unknown>(key: string): T | undefined;
}

