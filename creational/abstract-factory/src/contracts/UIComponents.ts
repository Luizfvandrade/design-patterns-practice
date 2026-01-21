/**
 * Contratos comuns de componentes de UI produzidos por uma determinada família de tema.
 * Temas concretos fornecerão detalhes visuais respeitando estas interfaces.
 */
export interface Button {
  render(): string;
}

export interface Input {
  render(): string;
}

export interface Modal {
  render(): string;
}

/**
 * Contrato de abstract factory responsável por criar uma família consistente
 * de componentes de UI para um tema específico.
 */
export interface UIThemeFactory {
  createButton(): Button;
  createInput(): Input;
  createModal(): Modal;
}

