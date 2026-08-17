import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';


export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city : "WonderLand",
        feels_like : 39.96,
        humidity : 66,
        max_temp : 32.96,
        min_temp : 32.05,
        temp : 32.96,
        weather : "light rain",
    });

    let updateInfo = (newWeatherInfo) => {
        setWeatherInfo(newWeatherInfo);
    };

    return (
        <div>
            <h1 style={{ textAlign: "center" }}>Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            
            <br /> <br /> <hr />
            
            <InfoBox info={weatherInfo}/>
        </div>
    )
}