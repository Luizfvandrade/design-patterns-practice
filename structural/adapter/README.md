# Adapter – Integração de Serviços Externos

## Visão Geral
Este módulo demonstra a aplicação do **Adapter Pattern** para integrar
serviços externos com interfaces incompatíveis ao domínio da aplicação.

## Contexto de Negócio
Um sistema backend precisa integrar múltiplos provedores externos,
cada um com contratos distintos.

## Problema
A integração direta com serviços externos causa:
- Acoplamento ao fornecedor
- Propagação de mudanças externas
- Dificuldade de testes
- Violação do princípio de inversão de dependência

## Solução Proposta
Aplicar **Adapter** para traduzir a interface externa
para um contrato interno consistente.

## Requisitos Técnicos
- O domínio deve depender apenas de interfaces internas
- Serviços externos não devem ser referenciados diretamente
- Mudanças no fornecedor não devem impactar o domínio
- Adapters devem ser facilmente substituíveis

## Estratégia de Testes
- Testes unitários isolados para cada adapter
- Uso de mocks apenas para dependências externas

## Por Onde Começar
Start by defining a small, technology-agnostic interface that represents what the domain needs from an external provider. Treat this as the primary contract that the rest of the application depends on, without referencing any third-party SDKs or concrete clients.

Next, model a separate abstraction for external clients to reflect their native APIs, and plan adapters that implement the domain port while internally delegating to these clients. In your tests, focus on verifying that the domain interacts only with the port and that swapping adapters does not require changing domain code.