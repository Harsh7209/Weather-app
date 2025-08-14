import InfoBox from "./InfoBox.jsx";
import SearchBox from "./searchBox.jsx";
import {useState} from "react";
export default function WeatherApp() {
const[WeatherInfo,setWeatherInfo] = useState({
    city: "WonderLand",
    feelsLike : 24.84,
    temp : 25.05,
    tempMin : 25.05,
    tempMax : 25.05,
    humidity : 47,
    weather : "haze",
});

let updateInfo = (newInfo) =>{
    setWeatherInfo(newInfo);
};

    return(
        <div>
            <h2>Weather App</h2>
            <SearchBox updateInfo = {updateInfo} />
            <InfoBox info = {WeatherInfo} />
        </div>
    );
};