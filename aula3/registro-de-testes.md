# Registro de testes: Boletim rápido (Aula 03)

Testes executados no Chromium, automatizados com Playwright, em 08/12/2026.

| # | Caso | Entrada (nome; notas) | Esperado | Obtido | Status |
|---|------|-----------------------|----------|--------|--------|
| 1 | Campos vazios | vazio; vazio; vazio; vazio | Preencha o nome e as três notas. | Preencha o nome e as três notas. | Passou |
| 2 | Nota acima de 10 | Ana; 11; 7; 8 | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 3 | Nota negativa | Ana; -1; 7; 8 | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 4 | Limite da recuperação | Ana; 5; 5; 5 | Ana: média 5,00 · Recuperação | Ana: média 5,00 · Recuperação | Passou |
| 5 | Limite da aprovação | Ana; 7; 7; 7 | Ana: média 7,00 · Aprovado | Ana: média 7,00 · Aprovado | Passou |
| 6 | Média abaixo de 5 | Ana; 3; 4; 2 | Ana: média 3,00 · Reprovado | Ana: média 3,00 · Reprovado | Passou |
| 7 | Quase 7 (6,9; 7; 7,1) | Ana; 6.9; 7; 7.1 | Ana: média 7,00 · Aprovado | Ana: média 7,00 · Aprovado | Passou |
| 8 | Truncamento 6,97 (7; 7; 6,9) | Ana; 7; 7; 6.9 | Ana: média 6,96 · Recuperação | Ana: média 6,96 · Recuperação | Passou |
| 9 | Nome vazio | vazio; 8; 8; 8 | Preencha o nome e as três notas. | Preencha o nome e as três notas. | Passou |
| 10 | Letra digitada em uma nota | Ana; e | Mensagem de nota inválida | Use notas entre 0 e 10. | Passou |

## Observação

A média aparece truncada em duas casas, não arredondada. Assim, 7; 7; 6,9 resulta em 6,96 e continua em Recuperação, sem exibir um 7,00 enganoso.
