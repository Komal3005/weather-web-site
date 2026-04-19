import React, { useState,useRef } from 'react'
import'./Weather.css'
import searchIcon from '../assets/search1.png'
import clearIcon from '../assets/sun1.png'
import cloudIcon from '../assets/cloud1.png'
import drizzleIcon from '../assets/drizzle1.png'
import rainIcon from '../assets/rain1.png'
import snopwIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'
import humidityIcon from '../assets/humidity1.png'
const Weather = () => {
 const inputref =useRef()
  const [WeatherData,setWeatherData]=useState(false);  
 const allicons={
  "01d": clearIcon,
  "01n": clearIcon,
  "02d": cloudIcon,
  "02n": cloudIcon,
  "03d": cloudIcon,
  "03n": cloudIcon,
  "04d": drizzleIcon,
  "04n": drizzleIcon,
  "09d": rainIcon,
  "09n": rainIcon,
  "10d": rainIcon,   
  "10n": rainIcon,
  "13n": snopwIcon,
  "13d": snopwIcon,

}
const search= async(city)=>{
  if(city===""){
    alert("Please enter a city  name");
 return;}
  try{
   const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

   console.log("USING KEY:", import.meta.env.VITE_APP_ID);  // debug


   const response=await fetch (url);
   const data=await response.json();
  
if(!response.ok) {
  alert(data.message);
  return;
}
   console.log("DATA:",data);
   const icon = allicons[data.weather[0].icon] || clearIcon;
   setWeatherData({
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    temperature:Math.floor(data.main.temp),
    location: data.name,
    icon: icon
   })
  }
  catch(error){
  setWeatherData(false);
  console.error("Error in fetching weather data");
  }
}


  return (
    <div className='weather'>
        <div className="search-bar">
        <input  ref ={inputref}type="text" placeholder='search'/>
        <img src={searchIcon} alt="" onClick={()=>search(inputref.current.value)} className="search-icon"/>
        </div>
        {WeatherData?<>
         <div>
        <img src={WeatherData.icon} alt="" className="weather-icon"/>
        <p className='temperature'>{WeatherData.temperature}°C</p>
        <p className='location'>{WeatherData.location}</p></div>
        <div className="weather-data">
          <div className="col">
            <img src={humidityIcon} alt="" className="humidity-img" />
            <div>
              <p>{WeatherData.humidity} %</p>
              <span>Humidity</span>
            </div></div>
            <div className="col">
            <img src={windIcon} alt="" className="wind-img" />
            <div>
              <p>{WeatherData.windSpeed} km/h</p>
              <span>Wind Speed</span>
            </div>
          </div>
        </div>
        </>:<>
        
        </>}
        
    </div>
  )
}

export default Weather
