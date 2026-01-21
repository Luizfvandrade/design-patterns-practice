# Prototype – Clonagem de Templates

## Visão Geral
Este módulo demonstra o **Prototype Pattern**
para criação eficiente de objetos a partir de modelos existentes.

## Contexto de Negócio
Um sistema precisa criar múltiplas variações de templates
(baseados em configurações comuns).

## Problema
Criar objetos complexos do zero resulta em:
- Repetição de lógica
- Alto custo de inicialização
- Código redundante

## Solução Proposta
Utilizar **Prototype** para clonar objetos base
e customizá-los conforme necessário.

## Requisitos Técnicos
- Clonagem profunda quando necessário
- Independência entre instâncias
- Sem dependência de construtores complexos

## Estratégia de Testes
- Testes garantindo independência dos clones
- Validação de estado após customização

## Por Onde Começar
Start by clarifying which parts of your objects are expensive or repetitive to build and should therefore be captured in a reusable template. Define a simple prototype contract that exposes a cloning operation, making no assumptions about how the copy is implemented.

Use tests to describe scenarios where clones are customized independently from their source, verifying that changes to one instance do not leak into others. This will naturally lead you to a design where object creation is driven by prototypes rather than complex constructors.