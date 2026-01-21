# Template Method – Fluxo Padronizado

## Visão Geral
Este módulo aplica o **Template Method Pattern**
para definir a estrutura de um algoritmo,
delegando passos específicos para subclasses.

## Contexto de Negócio
Processos backend seguem fluxos bem definidos
com variações pontuais.

## Problema
Duplicação de lógica causa:
- Código redundante
- Alto risco de erro
- Baixa consistência

## Solução Proposta
Definir um fluxo base fixo
permitindo especializações controladas.

## Exemplo de Fluxo
1. Leitura de dados  
2. Validação  
3. Processamento  
4. Persistência  

## Requisitos Técnicos
- Estrutura do algoritmo não pode ser alterada
- Subclasses implementam apenas variações
- Controle centralizado do fluxo

## Estratégia de Testes
- Testes do fluxo base
- Testes de especializações

## Por Onde Começar
Start by identifying which steps in your process are always executed and in which order, regardless of the specific variation. Capture this skeleton in a single abstract template that defines the algorithm structure and exposes well-named extension points.

For each step, think about what needs to remain fixed and what is allowed to vary, and reflect that separation in abstract methods rather than conditionals. Use tests to describe the expected sequence of calls and the points where specialization occurs so you can introduce new process variations without modifying the template itself.