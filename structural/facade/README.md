# Facade – Orquestração de Pedido

## Visão Geral
Este módulo demonstra o uso do **Facade Pattern**
para simplificar o acesso a subsistemas complexos.

## Contexto de Negócio
Um sistema de e-commerce possui múltiplos serviços internos
responsáveis por estoque, pagamento, envio e faturamento.

## Problema
O cliente precisa conhecer e coordenar vários serviços,
tornando o código:
- Verboso
- Difícil de manter
- Altamente acoplado

## Solução Proposta
Criar uma **Facade** que encapsule a orquestração dos subsistemas,
fornecendo uma interface simples para o cliente.

## Subsistemas Envolvidos
- Serviço de Estoque
- Serviço de Pagamento
- Serviço de Envio
- Serviço de Nota Fiscal

## Requisitos Técnicos
- Cliente interage apenas com a facade
- Facade não deve conter regras de negócio
- Responsabilidade limitada à orquestração

## Estratégia de Testes
- Testes da facade simulando os subsistemas
- Validação da ordem correta de execução

## Por Onde Começar
Start by identifying the individual responsibilities of each subsystem involved in processing an order, such as inventory, payment, shipping and invoicing. Define small, focused interfaces for each of these services so that the facade can depend on them without knowing any concrete implementations.

Then, design a facade contract that exposes a minimal API for clients, delegating all coordination to internal collaborators. In your tests, describe the expected sequence of interactions between the facade and its dependencies so you can verify orchestration behavior while keeping business rules outside of the facade itself.