import React, { useState, useEffect } from 'react';

function WeatherMap() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [location, setLocation] = useState(null); // برای ذخیره موقعیت
  const [error, setError] = useState(null); // برای نمایش خطاها

  // دریافت موقعیت جغرافیایی
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(handleGeolocationSuccess, handleGeolocationError);
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }, []);

  // موفقیت در دریافت موقعیت
  const handleGeolocationSuccess = (position) => {
    const { latitude, longitude } = position.coords;
    setLocation({ latitude, longitude });
    console.log("Your location:", latitude, longitude);
    fetchWeather(latitude, longitude);  // درخواست وضعیت هوا با مختصات
  };

  // خطا در دریافت موقعیت
  const handleGeolocationError = (error) => {
    console.error("Error getting geolocation:", error);
    alert("Unable to retrieve your location.");
  };

  // دریافت وضعیت هوا و پیش‌بینی از Open-Meteo
  const fetchWeather = async (lat, lon) => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset,weathercode&timezone=Asia/Tehran`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data && data.current_weather) {
        setData(data);
        setError(null);  // اگر موفق بود خطا رو پاک می‌کنیم
      } else {
        throw new Error('Error fetching weather data');
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      setError(error.message); // خطا رو در حالت error ذخیره می‌کنیم
      setData(null);  // اگر مشکلی پیش اومد، داده‌ها رو خالی می‌کنیم
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city); // درخواست وضعیت هوا برای شهر
  };

  // تبدیل کد وضعیت آب و هوا به متن
  const getWeatherDescription = (code) => {
    const descriptions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Cloudy",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      56: "Light freezing drizzle",
      57: "Dense freezing drizzle",
      61: "Light rain",
      63: "Moderate rain",
      65: "Heavy rain",
      66: "Light freezing rain",
      67: "Heavy freezing rain",
      71: "Light snow",
      73: "Moderate snow",
      75: "Heavy snow",
      77: "Snow grains",
      80: "Light rain showers",
      81: "Moderate rain showers",
      82: "Heavy rain showers",
      85: "Light snow showers",
      86: "Heavy snow showers",
      95: "Thunderstorm",
      96: "Thunderstorm with light hail",
      99: "Thunderstorm with heavy hail"
    };
    return descriptions[code] || "Unknown weather";
  };

  return (
    <section style={{ padding: '20px', borderTop: '1px solid #ccc' }}>
      <h3>🌤️ موقعیت و وضعیت هوا</h3>
      
      {/* فرم جستجوی شهر */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="نام شهر را وارد کنید..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: '8px', width: '250px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 12px' }}>جستجو</button>
      </form>

      {/* نمایش خطاها */}
      {error && <div style={{ color: 'red', marginTop: '20px' }}>خطا: {error}</div>}

      {/* نمایش وضعیت هوا */}
      {data && data.current_weather ? (
        <div style={{ marginTop: '20px' }}>
          <h4>موقعیت: {data.latitude}, {data.longitude}</h4>
          <p>🌡️ دمای فعلی: {data.current_weather.temperature}°C</p>
          <p>💨 سرعت باد: {data.current_weather.windspeed} km/h</p>
          <p>🌬️ جهت باد: {data.current_weather.winddirection}°</p>
          <p>🌤️ وضعیت آسمان: {getWeatherDescription(data.current_weather.weathercode)}</p>
        </div>
      ) : (
        <p>در حال بارگذاری اطلاعات وضعیت هوا...</p>
      )}

      {/* پیش‌بینی وضعیت هوا برای یک هفته آینده */}
      {data && data.daily ? (
        <div style={{ marginTop: '40px' }}>
          <h4>پیش‌بینی وضعیت هوا برای هفته آینده:</h4>
          <div style={{ display: 'flex', overflowX: 'scroll', gap: '10px' }}>
            {data.daily.time.map((time, index) => (
              <div key={index} style={{ 
                backgroundColor: '#f9f9f9', 
                border: '1px solid #ddd', 
                padding: '15px', 
                borderRadius: '8px', 
                minWidth: '200px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                flex: '0 0 auto'
              }}>
                <h5>{new Date(time).toLocaleDateString()}</h5>
                <p>🌡️ حداکثر دما: {data.daily.temperature_2m_max[index]}°C</p>
                <p>🌡️ حداقل دما: {data.daily.temperature_2m_min[index]}°C</p>
                <p>🌧️ بارش: {data.daily.precipitation_sum[index]} mm</p>
                <p>🌅 طلوع آفتاب: {new Date(data.daily.sunrise[index]).toLocaleTimeString()}</p>
                <p>🌇 غروب آفتاب: {new Date(data.daily.sunset[index]).toLocaleTimeString()}</p>
                <p>🌤️ وضعیت آسمان: {getWeatherDescription(data.daily.weathercode[index])}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>در حال بارگذاری پیش‌بینی وضعیت هوا...</p>
      )}

      {/* اگر موقعیت دریافت شد */}
      {location && (
        <div style={{ marginTop: '20px' }}>
          <h4>موقعیت شما</h4>
          <p>عرض جغرافیایی: {location.latitude}</p>
          <p>طول جغرافیایی: {location.longitude}</p>
        </div>
      )}
    </section>
  );
}

export default WeatherMap;
