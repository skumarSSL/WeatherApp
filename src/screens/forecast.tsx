import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Image, FlatList } from 'react-native';
import { HomeGetForecastList } from '../actions/home-action';
import { connect } from 'react-redux';

const ForecastScreen = (props: any) => {
  return (
    <View style={{ flex: 1, padding: 20, marginTop: 20, width: '90%' }}>
      {/* <Button
        title="Get 5 day forecast"
        onPress={() => props.Home_Get_Forecast_List(props.location_obj.city)}
      /> */}
      <FlatList
        data={props.forecast_list}
        keyExtractor={item => item.date}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 12,
              borderBottomWidth: 1,
              borderColor: '#eee',
            }}
          >
            <Text style={{ fontWeight: '600' }}>
              {new Date(item.date).toDateString()}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{
                  uri: `https://openweathermap.org/img/wn/${item.icon}@2x.png`,
                }}
                style={{ width: 40, height: 40 }}
              />
              <Text style={{ fontSize: 16, marginLeft: 8 }}>
                {item.temp.toFixed(1)} °C - {item.weather}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const mapStateToProps = (store: any) => ({
  location_obj: store.home_store.location_obj,
  forecast_list: store.home_store.forecast_list,
});

const mapDispatchToProps = (dispatch: any) => ({
  Home_Get_Forecast_List: (city: string) => dispatch(HomeGetForecastList(city)),
});
export default connect(mapStateToProps, mapDispatchToProps)(ForecastScreen);
