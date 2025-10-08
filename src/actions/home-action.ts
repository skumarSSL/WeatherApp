import { WeatherApiKey } from '../env';
import { homeSetData } from '../reducers/home-reducer';

export const HomeSetData = (name: string, value: any) => (dispatch: any) => {
  dispatch(homeSetData({ name, value }));
};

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
              country: data[0]['country'] === 'IN' && 'INDIA',
            },
          }),
        );
      })
      .catch(err => {
        console.log(err);
        return Promise.reject();
      });
  };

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
          name: 'location_obj',
          value: {
            city: data.name,
            country: data.sys.country === 'IN' && 'INDIA',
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

        // dispatch(
        //   homeSetData({
        //     name: 'location_obj',
        //     value: {
        //       city: data.name,
        //       country: data.sys.country === 'IN' && 'INDIA',
        //     },
        //   }),
        // );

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
