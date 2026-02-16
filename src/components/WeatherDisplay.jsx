import "../WeatherDisplay.css";

const WeatherDisplay = ({city, temperature, weather}) => {
    console.log
    return (
        <div className="weather-display">
            <div className="city">{city}</div>
            <div className="weather-info">
                {weather} {temperature}
            </div>
        </div>
    );
};

export default WeatherDisplay;
