# Bridge – Separação de Abstração e Implementação

## Visão Geral
Este módulo aplica o **Bridge Pattern**
para separar abstração de implementação.

## Contexto de Negócio
Um sistema envia notificações por diferentes canais
utilizando provedores distintos.

## Problema
O acoplamento direto entre tipo de notificação e provedor resulta em:
- Explosão de combinações
- Código rígido
- Baixa extensibilidade

## Solução Proposta
Utilizar **Bridge** para permitir evolução independente
das abstrações e implementações.

## Exemplos
- Notificação (Email, SMS)
- Provedores (AWS, Twilio)

## Requisitos Técnicos
- Abstração não deve conhecer implementações concretas
- Possibilidade de troca de implementação em runtime
- Separação clara de responsabilidades

## Estratégia de Testes
- Testes unitários isolando abstrações e implementações

## Por Onde Começar
Begin by separating what a notification conceptually represents from how it is actually delivered. Define an abstraction interface that models notification behavior and a separate sender interface that encapsulates provider-specific details.

Use tests to describe how different notification types should interact with senders, and how swapping senders affects behavior without changing the abstraction. This will help you evolve new notification variants and providers independently while keeping the coupling between them minimal.