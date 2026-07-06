// ==========================================
// API CONFIGURATION
// ==========================================
const WEATHER_API_KEY = 'cc0e8b08a371ec16142899a7cb347beb';
const MOVIE_API_KEY = '8bbc1f7b';
// ==========================================
// DOM ELEMENTS
// ==========================================
const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');

const movieForm = document.getElementById('movie-form');
const movieInput = document.getElementById('movie-input');
const movieResult = document.getElementById('movie-result');

const showLoader = (element) => {
    element.innerHTML = `<div class="loader"></div>`;
};

// ==========================================
// WEATHER APP LOGIC
// ==========================================
const fetchWeather = async (city) => {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);
        
        if (response.status === 401) throw new Error("Invalid API key. Please check your OpenWeatherMap credentials.");
        if (!response.ok) throw new Error(`Could not find weather for "${city}".`);

        const data = await response.json();
        
        const { name } = data;
        const { temp, humidity } = data.main;
        const { speed } = data.wind;
        const { description, icon } = data.weather[0];

        weatherResult.innerHTML = `
            <h3 style="font-size: 1.8rem; font-weight: 500; margin-bottom: 0.2rem;">${name}</h3>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon" style="filter: drop-shadow(0px 4px 6px rgba(0,0,0,0.3)); margin: -10px 0;">
            <p style="text-transform: capitalize; font-weight: 400; font-size: 1.1rem; color: #93c5fd;">${description}</p>
            
            <div class="weather-stats">
                <span class="stat-badge">🌡️ ${Math.round(temp)}°C</span>
                <span class="stat-badge">💧 ${humidity}%</span>
                <span class="stat-badge">💨 ${speed} m/s</span>
            </div>
        `;
    } catch (error) {
        weatherResult.innerHTML = `<div class="error-msg">⚠️ ${error.message}</div>`;
    }
};

weatherForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        showLoader(weatherResult);
        fetchWeather(city);
    }
});

// ==========================================
// MOVIE SEARCH APP LOGIC
// ==========================================
const fetchMovie = async (title) => {
    try {
        const response = await fetch(`https://www.omdbapi.com/?t=${title}&apikey=${MOVIE_API_KEY}`);
        const data = await response.json();

        if (data.Response === "False") {
            throw new Error(data.Error || "Movie not found.");
        }

        const { Title, Year, Released, imdbRating, Poster, Plot, Genre } = data;

        movieResult.innerHTML = `
            <h3 style="font-size: 1.5rem; font-weight: 500; line-height: 1.2;">${Title} <br><span style="color: #94a3b8; font-size: 1rem; font-weight: 300;">(${Year})</span></h3>
            <p style="font-size: 0.85rem; color: #93c5fd; margin-top: 0.5rem; margin-bottom: 0.5rem;">${Genre}</p>
            
            ${Poster !== "N/A" ? `<img src="${Poster}" alt="${Title} poster" class="movie-poster">` : '<div style="padding: 2rem; background: rgba(255,255,255,0.05); margin: 1rem 0; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">No Poster Available</div>'}
            
            <div class="weather-stats">
                <span class="stat-badge">⭐ ${imdbRating} / 10</span>
                <span class="stat-badge">📅 ${Released}</span>
            </div>
            
            <div class="movie-details">
                <p><strong>Plot:</strong> ${Plot}</p>
            </div>
        `;
    } catch (error) {
        movieResult.innerHTML = `<div class="error-msg">⚠️ ${error.message}</div>`;
    }
};

movieForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = movieInput.value.trim();
    if (title) {
        showLoader(movieResult);
        fetchMovie(title);
    }
});