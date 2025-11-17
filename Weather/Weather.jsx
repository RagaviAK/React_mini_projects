import React, { useState, useEffect } from 'react'
import './Weather.css'
import SearchIcon from '../src/assets/search.png'
import ClearIcon from '../src/assets/clear.png'
import DrizzleIcon from '../src/assets/drizzle.png'
import RainIcon from '../src/assets/rainy.png'
import HumidIcon from '../src/assets/humid.png'
import CloudyIcon from '../src/assets/cloudy.png'
import SnowIcon from '../src/assets/snow.png'
import SunnyIcon from '../src/assets/sunny.png'
import WindIcon from '../src/assets/wind.png'

const WeatherContainer = ({temp,lat,lang,wind,place,country,humidity,icon}) => {
    return (
        <div className='weather-container'>
            <div className='weather-icon'>
                <img src={icon} alt="Icon" />
            </div>
            <div className='attributes'>
                <h3 className='temp'>°{temp}C</h3>
                <h3 className='place'>{place}</h3>
                <h3 className='country'>{country}</h3>

            </div>
            <div className='lang-lat'>
                <div className='lat'>
                    <p>latitude</p>
                    <span>{lat}</span>
                </div>
                <div className='lang'>
                    <p>longitude</p>
                    <span>{lang}</span>
                </div>
            </div>
            <div className='hum-wind'>
                <div className='humidty'>
                    <img src={HumidIcon} alt="icon" />
                    <span>{humidity} %</span>
                    <h2>Humidity</h2>
                </div>
                <div className='windspeed'>
                    <img src={WindIcon} alt="icon" />
                    <span>{wind} km/h</span>
                    <h2>Wind Speed</h2>
                </div>
            </div>
        </div>
    )
}

function Weather() {
    const [text,setText]=useState('')
    const [temp,setTemp]=useState(0)
    const [place,setPlace]=useState(null)
    const [country,setCountry]=useState(null)
    const [lat,setLat]=useState(0)
    const [lang,setLang]=useState(0)
    const [humidity,setHumidity]=useState(0)
    const [wind,setWind]=useState(0)
    const [icon,setIcon]=useState(SunnyIcon)
    const [citynotfound,setCitynotfound] = useState(false)
    const [loading,setLoading] = useState(false)

    
    useEffect(()=>{
        search('chennai');
    },[])

    const search = async (city=text) => {
        setLoading(true)
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5c287808a9d8127c9454ec21d77638d2&units=metric`);
        const data = await res.json()
        console.log(data)
         if(data.cod=="404"){
            setCitynotfound(true);
            return;
        }
        setCitynotfound(false)
        setTemp(data.main.temp)
        setCountry(data.sys.country)
        setPlace(data.name)
        setHumidity(data.main.humidity)
        setLang(data.coord.lon)
        setLat(data.coord.lat)
        setWind(data.wind.speed)
       
        const wether=data.weather[0].main
        switch (wether) {
    case 'Clouds':
        setIcon(CloudyIcon);
        break;
    case 'Rain':
        setIcon(RainIcon);
        break;
    case 'Clear':
        setIcon(ClearIcon);
        break;
    case 'Drizzle':
        setIcon(DrizzleIcon);
        break;
    case 'Snow':
        setIcon(SnowIcon);
        break;
    default:
        setIcon(SunnyIcon);
        }
        setLoading(false)

    }

    const handleSearch = (e) => {
        if (e.key=='Enter'){
        search();
        }

    }
    const textsearch=(e)=>{
        setText(e.target.value)
    }
    return (
        <div className='container'>
            <div className='search-bar'>
                <input
                    placeholder='Search for a City...'
                    onChange={textsearch}
                    value={text}
                    onKeyDown={handleSearch}

                />
                <img src={SearchIcon} alt="icon" onClick={()=>search()} />
            </div>
            {!citynotfound && !loading&& <WeatherContainer  temp={temp} place={place} icon={icon} country={country} lat={lat} lang={lang} humidity={humidity} wind={wind}/>}
            {citynotfound &&<div className='loading'>City Not Found</div>}
            {loading && <div className='loading'>Loading...</div>}
        </div>
    )
};
export default Weather;