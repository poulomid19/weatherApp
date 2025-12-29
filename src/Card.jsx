import React from 'react'
import Weather from './Weather'

const Card = ({value}) => {
  return (
    <>
      <section>
      <div className="bg-white text-center max-w-sm w-full">
        <img
          className="w-32 h-32 mx-auto mb-6 object-cover object-center"
          alt={value.weather[0].description}
          src={`https://openweathermap.org/img/wn/${value.weather[0].icon}@4x.png`}
        />
        <h1 className="title-font text-4xl font-semibold text-gray-900 mb-2">
          {(value.main.temp - 273.15).toFixed(2)}°C
        </h1>
        <h2 className="text-2xl font-medium text-gray-800 mb-2">
          {value.name}
        </h2>
        <p className="text-xl capitalize text-gray-600 mb-4">
          {value.weather[0].main}
        </p>
        <div className="flex justify-center gap-6 text-gray-700">
          <p>💧 {value.main.humidity}%</p>
          <p>🌬️ {value.wind.speed} m/s</p>
        </div>
      </div>
    </section>

    </>
  )
}

export default Card