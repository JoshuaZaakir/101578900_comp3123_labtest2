import { useEffect, useState } from 'react'
import { defer } from 'rxjs'
import WeatherCard from './WeatherCard.jsx'
import { getWeather } from './weather.js'

const defaultCity = 'Toronto'

export default function App() {
  const [search, setSearch] = useState({ city: defaultCity })
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const weather$ = defer(() => getWeather(search.city, controller.signal))
    const subscription = weather$.subscribe({
      next: setWeather,
      error: (err) => setError(err.message),
    })

    return () => {
      subscription.unsubscribe()
      controller.abort()
    }
  }, [search])

  function searchCity(event) {
    event.preventDefault()
    const city = new FormData(event.currentTarget).get('city').trim()
    if (!city) return

    setWeather(null)
    setError('')
    setSearch({ city })
  }

  return (
    <main>
      <h1>Current weather</h1>
      <form onSubmit={searchCity}>
        <label htmlFor="city">City</label>
        <div className="search">
          <input id="city" name="city" defaultValue={defaultCity}
            placeholder="Enter a city" pattern=".*\S.*" required />
          <button type="submit">Search</button>
        </div>
      </form>

      {error && <p className="message error" role="alert">{error}</p>}
      {!weather && !error && <p className="message" role="status">Loading weather for {search.city}…</p>}
      {weather && <WeatherCard place={weather.place} forecast={weather.forecast} />}

      <footer>
        Data by <a href="https://open-meteo.com/">Open-Meteo</a> · Icons by{' '}
        <a href="https://openweathermap.org/api/weather-conditions">OpenWeather</a>
      </footer>
    </main>
  )
}
