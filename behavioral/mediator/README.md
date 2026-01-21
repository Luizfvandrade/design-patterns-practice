# Mediator – Comunicação Centralizada

## Visão Geral
Este módulo demonstra o **Mediator Pattern**
para reduzir o acoplamento entre componentes.

## Contexto de Negócio
Em sistemas complexos, múltiplos componentes
precisam se comunicar entre si.

## Problema
Comunicação direta gera:
- Forte dependência
- Código difícil de manter
- Efeito cascata de mudanças

## Solução Proposta
Centralizar a comunicação em um **mediador**
controlando as interações.

## Exemplos
- Chat interno
- Orquestração de eventos
- Comunicação entre módulos

## Requisitos Técnicos
- Componentes não se comunicam diretamente
- Mediador concentra a lógica de interação
- Comunicação desacoplada

## Estratégia de Testes
- Testes do mediador
- Testes de interação indireta

## Por Onde Começar
Start by identifying which components need to collaborate and which events they need to react to. From there, define an abstraction for the mediator that can receive notifications and decide how to propagate them, without embedding any domain-specific details in the participants.

Model participants so they depend only on the mediator interface to publish and receive information, avoiding any direct knowledge of each other. Then, design tests that describe how messages should flow through the mediator so that you can evolve the interaction rules while keeping components loosely coupled.