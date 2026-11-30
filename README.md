# Finanças em Dia — Portal de educação financeira

**Aluno:** Filipi (complete com nome completo e turma)
**Disciplina:** Programação para a Web Front-End — IFPI

## Descrição

Aplicação web responsiva e interativa sobre educação financeira, feita com HTML, CSS e JavaScript puros. Apresenta quatro artigos, uma tabela de modalidades fictícias de investimento e uma área lateral com cinco simuladores.

## Funcionalidades

**Simuladores**
- Cálculo do saldo (receita − despesas).
- Classificação da situação financeira: superávit, equilíbrio ou déficit.
- Verificação da capacidade de economia (saldo positivo, sem dívidas atrasadas e com reserva ou renda extra).
- Rendimento de um mês por modalidade (`switch`): Poupança 0,5%, CDB 0,8% e LCI 0,7%.
- Evolução mês a mês de um investimento com juros compostos (`for`, até 60 meses).
- Meta financeira: quantidade de depósitos necessários (`while`, limitado a 1200 depósitos).

**Funcionalidades adicionais**
- Saudação personalizada com o nome informado.
- Alternância entre tema claro e escuro.
- Botão para mostrar ou ocultar a tabela de investimentos.
- Limpeza geral dos simuladores, além de um botão "Limpar" em cada um.
- Resultados coloridos conforme a condição (verde, amarelo e vermelho).

**Validações:** campos vazios, valores não numéricos, negativos ou zero (quando não permitidos), limite máximo, números inteiros, opções inexistentes e limite de repetições. As mensagens aparecem na própria página e substituem o resultado anterior.

## Publicação

https://filpoix.github.io/portal-financeiro/ (ajuste para o nome real do seu repositório)

## Uso de inteligência artificial

**Ferramenta utilizada:** Claude (Anthropic).

**Situações em que a IA ajudou:**
1. Sugeriu a estrutura semântica do HTML e a organização do leiaute (cabeçalho, menu, conteúdo principal, área lateral e rodapé).
2. Escreveu a função de validação `lerNumero`, que concentra as checagens de campo vazio, texto, negativo, zero, limite e número inteiro.
3. Ajudou na responsividade com o ponto de quebra de 768px e nas variáveis CSS do tema claro e escuro.

**Situação em que foi necessário corrigir ou adaptar uma sugestão da IA:**
> Preencha com um caso real seu. Exemplo: um comportamento que você testou e ajustou, como a mensagem de erro de um campo, uma cor com pouco contraste ou um cálculo que você conferiu à mão.

## Principais conhecimentos adquiridos

> Escreva com suas palavras. Sugestões: manipulação do DOM com `getElementById`, `value` e `innerText`; validação de dados; `switch`, `for` e `while` aplicados a problemas reais; Flexbox e `@media`; publicação no GitHub Pages.
