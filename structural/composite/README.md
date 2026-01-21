# Composite – Estrutura Hierárquica de Permissões

## Visão Geral
Este módulo demonstra o uso do **Composite Pattern**
para tratar objetos individuais e composições de forma uniforme.

## Contexto de Negócio
Um sistema de controle de acesso possui usuários,
grupos e subgrupos de permissões.

## Problema
Tratar usuários e grupos separadamente resulta em:
- Código duplicado
- Lógica condicional complexa
- Baixa escalabilidade estrutural

## Solução Proposta
Aplicar **Composite** para modelar uma estrutura hierárquica
com uma interface comum.

## Estrutura
- Usuário (Leaf)
- Grupo (Composite)
- Subgrupo

## Requisitos Técnicos
- Interface única para usuários e grupos
- Suporte a estruturas recursivas
- Operações devem ser transparentes ao cliente

## Estratégia de Testes
- Testes para elementos individuais
- Testes para estruturas compostas

## Por Onde Começar
Start by defining a single permission node interface that can represent both individual users and groups. Focus on the operations that clients need, such as querying a name or checking access, without encoding concrete permission rules yet.

Introduce an optional composite base that only manages child nodes, leaving the actual access evaluation to subclasses. Use tests to describe how nested structures should behave when permissions are queried so that you can evolve the hierarchy without changing client code.