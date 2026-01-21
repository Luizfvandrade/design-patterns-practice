/**
 * Contrato para um nó de permissão na hierarquia.
 * Tanto usuários individuais quanto grupos implementarão esta interface.
 */
export interface PermissionNode {
  getName(): string;
  hasAccess(resource: string): boolean;
}

/**
 * Classe base opcional para nós compostos que gerenciam filhos.
 * Ela não define regras de acesso concretas.
 */
export abstract class CompositePermissionNode implements PermissionNode {
  protected readonly children: PermissionNode[] = [];

  constructor(private readonly name: string) {}

  getName(): string {
    return this.name;
  }

  add(node: PermissionNode): void {
    this.children.push(node);
  }

  remove(node: PermissionNode): void {
    const index = this.children.indexOf(node);
    if (index >= 0) {
      this.children.splice(index, 1);
    }
  }

  abstract hasAccess(resource: string): boolean;
}

