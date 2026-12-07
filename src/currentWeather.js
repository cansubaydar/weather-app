import { format, addMinutes, hoursToMinutes } from "date-fns"

export const currentWeather = (e, c) => {
  const timeZone = e.tzoffset 
  const observationTime = new Date()
  const localTime =  addMinutes(observationTime, (hoursToMinutes(timeZone)+observationTime.getTimezoneOffset()))
  
  const data = {
    cityName: (e.address.charAt(0).toUpperCase() + e.address.slice(1)),
    country: c, 
    temperature: Math.round(e.currentConditions.temp),
    currCondition: e.currentConditions.conditions,
    weatherIcon: e.currentConditions.icon,
    feelsLike: Math.round(e.currentConditions.feelslike),
    windSpeed: Math.round(e.currentConditions.windspeed),
    humidity: e.currentConditions.humidity,
    chanceofRain: e.currentConditions.precipprob,
    maxTemp: Math.round(e.days[0].tempmax),
    minTemp: Math.round(e.days[0].tempmin),
    date: format(localTime, 'EEEE dd MMMM yyyy'),
    hour: format(localTime, 'HH:mm')
  }    
  return data
}