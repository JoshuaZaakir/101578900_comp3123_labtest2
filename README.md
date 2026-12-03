# COMP 3123 Lab Test 2 Weather App

**Author** Joshua Zaakir (101578900)

Search for a city to see its current temperature, conditions, feels-like temperature, humidity, and wind speed. The app loads Toronto first.

Hosted app: [Current Weather on Vercel](https://express-basin-fzvpdk3.tmp.now/)

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. Run `npm run build` for a production build.

## Data and assumptions

[Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) finds the city coordinates. The [Open-Meteo Weather API](https://open-meteo.com/en/docs) returns the current conditions. The app uses the first matching location and metric units. Weather illustrations come from [OpenWeather](https://openweathermap.org/api/weather-conditions).

## Screenshots

### Toronto on load

![Toronto weather](screenshots/toronto.png)

### Montreal search

![Montreal weather](screenshots/montreal.png)

### City not found

![Message for an unknown city](screenshots/city-not-found.png)
