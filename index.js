// http://weatherapi.com/

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const weatherCard = document.getElementById("weatherCard");

const apiKey = "6ba4dabd9aea4e1fa8d180559262904"

searchForm.addEventListener("submit", (e)=> {
    e.preventDefault();

    if (!searchInput.value){
        return
    }
    
    const city = searchInput.value;
    fetchWeather(city);

    searchForm.reset();
})

async function fetchWeather(city){
    try{
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`)
        if (!response.ok){
            if (response.status=="400"){
                throw new Error(`Invalid Query`)
            }
            else{
                throw new Error(`Error: ${response.status}`)
            }
        }
        const data = await response.json();
        updateResult(data);
    }
    catch(err){
        weatherCard.innerHTML = `<h1>${err.message}</h1>`
    }
}

function updateResult(data){
    weatherCard.innerHTML = 
    `
        <h2 id="cityName">${data.location.name}, ${data.location.country}</h2>
        <p id="temperature">${data.current.temp_c}°C</p>
        <p id="condition">${data.current.condition.text}</p>
        <img src=${data.current.condition.icon}>
        <p id="humidity">Humidity: ${data.current.humidity}%</p>
        <p id="wind">Wind: ${data.current.wind_kph} km/h</p>
    `


}


































