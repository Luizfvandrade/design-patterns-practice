# Decorator – Enriquecimento de Funcionalidades

## Visão Geral
Este módulo aplica o **Decorator Pattern**
para adicionar comportamentos dinamicamente a um objeto.

## Contexto de Negócio
Um sistema de logging precisa oferecer funcionalidades opcionais
como criptografia, compressão e persistência.

## Problema
Herança ou flags de configuração levam a:
- Explosão de subclasses
- Código rígido
- Baixa flexibilidade de composição

## Solução Proposta
Utilizar **Decorator** para compor funcionalidades
de forma dinâmica e transparente.

## Funcionalidades Disponíveis
- Log em arquivo
- Log em banco de dados
- Criptografia
- Compressão

## Requisitos Técnicos
- Decoração dinâmica em runtime
- Interface comum entre componentes e decorators
- Preservação do comportamento original

## Estratégia de Testes
- Testes unitários para cada decorator
- Testes de composição de múltiplos decorators

## Por Onde Começar
Begin by modeling a simple logger interface that captures what all logging strategies must provide. Treat this as the core component contract that both concrete loggers and decorators will implement.

Then, introduce a base decorator that forwards calls to an inner logger, creating a common place to attach cross-cutting behavior without changing the core. In tests, describe how multiple decorators can be composed around a single logger and how the original behavior must remain observable through the same interface.