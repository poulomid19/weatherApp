import React, { useState } from 'react'
import Card from './Card'

const Weather = () => {
    const [city,setCity] = useState("")
    const [weather,setWeather] = useState("")
    const [loading,setLoading] = useState(false)
    const changeHandler = (e)=>{
       setCity(e.target.value)
    }
    const api_key = "e1d243c7b63ea39d2fefe5e4f7b0518d"
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

    const clickHandler =async()=>{
        if(!city) return alert("city name required");
        setLoading(true)
        try {
            const res = await fetch (url)
      const data = await res.json()
      console.log(data)
      setWeather(data)
      setLoading(false)
        } catch (error) {
           alert("Error while fetching weather")
        }
    }
  return (
    <>
  <section className="text-gray-600 body-font">
  <div className="flex items-center justify-center min-h-screen bg-gray-100 text-center">
    <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
      <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">Weather App</h1>
    <div className="flex lg:w-2/3 w-full sm:flex-row flex-col mx-auto px-8 sm:space-x-4 sm:space-y-0 space-y-4 sm:px-0 items-end">
      <div className="relative grow w-full">
        <input type="text" id="full-name" name="full-name" className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-transparent focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" onChange={changeHandler} value={city} placeholder='Search the city name'/>
      </div>
    </div>
     <button className="text-white bg-amber-500 border-0 py-2 px-4 focus:outline-none hover:bg-indigo-600 rounded text-lg mt-2" onClick={clickHandler}>Search</button>
    {loading && <h1>Loading...</h1>}
      {weather && <Card value={weather}/>}
    </div>
  </div>
</section>
    </>
  )
}

export default Weather