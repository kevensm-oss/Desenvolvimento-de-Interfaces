// Laboratório 1 (Aula 02): verificador de idade
const campoIdade = document.getElementById("idade");
const botaoVerificar = document.getElementById("verificar");
const saida = document.getElementById("resultado");

// Mostra a mensagem e troca a cor conforme o tipo ("erro", "ok" ou "")
function mostrar(mensagem, tipo) {
  saida.textContent = mensagem;
  saida.className = "resultado" + (tipo ? " " + tipo : "");
}

// Recebe o texto digitado e devolve { mensagem, tipo }
function analisarIdade(texto) {
  // Number("") vira 0, então o campo vazio precisa ser tratado antes da conversão
  if (texto === "") {
    return { mensagem: "Digite a sua idade.", tipo: "erro" };
  }

  const idade = Number(texto);

  if (Number.isNaN(idade) || !Number.isInteger(idade)) {
    return { mensagem: "Use apenas números inteiros.", tipo: "erro" };
  }
  if (idade < 0 || idade > 120) {
    return { mensagem: "Idade fora do intervalo (0 a 120).", tipo: "erro" };
  }

  if (idade >= 18) {
    return { mensagem: "Você é maior de idade.", tipo: "ok" };
  }

  // Desafio extra: quantos anos faltam para os 18
  const falta = 18 - idade;
  return {
    mensagem: `Você é menor de idade. Falta${falta > 1 ? "m" : ""} ${falta} ano${falta > 1 ? "s" : ""} para os 18.`,
    tipo: "ok"
  };
}

botaoVerificar.addEventListener("click", function () {
  const texto = campoIdade.value.trim();
  console.log("Valor digitado:", texto);
  const { mensagem, tipo } = analisarIdade(texto);
  mostrar(mensagem, tipo);
});
