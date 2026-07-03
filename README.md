# 💻 Repositório de Estudos: Lógica de Programação com Node.js

Este projeto reúne uma série de exercícios e desafios práticos construídos em **JavaScript** modernos executados sobre o ambiente de runtime **Node.js**. O principal objetivo deste repositório foi consolidar conhecimentos fundamentais em lógica de programação, manipulação de estruturas de dados (objetos e arrays), recursão, tratamento de datas e a evolução para a modularização de sistemas com ES6 Modules.

---

## 🗺️ Mapa de Arquivos e Conceitos Estudados

O projeto foi organizado de forma modular, permitindo o isolamento de cada conceito em arquivos específicos de script (`.js`):

| Arquivo | Conceito Praticado |
| :--- | :--- |
| `script.js` | Estruturas condicionais ternárias e contagem de números pares/ímpares dentro de loops. |
| `condicionais.js` | Estruturas de seleção múltipla (`switch-case`) e validações com operadores condicionais. |
| `loops.js` | Laços controlados (`for`, `while`), desvios de fluxo (`continue`) e inversão de strings (Palíndromos). |
| `array.js` | Métodos avançados de arrays (`splice`, `forEach`, `for-of`) e coleções modernas (`Set` e `Map`). |
| `objetos.js` | Criação, mutação dinâmica de propriedades, exclusão (`delete`) e métodos nativos (`Object.keys`, `values`, `entries`). |
| `destructuring.js`| Desestruturação de objetos para extração limpa de variáveis locais. |
| `spreadRest.js` | Operadores Spread (espalhamento para clonagem) e Rest (aglutinação de parâmetros). |
| `function.js` | Funções declarativas, expressões e o conceito de **Recursividade** aplicado ao cálculo de fatorial. |
| `entradaTerminal.js` / `quiz.js` | Criação de interfaces CLI interativas fazendo uso do módulo nativo `readline`. |
| `data.js` | Instanciação e formatação localizada de dados temporais com o objeto global `Date`. |

---

## 🚀 Principais Destaques Técnicos

### 1. Modularização Moderna (ES6 Modules)
Para habilitar o uso nativo dos comandos modernos de importação e exportação (`import/export`) em vez do legado CommonJS (`require`), o arquivo `package.json` foi configurado especificando o tipo de módulo:
```json
{
  "name": "calculadora",
  "version": "1.0.0",
  "type": "module"
}
