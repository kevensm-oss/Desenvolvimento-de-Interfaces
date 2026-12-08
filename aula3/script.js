// ---------- Elementos da página ----------
const campoNome = document.querySelector("#estudante");
const camposNota = document.querySelectorAll(".notas input");
const botaoCalcular = document.querySelector("#calcular");
const areaResultado = document.querySelector("#resultado");

// ---------- Regras (sem mexer na página) ----------
function calcularMedia(notas) {
  const total = notas.reduce((soma, nota) => soma + nota, 0);
  return total / notas.length;
}

function classificar(media) {
  if (media >= 7) return "aprovado";
  if (media >= 5) return "recuperacao";
  return "reprovado";
}

const ROTULOS = {
  aprovado: "Aprovado",
  recuperacao: "Recuperação",
  reprovado: "Reprovado"
};

// Trunca em duas casas para não "promover" 6,996 a 7,00 na tela
function formatarMedia(media) {
  const truncada = Math.trunc(media * 100 + 1e-9) / 100;
  return truncada.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// ---------- Interface ----------
function exibir(texto, estilo) {
  areaResultado.textContent = texto;
  areaResultado.className = "resultado " + estilo;
}

function validar() {
  const nome = campoNome.value.trim();
  const lista = Array.from(camposNota);

  // badInput: o navegador recebeu algo que não é número (ex.: "e")
  if (lista.some(campo => campo.validity.badInput)) {
    return { erro: "Use notas entre 0 e 10." };
  }
  if (nome === "" || lista.some(campo => campo.value.trim() === "")) {
    return { erro: "Preencha o nome e as três notas." };
  }

  const notas = lista.map(campo => Number(campo.value));
  if (notas.some(nota => Number.isNaN(nota) || nota < 0 || nota > 10)) {
    return { erro: "Use notas entre 0 e 10." };
  }

  return { nome, notas };
}

botaoCalcular.addEventListener("click", () => {
  const dados = validar();

  if (dados.erro) {
    exibir(dados.erro, "erro");
    return;
  }

  const media = calcularMedia(dados.notas);
  const situacao = classificar(media);

  exibir(
    `${dados.nome}: média ${formatarMedia(media)} · ${ROTULOS[situacao]}`,
    situacao
  );
});
