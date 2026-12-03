const conditions = [
  { codes: [0], label: 'Clear sky', icon: '01' },
  { codes: [1, 2], label: 'Partly cloudy', icon: '02' },
  { codes: [3], label: 'Overcast', icon: '04' },
  { codes: [45, 48], label: 'Fog', icon: '50' },
  { codes: [51, 53, 55, 56, 57], label: 'Drizzle', icon: '09' },
  { codes: [61, 63, 65, 66, 67], label: 'Rain', icon: '10' },
  { codes: [71, 73, 75, 77, 85, 86], label: 'Snow', icon: '13' },
  { codes: [80, 81, 82], label: 'Rain showers', icon: '09' },
  { codes: [95, 96, 99], label: 'Thunderstorm', icon: '11' },
]

export default function WeatherCard({ place, forecast }) {
  const { current, current_units: units } = forecast
  const condition = conditions.find((item) => item.codes.includes(current.weather_code))
  const region = [place.admin1, place.country].filter(Boolean).join(', ')
  const icon = condition && `${condition.icon}${current.is_day ? 'd' : 'n'}`

  return (
    <section className="weather" aria-label="Weather result">
      <div className="summary">
        <div>
          <h2>{place.name}</h2>
          <p>{region}</p>
          <p className="temperature">{current.temperature_2m}<span>{units.temperature_2m}</span></p>
          <p>{condition?.label ?? 'Unknown conditions'}</p>
        </div>
        {icon && <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="" width="100" height="100" />}
      </div>
      <dl>
        <div><dt>Feels like</dt><dd>{current.apparent_temperature} {units.apparent_temperature}</dd></div>
        <div><dt>Humidity</dt><dd>{current.relative_humidity_2m}{units.relative_humidity_2m}</dd></div>
        <div><dt>Wind</dt><dd>{current.wind_speed_10m} {units.wind_speed_10m}</dd></div>
      </dl>
      <p className="updated">Updated {current.time.replace('T', ' at ')} local time</p>
    </section>
  )
}
