/**
 * Contrato genérico de iterador que permite aos consumidores percorrer
 * uma coleção sem conhecer sua representação interna.
 */
export interface Iterator<T> {
  hasNext(): boolean;
  next(): T;
}

/**
 * Abstração para coleções que podem expor iteradores.
 */
export interface IterableCollection<T> {
  createIterator(): Iterator<T>;
}

