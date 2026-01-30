let input = document.getElementById("display");
let button = document.getElementById("searchbox");
let weatherBox = document.getElementById("weatherBox");

let apiKey = `75b9bda0c9addfb0284ea3b5081b454a`;

button.addEventListener("click", function () {
    let city = input.value;

    if (city === "") {
        weatherBox.innerHTML = "Please enter city name";
        return;
    }
// let apikey = `75b9bda0c9addfb0284ea3b5081b454a`;
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod === "404") {
                weatherBox.innerHTML = "City not found ❌";
                return;
            }
weatherapp.style.display = "none";
    weatherBox.style.display = "block";
 
            weatherBox.innerHTML = `
                <h3>${data.name}</h3>
                <p>🌡️ Temp: ${data.main.temp} °C</p>
                <p>☁️ Weather: ${data.weather[0].main}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌬️ Wind: ${data.wind.speed} km/h</p>
            `;
        })
        .catch(error => {
            weatherBox.innerHTML = "Network error";
        });
});

