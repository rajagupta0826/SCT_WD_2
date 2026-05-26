/* Loader */

window.addEventListener("load", () => {

  document.getElementById("loader").style.display = "none";

});

/* API Key */

const apiKey = "36cf21ec753c37d10a361d02db73b8e0" ;
/* Elements */

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const locationBtn = document.getElementById("location-btn");

const temp = document.getElementById("temp");
const city = document.getElementById("city");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("weather-icon");
const error = document.getElementById("error");

/* Weather Function */

async function getWeather(cityName){

  error.innerText = "";

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;

  const response = await fetch(url);

  if(response.status == 404){

    error.innerText = "City not found";
    return;

  }

  const data = await response.json();

  temp.innerText = `${Math.round(data.main.temp)}°C`;

  city.innerText = data.name;

  description.innerText = data.weather[0].description;

  humidity.innerText = `${data.main.humidity}%`;

  wind.innerText = `${data.wind.speed} km/h`;

  icon.src =
  `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

}

/* Search Button */

searchBtn.addEventListener("click", ()=>{

  getWeather(cityInput.value);

});

/* Enter Key */

cityInput.addEventListener("keypress",(e)=>{

  if(e.key === "Enter"){

    getWeather(cityInput.value);

  }

});

/* Geolocation */

locationBtn.addEventListener("click", ()=>{

  navigator.geolocation.getCurrentPosition(async(position)=>{

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);

    const data = await response.json();

    temp.innerText = `${Math.round(data.main.temp)}°C`;

    city.innerText = data.name;

    description.innerText = data.weather[0].description;

    humidity.innerText = `${data.main.humidity}%`;

    wind.innerText = `${data.wind.speed} km/h`;

    icon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  });

});

/* Dark Mode */

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", ()=>{

  document.body.classList.toggle("light");

  const iconClass = toggle.querySelector("i");

  if(document.body.classList.contains("light")){

    iconClass.classList.replace("fa-moon","fa-sun");

  }else{

    iconClass.classList.replace("fa-sun","fa-moon");

  }

});