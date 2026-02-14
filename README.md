# 🎮 Calculadora de Partidas Rankeadas

## 📋 Descrição

Projeto desenvolvido como parte do desafio da DIO (Digital Innovation One) que implementa uma calculadora de partidas rankeadas para jogadores. O sistema calcula o saldo de vitórias e determina o nível do jogador baseado em sua performance.

## 🎯 Objetivo

Criar uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador, calcula o saldo de rankeadas através da fórmula `(vitórias - derrotas)` e determina o nível do jogador.

## 🏆 Sistema de Níveis

O nível do jogador é determinado pela quantidade de vitórias:

| Vitórias | Nível |
|----------|-------|
| Menor que 10 | Ferro |
| Entre 11 e 20 | Bronze |
| Entre 21 e 50 | Prata |
| Entre 51 e 80 | Ouro |
| Entre 81 e 90 | Diamante |
| Entre 91 e 100 | Lendário |
| 101 ou mais | Imortal |

## 💻 Tecnologias Utilizadas

- JavaScript
- Node.js (para execução local)

## 🛠️ Conceitos Aplicados

- ✅ Variáveis
- ✅ Operadores
- ✅ Estruturas de decisão (if/else)
- ✅ Funções
- ✅ Objetos

## 🚀 Como Executar

1. Clone este repositório
```bash
git clone seu-repositorio.git
```

2. Navegue até o diretório do projeto
```bash
cd calculadora-rankeadas
```

3. Execute o arquivo JavaScript
```bash
node calculadora_rankeadas.js
```

## 📊 Exemplo de Saída

```
O Herói tem de saldo de 55 está no nível de Ouro

=== Exemplos de diferentes níveis ===

Exemplo 1: O Herói tem de saldo de 3 está no nível de Ferro
Exemplo 2: O Herói tem de saldo de 10 está no nível de Bronze
Exemplo 3: O Herói tem de saldo de 25 está no nível de Prata
Exemplo 4: O Herói tem de saldo de 50 está no nível de Ouro
Exemplo 5: O Herói tem de saldo de 75 está no nível de Diamante
Exemplo 6: O Herói tem de saldo de 90 está no nível de Lendário
Exemplo 7: O Herói tem de saldo de 110 está no nível de Imortal
```

## 📝 Como Usar a Função

```javascript
// Defina as vitórias e derrotas
const vitorias = 75;
const derrotas = 20;

// Chame a função
const resultado = calcularNivel(vitorias, derrotas);

// Exiba o resultado
console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);
```

## 🎓 Aprendizado

Este projeto demonstra:
- Uso de funções para organizar código
- Implementação de lógica condicional complexa
- Manipulação de variáveis e retorno de objetos
- Boas práticas de programação em JavaScript

## 👨‍💻 Autor

Desenvolvido como parte do desafio da DIO

## 📄 Licença

Este projeto está sob a licença MIT.

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!