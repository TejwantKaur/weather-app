import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    // const API_URL = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "cbf28ea371200cbb4d24cf85764ec402";

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let fetchURL = async () => { // get weather info
        // let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`); // taki temp di vals sayi aan

            let jsR = await response.json(); // jsonResponse
            console.log(jsR);

            let result = {
                city: city,
                temp: jsR.main.temp,
                min_temp : jsR.main.temp_min,
                max_temp : jsR.main.temp_max,
                humidity : jsR.main.humidity,
                feels : jsR.main.feels_like,

                weather : jsR.weather[0].description,
            };
            console.log(result);
            return result;
        } catch(err) {
            throw err;
        }
    }

    let handleTextField = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try{
            event.preventDefault();
            console.log(city);
            
            let newWeatherInfo = await fetchURL(); // fetching weather info;
            updateInfo(newWeatherInfo);

            setCity("");
        } catch (err) {
            setError(true);
        }
    }
    return (
        <div className='SearchBox'>
            <form action="" onSubmit={handleSubmit}>
                {/* textBox ; variant nu ni change ker skd apn :) */}
                <TextField id="city" label="City Name" required 
                    value={city} onChange={handleTextField} 
                    variant="outlined"/>
                    <br /><br />
                <Button variant="contained" type="submit"> Submit </Button>

                {error && <p style={{color:"red"}}> No Such Place Exists!</p>}
            </form>
        </div>
    )
}








