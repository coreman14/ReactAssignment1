import { useState, useEffect } from 'react'
import './WeatherDisplay.css'
import WeatherDisplay from './components/WeatherDisplay'

function App() {
  const [searchState, setSearchState] = useState('')
  const [weatherInfo, setWeatherInfo] = useState([])
  useEffect(() => {
    fetch('./locations.json')
      .then(response => response.json())
      .then(data => setWeatherInfo(data));
  }, []);

  const filteredWeatherInfo = weatherInfo.filter((x) => searchState == "" || x.city.toLocaleLowerCase().includes(searchState.toLocaleLowerCase()))

  return (
    <div style={{display: "flex", alignItems: "center", flexDirection: "column"}}>
    <h1>Weather Display</h1>
    <div style={{width: "80%", height: "80%"}}>
      <div style={{display: "flex", alignItems: "center"}}><label htmlFor='search'>Search for a city...</label>
      <input id='search' name='search' className='search-input' onChange={(e) => setSearchState(e.target.value)} placeholder='Chicago...'/>
      </div>
      <div style={{ display: "flex", justifyItems: "center", flexDirection: "column"}}>
        {filteredWeatherInfo.map((x, i) => <WeatherDisplay city={x.city} temperature={x.temperature} weather={x.weather} key={i}></WeatherDisplay> )}
      </div>
    </div>
    </div>
  )
}

export default App
