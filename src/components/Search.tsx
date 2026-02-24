import { FcSearch } from "react-icons/fc";

import styles from './Search.module.css';


function Search({ city, setCity, fetchWeather }: { city: string; setCity: (value: string) => void; fetchWeather: () => void }) {
    return (
        <>
        {/* <div className={styles.app}>Weather App</div> */}
        <div className={styles.searchContainer}>
            
            <div className={styles.searchInputDiv}>
                
            <input className={styles.searchInput} type="text" placeholder="Enter city name" id='city' value={city} onChange={(e) => setCity(e.target.value)} />
            </div>
            <button className={styles.searchButton} onClick={fetchWeather}><FcSearch /></button>
        </div>
        </>
    )
}

export default Search