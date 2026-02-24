

import styles from './Weather.module.css';

function Weather({weatherData}:any){
 if(!weatherData) return null;

    return(
        <div className={styles.card}>
           <h1>{weatherData.main.temp}°C</h1>
           <h2>{weatherData.name}, {weatherData.sys.country}</h2>
           <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`} alt="Weather Icon" />
           <p>HUMIDITY: {weatherData.main.humidity}%</p>
           <div>
           <p>WIND: {weatherData.wind.speed}m/s, {weatherData.wind.deg}°
           </p>
           <p>SPEED: {weatherData.wind.speed}m/s</p>
           <p>DEGREE: {weatherData.wind.deg}°</p>
           </div>
           <p>LATITUDE: {weatherData.coord.lat}</p>
           <p>LONGITUDE: {weatherData.coord.lon}</p>
         
            {/* <img src='./weather-icon.webp' alt="Weather Icon" />  */}
        </div>
    )
}
export default Weather;