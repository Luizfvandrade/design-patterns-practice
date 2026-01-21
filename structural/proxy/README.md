# Proxy – Controle de Acesso e Cache

## Visão Geral
Este módulo demonstra o **Proxy Pattern**
para controle de acesso e otimização de chamadas.

## Contexto de Negócio
Um sistema acessa serviços externos
que possuem custo elevado ou restrições de acesso.

## Problema
Chamadas diretas causam:
- Baixo controle
- Problemas de performance
- Falta de observabilidade

## Solução Proposta
Criar um **Proxy** que intercepte chamadas
antes de delegar ao serviço real.

## Responsabilidades do Proxy
- Autorização
- Cache
- Logging

## Requisitos Técnicos
- Interface comum entre proxy e serviço real
- Transparência para o cliente
- Controle centralizado

## Estratégia de Testes
- Testes para cenários autorizados e não autorizados
- Testes de cache e delegação

## Por Onde Começar
Begin by modeling a simple remote service interface that represents the core operation clients need to invoke. Then define a proxy contract that implements the same interface while holding a reference to the real service.

In your tests, describe how the proxy should behave when forwarding calls and when applying additional concerns such as access checks or caching. This will help you keep client code ignorant of whether it is talking to a proxy or a real service while centralizing control logic in a single place.