async function buscarClima(cidade) {
  // 1️⃣ Geocoding
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    cidade
  )}&count=1&language=pt&format=json`;

  const geoResponse = await fetch(geoUrl);

  if (!geoResponse.ok) {
    throw new Error("Erro ao buscar localização");
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Cidade não encontrada");
  }

  const { latitude, longitude, name } = geoData.results[0];

  // 2️⃣ Clima
  const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  const climaResponse = await fetch(climaUrl);

  if (!climaResponse.ok) {
    throw new Error("Erro ao buscar clima");
  }

  const climaData = await climaResponse.json();

  if (!climaData.current_weather) {
    throw new Error("Dados de clima indisponíveis");
  }

  return {
    cidade: name,
    latitude,
    longitude,
    temperatura: climaData.current_weather.temperature,
    vento: climaData.current_weather.windspeed,
    codigo: climaData.current_weather.weathercode
  };
}
