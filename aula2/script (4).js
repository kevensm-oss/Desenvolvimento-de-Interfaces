// Exercícios de fixação da Aula 02
// Funções auxiliares: ler campo e escrever resultado
const $ = id => document.getElementById(id);

function escrever(id, texto, tipo) {
  const el = $(id);
  el.textContent = texto;
  el.className = "resultado " + tipo;
}

// Devolve o número digitado ou null quando o campo está vazio ou inválido
function lerNumero(id) {
  const texto = $(id).value.trim();
  if (texto === "") return null;
  const n = Number(texto);
  return Number.isNaN(n) ? null : n;
}

// 1. Par ou ímpar
$("parBotao").addEventListener("click", () => {
  const n = lerNumero("parNumero");
  if (n === null || !Number.isInteger(n)) {
    escrever("parResultado", "Digite um número inteiro.", "erro");
    return;
  }
  escrever("parResultado", `${n} é ${n % 2 === 0 ? "par" : "ímpar"}.`, "ok");
});

// 2. Desconto de 10% acima de R$ 100
$("descBotao").addEventListener("click", () => {
  const valor = lerNumero("descValor");
  if (valor === null || valor < 0) {
    escrever("descResultado", "Informe um valor válido.", "erro");
    return;
  }
  const final = valor > 100 ? valor * 0.9 : valor;
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  escrever(
    "descResultado",
    valor > 100 ? `Com 10% de desconto: ${brl(final)}` : `Sem desconto: ${brl(final)}`,
    "ok"
  );
});

// 3. Acesso: idade mínima E cadastro
$("acessoBotao").addEventListener("click", () => {
  const idade = lerNumero("acessoIdade");
  if (idade === null || idade < 0) {
    escrever("acessoResultado", "Informe a idade.", "erro");
    return;
  }
  const temCadastro = $("acessoCadastro").checked;
  if (idade >= 18 && temCadastro) {
    escrever("acessoResultado", "Acesso liberado.", "ok");
  } else if (idade < 18) {
    escrever("acessoResultado", "Acesso negado: idade mínima de 18 anos.", "erro");
  } else {
    escrever("acessoResultado", "Acesso negado: faça o cadastro primeiro.", "erro");
  }
});

// 4. Saudação alterando o DOM
$("saudaBotao").addEventListener("click", () => {
  const nome = $("saudaNome").value.trim();
  if (nome === "") {
    escrever("saudaResultado", "Digite o seu nome.", "erro");
    return;
  }
  escrever("saudaResultado", `Olá, ${nome}! Bem-vindo(a) à Aula 02.`, "ok");
});

// 5. Classificação de temperatura
$("tempBotao").addEventListener("click", () => {
  const t = lerNumero("tempGraus");
  if (t === null) {
    escrever("tempResultado", "Informe a temperatura.", "erro");
    return;
  }
  let faixa;
  if (t < 15) faixa = "frio";
  else if (t <= 27) faixa = "agradável";
  else faixa = "quente";
  escrever("tempResultado", `${t} °C: clima ${faixa}.`, "ok");
});

// 6. Desafio: validar nome e idade juntos
$("cadBotao").addEventListener("click", () => {
  const nome = $("cadNome").value.trim();
  const idade = lerNumero("cadIdade");
  const erros = [];

  if (nome.length < 3) erros.push("nome com pelo menos 3 letras");
  if (idade === null || !Number.isInteger(idade) || idade < 0 || idade > 120) {
    erros.push("idade inteira entre 0 e 120");
  }

  if (erros.length > 0) {
    escrever("cadResultado", "Corrija: " + erros.join(" e ") + ".", "erro");
  } else {
    escrever("cadResultado", `${nome}, ${idade} anos, cadastrado(a) com sucesso.`, "ok");
  }
});
