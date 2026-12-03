import { useEffect, useState } from 'react'
import { defer } from 'rxjs'
import WeatherCard from './WeatherCard.jsx'
import { getWeather } from './weather.js'

export default function App() {
  const [input, setInput] = useState('Toronto')
  const [search, setSearch] = useState({ city: 'Toronto' })
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const request = defer(() => getWeather(search.city, controller.signal)).subscribe({
      next: setWeather,
      error: (err) => setError(err.message),
    })

    return () => {
      request.unsubscribe()
      controller.abort()
    }
  }, [search])

  function searchCity(event) {
    event.preventDefault()
    const city = input.trim()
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
          <input id="city" value={input} onChange={(event) => setInput(event.target.value)}
            placeholder="Enter a city" pattern={'.*\\S.*'} required />
          <button>Search</button>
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
