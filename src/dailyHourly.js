import { format, fromUnixTime } from "date-fns"

export let cityDailyForecast = (days) => {
  const time = Math.floor(Date.now() / 1000) 
  let hours = days.flatMap(day => day.hours)

  let hourly = hours
      .filter(hour => hour.datetimeEpoch >= time - 3600)
      .slice(0, 24)
      .map((hour) => {
        return {
          hour: hour.datetime.split(':')[0],
          temp: Math.round(hour.temp),
          weatherIcon: hour.icon,
          iconPhrase: hour.conditions
        }
  })
  let daily = days.map((day) => {
    const localDate = fromUnixTime(day.datetimeEpoch)

    return {
      maxTemp: Math.round(day.tempmax),
      minTemp: Math.round(day.tempmin),
      weatherIcon: day.icon,
      iconPhrase: day.conditions,
      date: format(localDate, 'EEE')
    }
  })
  
  return { hourly, daily }
}