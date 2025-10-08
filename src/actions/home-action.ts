import { WeatherApiKey } from '../env';
import { homeSetData } from '../reducers/home-reducer';


/**
 * @description  function to set all data on home page
 * @returns
 */
export const HomeSetData = (name: string, value: any) => (dispatch: any) => {
  dispatch(homeSetData({ name, value }));
};

/**
 * @description  function to get state, city and country
 * @returns
 */
export const HomeGetLocationValue =
  (lat?: string, lon?: string) => (dispatch: any, getState: any) => {
    let { location } = getState().home_store;
    console.log('weatherApikey', WeatherApiKey);
    return fetch(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${
        lat ?? location.coords.latitude
      }&lon=${lon ?? location.coords.longitude}&limit=1&appid=${WeatherApiKey}`,
      { method: 'GET' },
    )
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        console.log('city_state', data[0]);
        dispatch(
          homeSetData({ name: 'location_state', value: data[0]['state'] }),
        );
        dispatch(
          homeSetData({
            name: 'location_obj',
            value: {
              city: data[0]['name'],
              country:
                data[0]['country'] === 'IN' ? 'INDIA' : data[0]['country'],
            },
          }),
        );
        dispatch(HomeGetForecastList(data[0]['name']));
      })
      .catch(err => {
        console.log(err);
        return Promise.reject();
      });
  };

/**
 * @description  function to  get temperture and weather condition
 * @returns
 */
export const HomeGetTemperature = () => (dispatch: any, getState: any) => {
  let { location } = getState().home_store;
  console.log('weatherApikey', WeatherApiKey);
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${location.coords.latitude}&lon=${location.coords.longitude}&appid=${WeatherApiKey}&units=metric`,
    { method: 'GET' },
  )
    .then(res => (res.ok ? res.json() : Promise.reject()))
    .then(data => {
      console.log('temperature', data);
      dispatch(
        homeSetData({
          name: 'temperature',
          value: {
            current_temp: data.main.temp,
            temp_max: data.main.temp_max,
            temp_min: data.main.temp_min,
            weather: data.weather[0]['main'],
          },
        }),
      );

      dispatch(
        homeSetData({
          name: 'weather_data',
          value: {
            humidity: data.main.humidity,
            timezone: data.timezone,
            wind_speed: data.wind.speed,
          },
        }),
      );
    })
    .catch(err => {
      console.log(err);
      return Promise.reject();
    });
};

/**
 * @description  function to get weather condition acc. to different city searching
 * @returns
 */
export const HomeGetCityWeather =
  (city_name: string) => (dispatch: any, getState: any) => {
    let { location } = getState().home_store;
    console.log('weatherApikey', WeatherApiKey);
    return fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&units=metric&appid=${WeatherApiKey}`,
      { method: 'GET' },
    )
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        console.log('city_data', data);
        dispatch(
          homeSetData({
            name: 'temperature',
            value: {
              current_temp: data.main.temp,
              temp_max: data.main.temp_max,
              temp_min: data.main.temp_min,
              weather: data.weather[0]['main'],
            },
          }),
        );

        dispatch(
          homeSetData({
            name: 'weather_data',
            value: {
              humidity: data.main.humidity,
              timezone: data.timezone,
              wind_speed: data.wind.speed,
            },
          }),
        );

        dispatch(HomeGetLocationValue(data.coord.lat, data.coord.lon));
      })
      .catch(err => {
        console.log(err);
        return Promise.reject();
      });
  };

// Getting 5 day forecast

export const HomeGetForecastList =
  (city: string) => (dispatch: any, getState: any) => {
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${WeatherApiKey}`,
      { method: 'GET' },
    )
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        console.log('forecast', data);
        const forecast_list = [];
        for (let i = 0; i < data.list.length; i++) {
          let len = forecast_list.length;
          if (len == 5) break;
          const date = data.list[i]['dt_txt'].split(' ')[0];

          if (len > 1 && date == forecast_list[len - 1]['date']) continue;

          const icon = data.list[i]['weather'][0]['icon'];
          const weather = data.list[i]['weather'][0]['main'];
          const temp = data.list[i]['main']['temp'];

          forecast_list.push({ date, temp, weather, icon });
        }

        dispatch(homeSetData({ name: 'forecast_list', value: forecast_list }));
      })
      .catch(err => {
        console.log(err);
      });
  };
