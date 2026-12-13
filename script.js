const quantidadeCampo = document.querySelector("#quantidade");
const minimoCampo = document.querySelector("#minimo");
const maximoCampo = document.querySelector("#maximo");
const semRepetirCampo = document.querySelector("#semRepetir");
const botaoSortear = document.querySelector("#sortear");
const resultado = document.querySelector("#resultado");

botaoSortear.addEventListener("click", () => {
  const quantidade = Number(quantidadeCampo.value);
  const minimo = Number(minimoCampo.value);
  const maximo = Number(maximoCampo.value);

  if (!Number.isInteger(quantidade) || !Number.isInteger(minimo) || !Number.isInteger(maximo) || quantidade < 1 || minimo > maximo) {
    resultado.textContent = "Confira os valores informados.";
    return;
  }

  const totalDisponivel = maximo - minimo + 1;
  if (semRepetirCampo.checked && quantidade > totalDisponivel) {
    resultado.textContent = "O intervalo não tem números suficientes para esse sorteio.";
    return;
  }

  const numerosSorteados = [];
  while (numerosSorteados.length < quantidade) {
    const numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
    if (!semRepetirCampo.checked || !numerosSorteados.includes(numero)) {
      numerosSorteados.push(numero);
    }
  }

  resultado.textContent = `Resultado: ${numerosSorteados.join(", ")}`;
});
