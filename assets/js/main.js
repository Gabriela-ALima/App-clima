// 🔧 SELEÇÃO DOS ELEMENTOS (ESTAVA FALTANDO)
const form = document.getElementById("weather-form");
const inputCidade = document.getElementById("city-input");
const resultado = document.getElementById("display");

// 🔧 EVENTO DO FORMULÁRIO (ESTAVA FALTANDO)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  buscarClimaCidade();
});

async function buscarClimaCidade() {
  const cidade = inputCidade.value.trim();

  if (!cidade) {
    resultado.innerHTML = "Por favor, digite o nome de uma cidade.";
    return;
  }

  resultado.innerHTML = "⏳ Buscando clima...";

  try {
    const dados = await buscarClima(cidade);

    resultado.innerHTML = `
      <div class="weather-result">
        <h3>📍 ${dados.cidade}</h3>
        <p>🌡️ Temperatura: <strong>${dados.temperatura}°C</strong></p>
        <p>💨 Vento: ${dados.vento} km/h</p>
        <p>
          📌 Lat: ${dados.latitude.toFixed(2)} |
          Lon: ${dados.longitude.toFixed(2)}
        </p>
      </div>
    `;
  } catch (erro) {
    console.error(erro);
    resultado.innerHTML = `❌ ${erro.message}`;
  }
}


