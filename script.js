const cities = [
    {name:"Delhi", lat:28.6139, lon:77.2090},
    {name:"London", lat:51.5072, lon:-0.1276},
    {name:"Tokyo", lat:35.6762, lon:139.6503}
];

function weatherEmoji(code){

    if(code === 0) return "☀️ Clear";
    if(code <= 3) return "⛅ Partly Cloudy";
    if(code <= 48) return "☁️ Cloudy";
    if(code <= 67) return "🌧 Rain";
    if(code <= 77) return "❄️ Snow";
    if(code <= 99) return "⛈ Storm";

    return "🌡 Weather";
}

function createCard(city,temp,condition){

    const card = document.createElement("div");
    card.className="card";

    card.innerHTML = `
        <h2>${city}</h2>
        <div class="emoji">${condition.split(" ")[0]}</div>
        <div class="temp">${temp}°C</div>
        <p>${condition}</p>
    `;

    document.getElementById("weather").appendChild(card);
}

async function getWeather(){

    try{

        const requests = cities.map(city =>
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
            .then(res => res.json())
        );

        const results = await Promise.all(requests);

        document.getElementById("loader").style.display="none";

        results.forEach((data,index)=>{

            const temp = data.current_weather.temperature;
            const code = data.current_weather.weathercode;

            const condition = weatherEmoji(code);

            createCard(cities[index].name,temp,condition);

        });

    }

    catch(error){

        document.getElementById("loader").style.display="none";
        document.getElementById("error").textContent="Failed to load weather data.";

    }

}

getWeather();