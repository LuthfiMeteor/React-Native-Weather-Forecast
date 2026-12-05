export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

interface GeocodingResult {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

interface CurrentWeatherResponse {
  current_weather?: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
}

/**
 * Mengambil data cuaca terkini berdasarkan nama kota menggunakan Open-Meteo API.
 */
export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  const trimmedCity = cityName.trim();
  if (!trimmedCity) {
    throw new Error('Nama kota tidak boleh kosong.');
  }

  // 1. Cari koordinat kota
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedCity)}&count=1&language=id&format=json`
  );
  if (!geoRes.ok) {
    throw new Error('Gagal mencari kota.');
  }
  const geoData: GeocodingResponse = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Kota tidak ditemukan.');
  }
  const location = geoData.results[0];

  // 2. Ambil cuaca terkini
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
  );
  if (!weatherRes.ok) {
    throw new Error('Gagal memuat data cuaca.');
  }
  const weatherData: CurrentWeatherResponse = await weatherRes.json();

  if (!weatherData.current_weather) {
    throw new Error('Data cuaca tidak tersedia.');
  }

  return {
    city: location.name,
    country: location.country || '',
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
  };
};
