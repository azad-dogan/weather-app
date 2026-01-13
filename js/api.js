const APİ_KEY = "c72dd39ccd5066111c6fb29557271239"
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"



// şehir ismi ile arama
export const getWeatherData = async (city, units = "metric") => {

    const url = `${BASE_URL}?q=${city}&unitd=${units}&appid=${APİ_KEY}&lang=tr`

    const req = await fetch(url)

    const data = await req.json()

    console.log(data)
    return data
}



// kordinatlar ile arama harita üzerinden
export const getWeatherByCoords = async (lat, lon, units = "metric") => {

    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&unitd=${units}&appid=${APİ_KEY}&lang=tr`

    const req = await fetch(url)

    const data = await req.json()

    console.log(data)
    return data
}

export const getFlagUrl = (countryCode) => `https://flagcdn.com/108x81/${countryCode.toLowerCase()}.png`