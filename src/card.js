import icons from './images.js'

const container = document.querySelector('.container')

export const card = (data) => {
  container.textContent = ''
  
  const cityLocation = document.createElement('div')
  cityLocation.classList.add('city-location')

  const h1 = document.createElement('h1')
  h1.textContent = `${data.cityName}, ${data.country}`

  const date = document.createElement('div')
  date.classList.add('date')
  const span1 = document.createElement('span')
  span1.textContent = `${data.date} | `
  const span2 = document.createElement('span')
  span2.textContent = `${data.hour}`

  date.append(span1, span2)
  cityLocation.append(h1, date)

  const cityWeather = document.createElement('div')
  cityWeather.classList.add('city-weather')

  const cityWeatherTemp = document.createElement('div')
  cityWeatherTemp.classList.add('city-weather-temp')

  const cityWeatherImg = document.createElement('img')
  cityWeatherImg.src = icons[`${data.weatherIcon}.svg`]
  cityWeatherImg.alt = `${data.currCondition}`

  const temperatureDiv = document.createElement('div')
  temperatureDiv.classList.add('temperature-div')
  const temperature = document.createElement('p')
  temperature.classList.add('temperature')
  temperature.textContent = `${data.temperature}°C`
  const p = document.createElement('p')
  p.textContent = `${data.currCondition}`
  const tempHighLow = document.createElement('p')
  tempHighLow.classList.add('weather-temp-high-low')
  tempHighLow.textContent = `H:${data.maxTemp}°C  L:${data.minTemp}°C`

  temperatureDiv.append(temperature, p, tempHighLow)
  cityWeatherTemp.append(cityWeatherImg, temperatureDiv)
  
  const weatherInfo = document.createElement('div')
  weatherInfo.classList.add('weather-info')

  const feelsLike = document.createElement('ul')
  feelsLike.classList.add('weather-feels-like')
  const feelsLikeLi1 = document.createElement('li')
  feelsLikeLi1.textContent = 'Feels like'
  const feelsLikeLi2 = document.createElement('li')
  feelsLikeLi2.textContent = `${data.feelsLike}°C`

  const humidity = document.createElement('ul')
  humidity.classList.add('weather-humidity')
  const humidityLi1 = document.createElement('li')
  humidityLi1.textContent = 'Humidity'
  const humidityLi2 = document.createElement('li')
  humidityLi2.textContent = `${data.humidity}%`

  const chanceOfRain = document.createElement('ul')
  chanceOfRain.classList.add('weather-chance-of-rain')
  const chanceOfRainLi1 = document.createElement('li')
  chanceOfRainLi1.textContent = 'Chance of rain'
  const chanceOfRainLi2 = document.createElement('li')
  chanceOfRainLi2.textContent = `${data.chanceofRain}%`

  const windSpeed = document.createElement('ul')
  windSpeed.classList.add('weather-wind-speed')
  const windSpeedLi1 = document.createElement('li')
  windSpeedLi1.textContent = 'Wind Speed'
  const windSpeedLi2 = document.createElement('li')
  windSpeedLi2.textContent = `${data.windSpeed} km/h`

  feelsLike.append(feelsLikeLi1, feelsLikeLi2)
  humidity.append(humidityLi1, humidityLi2)
  chanceOfRain.append(chanceOfRainLi1, chanceOfRainLi2)
  windSpeed.append(windSpeedLi1, windSpeedLi2)
  weatherInfo.append(feelsLike, humidity, chanceOfRain, windSpeed)
  cityWeather.append(cityWeatherTemp, weatherInfo)
  container.append(cityLocation, cityWeather)

  return container
}