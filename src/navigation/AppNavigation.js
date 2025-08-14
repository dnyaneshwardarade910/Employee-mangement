// AppNavigation.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import InitialStackGroup from './InitialStackGroup';
import navigationService from '../utils/services/navigationService';

const AppNavigation = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
        <NavigationContainer
          ref={ref => navigationService.setTopLevelNavigator(ref)}>
          <InitialStackGroup />
        </NavigationContainer>
        {/* <FlashMessage position="center" /> */}
    </GestureHandlerRootView>
  );
};

export default AppNavigation;
