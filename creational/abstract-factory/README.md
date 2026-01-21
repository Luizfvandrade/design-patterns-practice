# Abstract Factory – Temas de Interface

## Visão Geral
Este módulo demonstra o uso do **Abstract Factory Pattern**
para criar famílias de objetos relacionados sem acoplamento às implementações concretas.

## Contexto de Negócio
Um sistema precisa oferecer múltiplos temas de interface
(dark, light, high contrast) garantindo consistência visual.

## Problema
A criação direta de componentes causa:
- Mistura indevida de temas
- Código cliente acoplado
- Dificuldade de manutenção e evolução

## Solução Proposta
Utilizar **Abstract Factory** para garantir que componentes
de um mesmo tema sejam criados de forma consistente.

## Componentes
Cada tema deve fornecer:
- Botão
- Input
- Modal

## Requisitos Técnicos
- O cliente não conhece classes concretas
- Componentes do mesmo tema não podem ser misturados
- Fácil adição de novos temas
- Uso de interfaces TypeScript

## Estratégia de Testes
- Testes unitários para cada fábrica concreta
- Garantia de consistência entre componentes

## Por Onde Começar
Begin by identifying the smallest set of UI elements that must always be created together for a theme to feel consistent. Capture these elements in interfaces that represent what the client needs from a button, input and modal, without worrying about visual details yet.

Then, define a factory contract that can produce a full family of components for a given theme, ensuring that clients depend only on these abstractions. Write tests that describe how a client obtains components exclusively through the factory and uses them via their shared interfaces, so new themes can be introduced without changing existing client code.