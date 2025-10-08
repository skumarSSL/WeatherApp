import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface HomeState {
  [key: string]: any;
}

const CredentialInitialState: HomeState = {
  is_location_access: false,
  location_state: '',
  weather_data: {},
  temperature: {},
  location_obj: {},
  forecast_list: [],
};

export const HomeReducer = createSlice({
  name: 'home',
  initialState: CredentialInitialState,
  reducers: {
    homeSetData: (
      state,
      action: PayloadAction<{ name: string; value: any }>,
    ) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state[action.payload.name] = action.payload.value;
      console.log(action.payload.name, state);
    },
  },
});

// Action creators are generated for each case reducer function
export const { homeSetData } = HomeReducer.actions;

export default HomeReducer.reducer;
