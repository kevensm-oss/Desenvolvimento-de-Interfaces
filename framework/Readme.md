## Unidade 6: Média ponderada com Tailwind e Alpine

Calculadora que recebe três notas de 0 a 10, aplica pesos (3, 3 e 4) e mostra a média ponderada e a situação.

| Responsabilidade | Ferramenta | Como |
|---|---|---|
| Aparência | Tailwind CSS | Classes utilitárias como `rounded-lg`, `border`, `px-3` e `bg-roxo` direto no HTML |
| Layout | Tailwind CSS | `grid-cols-1 sm:grid-cols-3`: um campo por linha no celular e três lado a lado a partir de 640 px |
| Estado e eventos | Alpine.js | `x-data` guarda as notas, `x-model.number` liga os campos e `@submit.prevent` calcula sem recarregar |

| Média ponderada | Situação |
|---:|---|
| 7 ou mais | Aprovado |
| De 5 até menos de 7 | Em recuperação |
| Menos de 5 | Reprovado |

A página precisa de internet para carregar o Tailwind e o Alpine pelo CDN.
