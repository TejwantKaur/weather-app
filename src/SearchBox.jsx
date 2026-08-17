import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox(){
    // const API_URL = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "cbf28ea371200cbb4d24cf85764ec402";

    let [city, setCity] = useState("");

    let fetchURL = async () => {
        // let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`); // taki temp di vals sayi aan

        let jsR = await response.json(); // jsonResponse
        console.log(jsR);

        let result = {
            temp: jsR.main.temp,
            min_temp : jsR.main.temp_min,
            max_temp : jsR.main.temp_max,
            humidity : jsR.main.humidity,
            feels : jsR.main.feels_like,

            weather : jsR.weather[0].description,
        };
        console.log(result);
    }

    let handleTextField = (event) => {
        setCity(event.target.value);
    }
    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(city);
        
        fetchURL(); // fetching weather info;

        setCity("");
    }
    return (
        <div className='SearchBox'>
            <h3>Search box For Weather</h3>
            <form action="" onSubmit={handleSubmit}>
                {/* textBox ; variant nu ni change ker skd apn :) */}
                <TextField id="city" label="City Name" required 
                    value={city} onChange={handleTextField} 
                    variant="outlined"/>
                    <br /><br />
                <Button variant="contained" type="submit"> Submit </Button>
            </form>
        </div>
    )
}