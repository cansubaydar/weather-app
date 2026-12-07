import icons from './images.js'

const main = document.querySelector("main")
const tabs = document.querySelector(".tabs")
const tabBtns = tabs.querySelectorAll('[role="tab"]')
const tabPanels = Array.from(tabs.querySelectorAll('[role="tabpanel"]'))

export const tab = (daily, hourly) => { 
  const tab1 = document.querySelector('#tab-1')
  tab1.textContent = '5-Day Forecast'

  const tab2 = document.querySelector('#tab-2')
  tab2.textContent = 'Hourly Forecast'
  
  const forecastDaily = document.querySelector('.daily-list')

  forecastDaily.textContent = ''
  for(let i = 0; i < 5; i++) {
    const li = document.createElement('li')
    const date = document.createElement('div')

    date.classList.add('date')
    date.textContent = `${daily[i].date}`

    const imgDiv = document.createElement('div')
    const img = document.createElement('img')
    imgDiv.classList.add('img')
    img.src = icons[`${daily[i].weatherIcon}.svg`]  
    img.alt = `${daily[i].iconPhrase}`

    const maxTemp = document.createElement('div')
    maxTemp.classList.add('maxTemp')
    maxTemp.textContent = `${daily[i].maxTemp}°C`

    const minTemp = document.createElement('div')
    minTemp.classList.add('minTemp')
    minTemp.textContent = `${daily[i].minTemp}°C`

    imgDiv.append(img)
    li.append(date, imgDiv, maxTemp, minTemp)
    forecastDaily.append(li)
  }

  const forecastHourly = document.querySelector('.hourly-list')
  forecastHourly.textContent = ''
  for(let j = 0; j < hourly.length; j++) {
    const li = document.createElement('li')
    const hour = document.createElement('div')

    hour.classList.add('hour')
    hour.textContent = `${hourly[j].hour}`

    const imgDiv = document.createElement('div')
    const img = document.createElement('img')
    imgDiv.classList.add('img')
    img.src = icons[`${hourly[j].weatherIcon}.svg`]
    img.alt = `${hourly[j].iconPhrase}`

    const temp = document.createElement('div')
    temp.classList.add('temp')
    temp.textContent = `${hourly[j].temp}°C`

    imgDiv.append(img)
    li.append(hour, imgDiv, temp) 
    forecastHourly.append(li)
  }
  main.style.display = 'flex'
}  

export const changeTabs = (event) => {
  tabPanels.forEach(panel => {
    panel.hidden = true
  })

  tabBtns.forEach(btn => {
    btn.setAttribute("aria-selected", false);
  })
  
  event.currentTarget.setAttribute("aria-selected", true);

  const { id } = event.currentTarget
  const tabPanel = tabPanels.find(panel => panel.getAttribute("aria-labelledby") === id)
  tabPanel.hidden = false
}