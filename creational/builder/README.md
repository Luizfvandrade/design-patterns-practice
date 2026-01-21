# Builder – Geração de Relatórios

## Visão Geral
Este módulo aplica o **Builder Pattern** para construir objetos complexos
de maneira controlada e legível.

## Contexto de Negócio
Um sistema backend precisa gerar relatórios complexos
em diferentes formatos (HTML e PDF).

## Problema
Construtores extensos geram:
- Código ilegível
- Dependência da ordem dos parâmetros
- Baixa manutenibilidade

## Solução Proposta
Separar o processo de construção da representação final
utilizando o **Builder Pattern**.

## Estrutura do Relatório
- Cabeçalho
- Gráficos
- Tabelas
- Rodapé

## Requisitos Técnicos
- Ordem de construção flexível
- Mesmo processo deve gerar formatos diferentes
- Código cliente não deve conhecer detalhes da construção

## Estratégia de Testes
- Testes unitários para os builders
- Validação da saída final

## Por Onde Começar
Start by listing the logical parts of a report that are always present, regardless of the final format, such as header, charts, tables and footer. Express these steps in a builder contract that focuses on construction actions rather than on how the result is rendered.

Introduce a small director abstraction responsible for orchestrating the building sequence while depending only on the builder interface. Describe in tests how the same construction process should produce different representations so you can add new formats later without changing report generation code.