# Factory Method – Serviço de Notificações

## Visão Geral
Este módulo demonstra a aplicação do **Factory Method Pattern** para desacoplar
a criação de serviços de notificação do código cliente.

A implementação simula um cenário comum em backends modernos,
onde múltiplos canais de comunicação são utilizados.

## Contexto de Negócio
Um sistema backend precisa enviar notificações transacionais por diferentes canais,
como email, SMS e push notification.

## Problema
O código atual decide qual tipo de notificação criar através de condicionais,
resultando em:
- Alto acoplamento
- Violação do Open/Closed Principle
- Dificuldade para adicionar novos canais
- Código pouco testável

## Solução Proposta
Aplicar o **Factory Method Pattern**, delegando a criação das notificações
para fábricas especializadas.

O código cliente depende apenas de abstrações.

## Tipos de Notificação
- Email
- SMS
- Push Notification

## Requisitos Técnicos
- O cliente não deve instanciar classes concretas
- A lógica de criação deve ser isolada em fábricas
- Novos canais devem ser adicionados sem modificar código existente
- Código orientado a interfaces

## Estratégia de Testes
- Testes unitários para cada fábrica concreta
- Validação do desacoplamento do cliente
- Uso de Jest

## Por Onde Começar
Begin by defining a minimal notification contract that represents what the client needs from any channel, such as the ability to send a message to a recipient. Then, introduce a factory interface responsible for creating notifications, ensuring the client only depends on these abstractions.

Map out the different channels you need and express them as separate factory variants in your tests, focusing on how the client interacts with the factories rather than how messages are delivered. This will guide you toward a design where adding a new channel means providing a new factory implementation instead of modifying existing client logic.