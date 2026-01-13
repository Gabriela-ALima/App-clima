async function buscarClima(cidade) {
  // 1️⃣ Buscar latitude e longitude da cidade
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt&format=json`;
  
  const geoResponse = await fetch(geoUrl);
  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Cidade não encontrada");
  }

  const { latitude, longitude, name } = geoData.results[0];

  // 2️⃣ Buscar clima usando latitude e longitude
  const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  
  const climaResponse = await fetch(climaUrl);
  const climaData = await climaResponse.json();

  return {
    cidade: name,
    temperatura: climaData.current_weather.temperature
  };
}
