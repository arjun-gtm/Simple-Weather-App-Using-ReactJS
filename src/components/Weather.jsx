import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [cityname, setCityname] = useState("Kathmandu");
  const [weatherdata, setWeatherdata] = useState({});

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&units=metric&appid=2524ba85bdfa6ae3e0358fd65a1bf0f6`
        );
        setWeatherdata(response.data);
      } catch (error) {
        console.log("error", error);
      }
    };

    if (!cityname) alert("Enter the city name");

    fetchWeather()

  }, [cityname]);

  const iconUrl = weatherdata.weather
    ? `https://openweathermap.org/img/wn/${weatherdata.weather[0].icon}@2x.png`
    : "";

  return (
    <div className="bg-cyan-500/80 backdrop-blur-md w-1/3 h-[80%] flex flex-col px-10 py-10 rounded-3xl font-semibold text-xl gap-6 shadow-2xl border border-white/20">
      
      <div className="flex items-center gap-6">
        <input
          placeholder="Enter City Name"
          type="text"
          className="w-[80%] bg-fuchsia-100 outline-none border-0 px-5 py-3 text-black font-medium text-lg rounded-2xl"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Search
          size={48}
          strokeWidth={3}
          className="cursor-pointer hover:scale-110 transition-all text-white drop-shadow-md"
          onClick={() => setCityname(city)}
        />
      </div>

     
      <div className="bg-emerald-700/80 w-full h-full px-10 py-7 flex flex-col items-center justify-center rounded-3xl text-white shadow-xl border border-white/10">
        <h2 className="text-4xl font-bold tracking-wide">
          {weatherdata.name ?? "Loading..."}
        </h2>

        
        <div className="flex items-center mt-4">
          <p className="text-6xl font-bold">
            {weatherdata.main?.temp ?? "--"}
            <sup className="text-2xl mt-2">°C</sup>
          </p>
          {iconUrl && <img src={iconUrl} alt="weather icon" className="ml-4 w-20 h-20" />}
        </div>

        
        {weatherdata.main ? (
          <div className="mt-6 flex flex-col gap-2 text-lg">
            <p>Humidity: {weatherdata.main.humidity}%</p>
            <p>Pressure: {weatherdata.main.pressure} hPa</p>
            <p>Wind: {weatherdata.wind?.speed ?? 0} m/s</p>
            <p>Clouds: {weatherdata.clouds?.all ?? 0}%</p>
            <p>Weather: {weatherdata.weather[0]?.description ?? "-"}</p>
          </div>
        ) : (
          <p className="mt-6 text-lg">Search for a city to see details</p>
        )}
      </div>
    </div>
  );
};

export default Weather;
