# Iterator – Navegação Controlada

## Visão Geral
Este módulo demonstra o uso do **Iterator Pattern**
para percorrer coleções sem expor sua estrutura interna.

## Contexto de Negócio
Coleções complexas precisam ser percorridas
de maneiras diferentes.

## Problema
Exposição direta da estrutura interna causa:
- Acoplamento
- Dependência da implementação
- Código frágil

## Solução Proposta
Aplicar **Iterator** para encapsular
a lógica de navegação.

## Requisitos Técnicos
- Interface uniforme de iteração
- Independência da estrutura interna
- Suporte a diferentes formas de percurso

## Estratégia de Testes
- Testes para diferentes estratégias de iteração

## Por Onde Começar
Begin by modeling a simple iterator interface that exposes the minimal operations needed to traverse a collection. Then, define an abstraction for the collection itself that can create different iterator implementations without exposing internal details.

List the traversal strategies you want to support and describe them first in tests so you can validate behavior without depending on a specific internal structure. This approach will naturally drive you toward a design where adding a new way of navigating the same data does not require changing existing client code.