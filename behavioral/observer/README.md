# Observer – Comunicação Orientada a Eventos

## Visão Geral
Este módulo demonstra o uso do **Observer Pattern**
para implementar comunicação reativa entre componentes.

## Contexto de Negócio
Em sistemas distribuídos, mudanças de estado precisam
ser propagadas para múltiplos serviços.

## Problema
Notificações síncronas e acopladas causam:
- Dependência direta entre serviços
- Baixa escalabilidade
- Dificuldade de manutenção

## Solução Proposta
Aplicar **Observer** para desacoplar o emissor
dos interessados nas mudanças de estado.

## Exemplos de Observers
- Serviço de Email
- Serviço de SMS
- Serviço de Analytics

## Requisitos Técnicos
- Registro dinâmico de observers
- Emissor não conhece os observers
- Notificação desacoplada

## Estratégia de Testes
- Testes unitários para observers
- Simulação de múltiplos inscritos

## Por Onde Começar
Start by clarifying what kinds of events exist in your domain and which data needs to travel with each notification. Capture this in a small event contract that observers can rely on without depending on a specific publisher implementation.

Then, define separate interfaces for the subject and the observers so that the publisher only manages subscriptions and notifications, while observers focus on reacting to events. Describe in tests how multiple observers should be registered, notified and removed so you can evolve the notification mechanism without changing client code.