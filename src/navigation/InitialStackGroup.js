import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabGroup from './TabGroup';
import HomeFooter from '../components/footers/HomeFooter';
import NotificationScreeen from '../screens/notification-screen/NotificationScreeen';
import HistoryScreen from '../screens/history-screen/HistoryScreen';
import SignUpScreen from '../screens/auth/signup-screen/SignUpScreen';
import LoginScreen from '../screens/auth/login-sceen/LoginScreen';
const Stack = createNativeStackNavigator();

export default function InitialStackGroup() {
  return (
    <Stack.Navigator
      initialRouteName="LoginScreen"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}>
      <Stack.Screen name="TabGroup" component={TabGroup} />
      <Stack.Screen name="HomeFooter" component={HomeFooter} />
      <Stack.Screen name="NotificationScreeen" component={NotificationScreeen} />
      <Stack.Screen name="HistoryScreen" component={HistoryScreen} />
      <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />


    </Stack.Navigator>
  );
}
