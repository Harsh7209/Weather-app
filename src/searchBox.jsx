import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";

export default function SerachBox({updateInfo}) {
    let [city,setCity] = useState("");
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "d9f9490f9459aca87addac0313616e48"
    
    let getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        
        let result = {
            city : city,
            temp: jsonResponse.main.temp,
            tempMin : jsonResponse.main.temp_min,
            tempMax : jsonResponse.main.temp_max,
            Humidity : jsonResponse.main.humidity,
            FeelsLike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,

        };
        console.log(result);
        return result;
    };

    

let handleChange =   (event) =>{
    setCity(event.target.value);
};  
let handleSubmit= async (event) =>{
    event.preventDefault();
    console.log(city);
    setCity("");
    getWeatherInfo();
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
};

    return(
        <div className = "searchBox">
          
            <form onSubmit = {handleSubmit}>
                <TextField id="city" label="Enter City Name" variant="outlined" required  value-={city} onChange={handleChange} />
            <br>
            </br>
            <br></br>
                <Button variant="contained" type = "submit" style = {{marginBottom:"20px"}} >Search</Button>
                   
            </form>
        </div>
    );
}