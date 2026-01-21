# Strategy – Seleção de Algoritmos em Runtime

## Visão Geral
Este módulo demonstra a aplicação do **Strategy Pattern**
para encapsular algoritmos intercambiáveis e selecionáveis em runtime.

## Contexto de Negócio
Um sistema backend precisa aplicar diferentes regras de negócio
dependendo do contexto da requisição.

## Problema
A lógica de decisão baseada em condicionais gera:
- Código rígido
- Alto acoplamento
- Baixa testabilidade
- Dificuldade de evolução

## Solução Proposta
Utilizar **Strategy** para desacoplar o algoritmo do contexto
e permitir sua troca dinâmica.

## Exemplos de Estratégia
- Cálculo de frete
- Regras de desconto
- Processamento de pagamento

## Requisitos Técnicos
- O contexto não conhece implementações concretas
- Estratégias intercambiáveis em runtime
- Código orientado a interfaces

## Estratégia de Testes
- Testes unitários para cada estratégia
- Testes do contexto sem dependência de implementação

## Por Onde Começar
Start by identifying the different variations of behavior your system needs to support, such as alternative pricing, shipping or payment rules. Capture the common input and output shape for these rules in a single strategy contract so that the context can interact with all of them uniformly.

Design the context as a thin orchestrator that only holds a reference to the current strategy and forwards execution requests, without embedding any decision logic itself. Write tests that describe how the context should behave when switching between strategies so that you can add new algorithms later without changing existing client code.