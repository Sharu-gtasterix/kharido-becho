import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SellProductScreen from '../screens/SellProductScreen';
import AddCarDetailsScreen from '../screens/AddCarDetailsScreen';
import SelectPhotoScreen from '../screens/SelectPhotoScreen';
import ConfirmDetailsScreen from '../screens/ConfirmDetailsScreen';
import AddLaptopScreen from '../screens/AddLaptopScreen';
import AddBikeScreen from '../screens/AddBikeScreen';
import AddMobileScreen from '../screens/AddMobileScreen';

export type SellProductStackParamList = {
  SellProduct: undefined;
  AddCarDetails: undefined;
  SelectPhoto: undefined;
  ConfirmDetails: undefined;
  AddLaptopScreen: undefined;
  AddBikeScreen: undefined;
  AddMobileScreen: undefined;
};
const Stack = createNativeStackNavigator<SellProductStackParamList>();
export default function SellProductStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SellProduct" component={SellProductScreen} />
      <Stack.Screen name="AddCarDetails" component={AddCarDetailsScreen} />
      <Stack.Screen name="SelectPhoto" component={SelectPhotoScreen} />
      <Stack.Screen name="ConfirmDetails" component={ConfirmDetailsScreen} />
      <Stack.Screen name="AddBikeScreen" component={AddBikeScreen} />
      <Stack.Screen name="AddMobileScreen" component={AddMobileScreen}/>
      <Stack.Screen name="AddLaptopScreen" component={AddLaptopScreen}/>

    </Stack.Navigator>
  );
}
