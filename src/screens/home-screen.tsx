import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Image,
  InteractionManager,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  HomeGetCityWeather,
  HomeGetLocationValue,
  HomeGetTemperature,
  HomeSetData,
} from '../actions/home-action';
import { connect } from 'react-redux';
import Geolocation from '@react-native-community/geolocation';
import ForecastScreen from './forecast';

// import SearchImg from '../assets/images/search.png';

const styles = StyleSheet.create({
  input: {
    height: 40,
    width: '80%',
    margin: 12,
    alignSelf: 'center',
    padding: 10,
    borderRadius: 10,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
  },
  tinyLogo: {
    width: 30,
    height: 30,
    padding: 10,
  },
  weather: {
    height: '25%',
    width: '90%',
    alignSelf: 'center',
    borderRadius: 10,
    padding: 10,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    flexDirection: 'column',
  },
  weatherLogo: {
    width: 70,
    height: 70,
  },
  tempText: {
    fontSize: 26,
  },
});

const HomeScreen = (props: any) => {
  const [loader, setLoader] = useState(false);
  const [city_name, setCityName] = useState('');
  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      requestLocationPermission();
    });
  }, []);

  useEffect(() => {
    if (props.is_location_access) {
      console.log('geolocation');
      Geolocation.getCurrentPosition(
        position => {
          console.log('position', position);
          props.Home_Set_Data('location', position);
          refreshData();
          setCityName(props.weather_data?.city ?? '');
        },
        error => {
          console.error(error);
        },
        { enableHighAccuracy: false, timeout: 5000, maximumAge: 10000 },
      );
    }
  }, [props.is_location_access]);

  const refreshData = () => {
    setLoader(true);
    Geolocation.getCurrentPosition(
      position => {
        console.log('position', position);
        props.Home_Set_Data('location', position);
        Promise.all([
          props.Home_Get_Temperature(),
          props.Home_Get_Location_Value(),
        ]).then(values => {
          setLoader(false);
        });
        setCityName(props.weather_data?.city ?? '');
      },
      error => {
        console.error(error);
      },
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 10000 },
    );
  };

  const requestLocationPermission = async () => {
    if (!props.is_location_access && Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'Weather App wants to access your location',
          buttonPositive: 'OK',
        },
      );

      props.Home_Set_Data(
        'is_location_access',
        granted === PermissionsAndroid.RESULTS.GRANTED,
      );
    }
  };

  const searchCityWeather = () => {
    setLoader(true);
    props
      .Home_Get_City_Weather(city_name)
      .then(() => {
        setLoader(false);
      })
      .catch(() => {
        setLoader(false);
      });
  };

  // console.log('location_obj', props.location_obj);

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <View style={{ position: 'relative' }}>
        <TextInput
          style={styles.input}
          onChangeText={text => setCityName(text)}
          value={city_name}
        />
        <Pressable
          style={{
            position: 'absolute',
            top: 15,
            right: 45,
          }}
          onPress={searchCityWeather}
        >
          <Image
            style={styles.tinyLogo}
            source={require('../assets/images/search.png')}
          />
        </Pressable>
      </View>
      {!loader && (
        <View style={{ position: 'absolute', top: 80, right: 30, zIndex: 10 }}>
          <Pressable onPress={refreshData}>
            <Image
              style={{
                width: 30,
                height: 30,
              }}
              source={require('../assets/images/refresh-button.png')}
            />
          </Pressable>
        </View>
      )}
      {Object.keys(props.temperature).length > 0 && !loader ? (
        <View style={styles.weather}>
          <View
            style={{
              flex: 1,
              position: 'relative',
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            <View>
              {props.temperature.weather == 'Clear' ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/sun.png')}
                />
              ) : ['Drizzle', 'Rain'].includes(props.temperature.weather) ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/rainy.png')}
                />
              ) : props.temperature.weather === 'Thunderstorm' ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/thunderstorm.png')}
                />
              ) : props.temperature.weather === 'Fog' ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/foggy.png')}
                />
              ) : props.temperature.weather === 'Snow' ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/snowy.png')}
                />
              ) : props.temperature.weather === 'Clouds' ? (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/cloudy.png')}
                />
              ) : (
                <Image
                  style={styles.weatherLogo}
                  source={require('../assets/images/cloud.png')}
                />
              )}
            </View>
            <View
              style={{
                marginTop: 20,
              }}
            >
              <View>
                <Text style={styles.tempText}>
                  {props.temperature.current_temp} °C
                </Text>
              </View>
              {Object.keys(props.location_obj).length > 0 && (
                <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}
                >
                  <Text>
                    <Image
                      style={{ width: 20, height: 25 }}
                      source={require('../assets/images/location.png')}
                    />
                  </Text>
                  <Text>
                    {props.location_obj.city}, {props.location_state},{' '}
                    <Text style={{ fontWeight: 300 }}>
                      {' '}
                      {props.location_obj.country}
                    </Text>
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View
            style={{
              flex: 1,
              width: '100%',
              marginTop: 20,
              flexDirection: 'row',
              marginHorizontal: 5,
              paddingHorizontal: 10,
              justifyContent: 'space-between',
            }}
          >
            <View>
              <Text style={{ fontWeight: '600' }}>Max</Text>
              <Text>{props.temperature.temp_max} °C</Text>
            </View>
            <Text
              style={{
                height: 50,
                borderLeftWidth: 1.5,
                borderLeftColor: '#95afc0',
              }}
            ></Text>
            <View>
              <Text style={{ fontWeight: '600' }}>Max</Text>
              <Text>{props.temperature.temp_min} °C</Text>
            </View>
            {Object.keys(props.weather_data).length > 0 && (
              <Text
                style={{
                  height: 50,
                  borderLeftWidth: 1,
                  borderLeftColor: '#95afc0',
                }}
              ></Text>
            )}
            {Object.keys(props.weather_data).length > 0 && (
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}
                >
                  <Text>
                    <Image
                      style={{ width: 20, height: 25 }}
                      source={require('../assets/images/water.png')}
                    />{' '}
                  </Text>
                  <Text>{props.weather_data.humidity} %</Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}
                >
                  <Text>
                    <Image
                      style={{ width: 20, height: 25 }}
                      source={require('../assets/images/humid.png')}
                    />
                  </Text>
                  <Text> {props.weather_data.wind_speed} m/s</Text>
                </View>
              </View>
            )}
          </View>
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignContent: 'center',
          }}
        >
          <Text>Loading ....</Text>
        </View>
      )}
      <ForecastScreen />
    </View>
  );
};

const mapStateToProps = (store: any) => ({
  temperature: store.home_store.temperature,
  weather_data: store.home_store.weather_data,
  location_obj: store.home_store.location_obj,
  location_state: store.home_store.location_state,
  is_location_access: store.home_store.is_location_access,
});

const mapDispatchToProps = (dispatch: any) => ({
  Home_Set_Data: (name: string, value: any) =>
    dispatch(HomeSetData(name, value)),
  Home_Get_Temperature: () => dispatch(HomeGetTemperature()),
  Home_Get_City_Weather: (city: string) => dispatch(HomeGetCityWeather(city)),
  Home_Get_Location_Value: () => dispatch(HomeGetLocationValue()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);
