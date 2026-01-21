# Command – Encapsulamento de Ações

## Visão Geral
Este módulo demonstra a aplicação do **Command Pattern**
para encapsular requisições como objetos.

## Contexto de Negócio
Um sistema precisa executar ações que podem ser desfeitas,
reexecutadas ou enfileiradas.

## Problema
A execução direta de ações causa:
- Forte acoplamento
- Dificuldade de controle
- Impossibilidade de histórico

## Solução Proposta
Utilizar **Command** para encapsular cada ação
e permitir controle completo da execução.

## Exemplos
- Editor de texto (undo/redo)
- Execução de jobs
- Ações assíncronas

## Requisitos Técnicos
- Cada ação é representada por um objeto
- Histórico de comandos
- Separação entre invocador e executor

## Estratégia de Testes
- Testes unitários por comando
- Testes do invocador

## Por Onde Começar
Start by defining a small, focused interface that represents a generic command and the minimal context required to execute it. Make sure this contract is independent of any concrete action so that multiple commands can share the same shape.

Next, separate the responsibility of triggering commands from the logic that each command performs by modeling an invoker that depends only on abstractions. This will allow you to introduce concerns like history, undo and queuing without coupling them to the concrete actions.

Before implementing real commands, describe in tests how the invoker should interact with a history component and how different commands are expected to be executed. This encourages you to keep the design open for extension while still being easy to reason about and test.