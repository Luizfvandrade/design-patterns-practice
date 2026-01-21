# Singleton – Gerenciador de Configurações

## Visão Geral
Este módulo demonstra a aplicação controlada do **Singleton Pattern**
para gerenciamento de configurações globais.

## Contexto de Negócio
Um sistema serverless precisa carregar configurações
apenas uma vez durante o ciclo de vida da execução.

## Problema
A leitura repetida de configurações causa:
- Sobrecarga desnecessária
- Inconsistência de estado
- Dificuldade de controle de acesso

## Solução Proposta
Utilizar **Singleton** para garantir uma única instância
do gerenciador de configurações.

## Requisitos Técnicos
- Instância única durante o runtime
- Inicialização controlada
- Evitar dependência global explícita

## Observação Importante
Este padrão deve ser usado com cautela,
evitando acoplamento excessivo.

## Estratégia de Testes
- Testes garantindo instância única
- Testes de inicialização controlada

## Por Onde Começar
Begin by modeling a small configuration provider interface that exposes how clients read settings, without exposing how or when those settings are loaded. Avoid static access and global variables in this contract so that the lifecycle strategy remains flexible.

In your tests, describe how clients should observe a single, consistent view of configuration data and how initialization is triggered and reused. This will help you design an implementation that can behave like a singleton while still being testable and respecting dependency inversion.