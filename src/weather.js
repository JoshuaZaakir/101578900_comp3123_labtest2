async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Weather service is unavailable. Try again.')
  return response.json()
}

export async function getWeather(city, signal) {
  const lookup = new URLSearchParams({ name: city, count: 1, language: 'en', format: 'json' })
  const { results } = await getJson(`https://geocoding-api.open-meteo.com/v1/search?${lookup}`, signal)
  const place = results?.[0]
  if (!place) throw new Error(`No city found for “${city}”. Check the spelling and try again.`)

  const query = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: [
      'temperature_2m', 'apparent_temperature', 'relative_humidity_2m',
      'wind_speed_10m', 'weather_code', 'is_day',
    ].join(','),
    timezone: 'auto',
  })
  const forecast = await getJson(`https://api.open-meteo.com/v1/forecast?${query}`, signal)
  return { place, forecast }
}
