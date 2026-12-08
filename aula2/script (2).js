// Laboratório 2 (Aula 02): média de três notas e situação
const ids = ["n1", "n2", "n3"];
const botao = document.getElementById("calcular");
const saida = document.getElementById("resultado");

function mostrar(mensagem, tipo) {
  saida.textContent = mensagem;
  saida.className = "resultado " + tipo;
}

botao.addEventListener("click", function () {
  const textos = ids.map(id => document.getElementById(id).value.trim());

  // 1) campos vazios: aponta qual está faltando
  const posicaoVazia = textos.findIndex(t => t === "");
  if (posicaoVazia !== -1) {
    mostrar("Preencha a nota " + (posicaoVazia + 1) + ".", "erro");
    return;
  }

  // 2) valores que não são número ou estão fora de 0 a 10
  const notas = textos.map(Number);
  const posicaoInvalida = notas.findIndex(n => Number.isNaN(n) || n < 0 || n > 10);
  if (posicaoInvalida !== -1) {
    mostrar("A nota " + (posicaoInvalida + 1) + " precisa estar entre 0 e 10.", "erro");
    return;
  }

  // 3) cálculo e condicional
  const media = notas.reduce((soma, n) => soma + n, 0) / notas.length;
  let situacao;
  if (media >= 6) {
    situacao = "Aprovado";
  } else {
    situacao = "Recuperação";
  }

  mostrar("Média " + media.toFixed(2) + " · " + situacao, "ok");
});
