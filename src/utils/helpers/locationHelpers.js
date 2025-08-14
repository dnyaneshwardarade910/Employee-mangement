import Geolocation from '@react-native-community/geolocation';
import {Platform, PermissionsAndroid} from 'react-native';
import {promptForEnableLocationIfNeeded} from 'react-native-android-location-enabler';
export const GOOGLE_MAP_KEY = 'AIzaSyCGySRnXP7VCuFGxzTFGawoyROcM3rfJKk';

/**
 * Request location permission on Android
 */
export const requestLocationPermission = async () => {
  if (Platform.OS === 'ios') {
    return true; // iOS permissions are handled by plist
  }

  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission Required',
        message: 'This app needs to access your location.',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    console.warn(err);
    return false;
  }
};

/**
 * Get current location (once)
 */
export const getCurrentLocation = (options = {}, maxRetries = 3) => {
  const attemptToGetLocation = retriesLeft => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        position => resolve(position),
        async error => {
          if (retriesLeft <= 1) {
            reject(error); // No more retries, reject the error
          } else {
            // Wait a bit before retrying (optional delay)
            await new Promise(r => setTimeout(r, 1000));
            resolve(attemptToGetLocation(retriesLeft - 1));
          }
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 10000,
          ...options,
        },
      );
    });
  };

  return attemptToGetLocation(maxRetries);
};

/**
 * Watch user's position (continuous tracking)
 */
export const watchPosition = (onPosition, onError, options = {}) => {
  const watchId = Geolocation.watchPosition(onPosition, onError, {
    enableHighAccuracy: true,
    distanceFilter: 10,
    interval: 5000,
    fastestInterval: 2000,
    ...options,
  });
  return watchId;
};

/**
 * Clear watch by ID
 */
export const clearWatch = watchId => {
  if (watchId !== null && watchId !== undefined) {
    Geolocation.clearWatch(watchId);
  }
};

export const fetchLocationPlaceByID = async place_id => {
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?placeid=${place_id}&key=${'AIzaSyD42rxC1RFtT4xEuPeapgZxBO8FmT_iFrI'}`,
    );
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return data?.result?.geometry?.location;
  } catch (error) {
    return null;
  }
};

export const getCurrentLocationWithAddress = async () => {
  const hasPermission = await requestLocationPermission();
  if (!hasPermission) {
    throw new Error('Location permission denied');
  }

  const position = await getCurrentLocation();
  const {latitude, longitude} = position.coords;
  // console.log('here are my lat and long', latitude, longitude);

  const response = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAP_KEY}`,
  );

  const data = await response.json();
  // console.log('here are data', data);

  if (!data.results || data.results.length === 0) {
    throw new Error('Unable to retrieve address');
  }

  const address = data.results[0].formatted_address;

  return {
    latitude,
    longitude,
    address,
  };
};

export const getLocationLatLong = () => {
  return new Promise(async (resolve, reject) => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      try {
        const enableResult = await promptForEnableLocationIfNeeded();
        console.log({enableResult});
        Geolocation.getCurrentPosition(
          async position => {
            resolve({
              Latitude: position.coords.latitude,
              Longitude: position.coords.longitude,
            });
          },
          error => {
            console.error('Geolocation error in lat long:', error);
            reject(error);
          },
          {enableHighAccuracy: false, timeout: 15000, maximumAge: 10000},
        );
      } catch (error) {
        console.warn('Not Able to Turn On Location');
        ToastAndroid.show('Please Turn On Location', ToastAndroid.LONG);
        reject('Please Turn On Location');
      }
    } else {
      console.warn('Need permission for Location');
      reject('Permission denied for location');
    }
  });
};
