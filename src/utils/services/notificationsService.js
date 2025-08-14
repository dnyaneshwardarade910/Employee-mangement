import {useEffect} from 'react';
import {PermissionsAndroid, Alert} from 'react-native';
import messaging from '@react-native-firebase/messaging';
// import PushNotification from 'react-native-push-notification';
import notifee, {AndroidStyle, EventType} from '@notifee/react-native';
// import {navigateAfterClick} from './NavigationFunctions';

export const getNotificationPermisstion = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    // console.warn({granted})
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return 'GRANTED';
    } else {
      return 'NOTGRANTED';
    }
  } catch (err) {
    console.warn(err);
    return 'NOTGRANTED';
  }
};

export const getNotificationDeviceKey = async () => {
  await messaging().registerDeviceForRemoteMessages();
  const deviceKey = await messaging().getToken();
  console.info({deviceKey});
  return deviceKey;
};

const useNotifications = () => {
  useEffect(() => {
    getNotificationPermisstion();
    // getNotificationDeviceKey();
  }, []);

  // ? Foreground Message Data Received here when notification send
  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.info(
        'Message handled in the Foreground!',
        JSON.stringify(remoteMessage),
      );
      DisplayNoftifications(
        remoteMessage?.notification?.title,
        remoteMessage?.notification?.body,
        {...remoteMessage?.data},
        remoteMessage?.notification?.android?.imageUrl,
      );
    });
    return unsubscribe;
  }, []);

  // useEffect(() => {
  //   PushNotification.configure({
  //     onNotification: function (onClickedNotification) {
  //       console.info('Killed App onClick Notification', onClickedNotification);
  //       navigateAfterClick(onClickedNotification?.data);
  //     },
  //   });
  //   notifee.onForegroundEvent(({type, detail}) => {
  //     switch (type) {
  //       case EventType.PRESS:
  //         console.info('onForegroundClick Notifee', detail);
  //         navigateAfterClick(detail?.notification?.data);
  //         break;
  //     }
  //   });

  //   notifee.onBackgroundEvent(({type, detail}) => {
  //     switch (type) {
  //       case EventType.PRESS:
  //         console.info('onBackgroundClick Notifee', detail);
  //         navigateAfterClick(detail?.notification?.data);
  //         break;
  //     }
  //   });
  // }, []);

  const DisplayNoftifications = async (title, body, data, image) => {
    // Request permissions (required for iOS)
    await notifee.requestPermission();
    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });
    // Display a notification
    if (image) {
      await notifee.displayNotification({
        title: title,
        body: body,
        data: data,
        android: {
          channelId,
          style: {
            type: AndroidStyle.BIGPICTURE,
            picture: image,
          },
          color: '#000000',
          smallIcon: 'ic_stat_name',
          pressAction: {
            id: 'default',
          },
        },
      });
    } else {
      await notifee.displayNotification({
        title: title,
        body: body,
        data: data,
        android: {
          channelId,
          color: '#000000',
          smallIcon: 'ic_stat_name',
          pressAction: {
            id: 'default',
          },
        },
      });
    }
  };

  return null;
};

export default useNotifications;
