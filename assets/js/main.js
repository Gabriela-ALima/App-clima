const botao = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", async () => {
  const cidade = document.getElementById("cidadeInput").value;

  if (!cidade) {
    resultado.innerHTML = "Digite o nome de uma cidade.";
    return;
  }

  resultado.innerHTML = "Buscando...";

  try {
    const dados = await buscarClima(cidade);
    resultado.innerHTML = `
      <p><strong>${dados.cidade}</strong></p>
      <p>🌡️ Temperatura: ${dados.temperatura}°C</p>
    `;
  } catch (erro) {
    resultado.innerHTML = "Erro ao buscar clima.";
  }
});
