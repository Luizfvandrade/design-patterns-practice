# State – Comportamento Baseado em Estado

## Visão Geral
Este módulo demonstra o uso do **State Pattern**
para alterar comportamento com base no estado interno.

## Contexto de Negócio
Entidades de domínio possuem comportamentos
que dependem de seu ciclo de vida.

## Problema
Lógica baseada em condicionais gera:
- Código confuso
- Alto acoplamento
- Baixa clareza

## Solução Proposta
Utilizar **State** para encapsular comportamentos
em classes representativas de estado.

## Exemplos de Estados
- Criado
- Pago
- Cancelado
- Enviado

## Requisitos Técnicos
- Transições explícitas
- Comportamento encapsulado
- Entidade delega ao estado atual

## Estratégia de Testes
- Testes unitários por estado
- Testes de transição

## Por Onde Começar
Begin by listing the distinct lifecycle phases relevant to your domain and the behaviors that change between them. From this, define a common state interface and a simple context abstraction that can hold a reference to the current state and delegate work to it.

Make transitions explicit in the context contract rather than hiding them in conditionals, so that swapping states becomes a matter of collaboration between objects. Write tests that describe how the context should behave when the active state changes, which will guide you toward small, cohesive state objects and clear transitions.