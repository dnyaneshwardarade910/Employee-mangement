// navigation/TabGroup.js
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import HomeFooter from '../components/footers/HomeFooter';
import HomeScreen from '../screens/HomeScreen';
import EmployeeScreen from '../screens/employee-screens/EmployeeScreen';
import HistoryScreen from '../screens/history-screen/HistoryScreen';
const Tab = createBottomTabNavigator();

export default function TabGroup() {
  return (
    <Tab.Navigator
      initialRouteName="HomeScreen"
      tabBar={props => <HomeFooter {...props} />}
      screenOptions={{headerShown: false}}>
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      <Tab.Screen name="EmployeeScreen" component={EmployeeScreen} />
      <Tab.Screen name="HistoryScreen" component={HistoryScreen} />
    </Tab.Navigator>
  );
}
