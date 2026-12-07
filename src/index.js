import './styles.css'
import { currentWeather } from "./currentWeather.js"
import { cityDailyForecast } from "./dailyHourly.js"
import { card } from "./card.js";
import { tab, changeTabs } from "./tabs.js";

const searchBtn = document.querySelector(".change-location .search-icon")
const search = document.getElementById("city")

const tabs = document.querySelector(".tabs")
const tabBtns = tabs.querySelectorAll('[role="tab"]')

const year = document.getElementById('year')
year.textContent = new Date().getFullYear()

const mainSection = document.querySelector("main")
const loadingDiv = document.querySelector(".loading")
const containerDiv = document.querySelector(".container")
const cityForecastDiv = document.querySelector(".city-forecast")

async function callAPI(params) {
  const query = new URLSearchParams(params); 

  const response = await fetch(`/.netlify/functions/api?${query.toString()}`)
  if(!response.ok) { 
    throw new Error(`API Error: ${response.status}` )
  }
  return await response.json();
}

async function getWeather(val) {
  try {
    const data = await callAPI({
      action: 'weather', 
      city: val
    });

    const city = data.city
    const country = await getCountry(city.latitude, city.longitude)

    const currWeather = currentWeather(city, country)
    card(currWeather)

    const dailyHourlyForecast = cityDailyForecast(city.days)

    tab(dailyHourlyForecast.daily, dailyHourlyForecast.hourly)

    loadingDiv.style.display = "none"
    containerDiv.style.display = "flex"
    cityForecastDiv.style.display = "flex"

  } catch (error){
    console.log(error)
    loadingDiv.style.display = "none"
  }
}

async function getCountry(lat, lon) {
  try {
    const data = await callAPI({
    action: 'reverse', 
    lat, 
    lon
    });
    
    return data.country
  } catch (error) {
    console.log(error)
    return null
  }
}

async function checkInputType(searchQuery) {
  try {
    const data = await callAPI({
      action: 'search', 
      query: searchQuery
    })
    return data.type
  } catch(error) {
    console.log(error)
    return "error"
  }
}

tabBtns.forEach(btn => btn.addEventListener('click', changeTabs))

searchBtn.addEventListener('click', (e) => { searchWeather(e) });

//keydown event 
search.addEventListener('keydown', (e) => {
  if(e.key == 'enter' || e.key == 'Enter') {
    searchWeather(e)
  }
}) 

async function searchWeather(e) { 
  e.preventDefault();

  const city = search.value.trim()
  if(!city) return 

  const inputType = await checkInputType(city) 
  
  if(inputType === "country") {
    search.setCustomValidity("Please enter a city name")
    search.reportValidity()
    return
  }

  mainSection.style.display = "flex"
  loadingDiv.style.display = "block"
  containerDiv.style.display = "none"
  cityForecastDiv.style.display = "none"

  search.value = ''
  getWeather(city)
}

search.addEventListener("input", () => {
  search.setCustomValidity("")
})