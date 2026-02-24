import { useState } from 'react';
import Search from './components/Search'
import Weather from './components/Weather'
import styles from './App.module.css'

function App() {
  const [city, setCity] = useState('');
  const API_KEY = import.meta.env.VITE_API_KEY;
  const fetchWeather = () => {
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => setWeatherData(data))
      .catch(err => console.error(err));
  }
  const [weatherData, setWeatherData] = useState<any | null>(null);
  console.log(weatherData);
  
  return (
    <div className={styles.app}>
      {/* wrapping container gives the app a max-width and padding so content
          scales on small screens */}
      <Search
        city={city}
        setCity={setCity}
        fetchWeather={fetchWeather}
      />
      <Weather weatherData={weatherData} />
    </div>
  )
}

export default App 