
let input = document.querySelector(".input");
let button = document.querySelector(".getWeather");
let pressure= document.querySelector(".pressure");
let humidity = document.querySelector(".humidity");
let description = document.querySelector(".description");
let icon = document.querySelector(".icon");
let wind_speed = document.querySelector(".windSpeed");
let city = document.querySelector(".city");
let second = document.querySelector(".second");
let apiKey = "12ab716529ef49bfa0d365663a07cfd8";

button.addEventListener("click",()=>{
    second.style.display = "grid";
    try{
        let citys =  input.value.toLowerCase();
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${citys}&appid=${apiKey}&units=metric`)
.then(Response=>Response.json())
.then(value=>{
 city.textContent= `City : ${value.name}`;   
pressure.textContent = `Pressure : ${value.main.pressure}`;
humidity.textContent = `Humidity : ${value.main.humidity}`;
description.textContent = `Description : ${value.weather[0].description}`;
wind_speed.textContent = `Wind-Speed : ${value.wind.speed}`;

let iconNumber =value.weather[0].icon;
icon.src = `https://openweathermap.org/img/wn/${iconNumber}@2x.png`;


});

    }
    catch(error){
        console.log(error);
    }
})


/*
for icon = weather.icon
for wind-speed = wind.speed
for humidity = main.humidity
for description= weather.description
for pressure = main.pressure


*/