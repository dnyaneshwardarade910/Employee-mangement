import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';

import {PermissionsAndroid, Platform} from 'react-native';
const requestCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Cool Photo App Camera Permission',
        message:
          'Cool Photo App needs access to your camera ' +
          'so you can take awesome pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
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

const requestGalleryImagesPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      Platform.Version >= 33
        ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
        : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
    );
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

const requestGalleryVideosPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      Platform.Version >= 33
        ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO
        : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
    );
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

// export const ImagePicker = async imageLimit => {
//   try {
//     return new Promise(async (resolve, reject) => {
//       const permissionRes = await requestGalleryImagesPermission();
//       console.warn(permissionRes);
//       if (permissionRes === 'GRANTED') {
//         let options = {
//           selectionLimit: imageLimit,
//           mediaType: 'photo',
//           storageOptions: {
//             path: 'image',
//           },
//           quality: 0.2,
//         };
//         launchImageLibrary(options, response => {
//           if (response.assets) {
//             // console.warn(response.assets);
//             resolve(response.assets);
//           } else {
//             reject(new Error('Failed to select image'));
//           }
//         });
//       }
//     });
//   } catch (error) {
//     throw error;
//   }
// };

export const ImagePickerFunction = async (imageLimit = 1) => {
  try {
    const permissionRes = await requestGalleryImagesPermission();
    if (permissionRes !== 'GRANTED')
      throw new Error('Gallery permission not granted');

    const options = {
      mediaType: 'photo',
      cropping: imageLimit === 1,
      multiple: imageLimit > 1,
      cropperCircleOverlay: true,
      cropperToolbarTitle: '\n\nAdjust the image',
      width: 800,
      height: 800,
      cropperToolbarWidgetColor: '#000000',
      cropperStatusBarColor: '#000000',
    };

    const response = await ImagePicker.openPicker(options);
    return imageLimit === 1 ? [response] : response; // always return array
  } catch (error) {
    console.log('error while ImagePickerFunction', error);

    throw error;
  }
};

export const VideoPicker = async imageLimit => {
  try {
    return new Promise(async (resolve, reject) => {
      const permissionRes = await requestGalleryVideosPermission();
      console.warn({permissionRes});
      if (permissionRes === 'GRANTED') {
        let options = {
          selectionLimit: imageLimit,
          mediaType: 'video',
          storageOptions: {
            path: 'image',
          },
          quality: 0.2,
        };
        launchImageLibrary(options, response => {
          if (response.assets) {
            // console.warn(response.assets);
            resolve(response.assets);
          } else {
            reject(new Error('Failed to select image'));
          }
        });
      }
    });
  } catch (error) {
    throw error;
  }
};
export const CameraImagePickerFunction = async (imageLimit = 1) => {
  try {
    const permissionRes = await requestCameraPermission();

    if (permissionRes !== 'GRANTED') {
      throw new Error('Camera permission not granted');
    }

    const response = await ImagePicker.openCamera({
      width: 500,
      height: 500,
      cropping: true,
      cropperCircleOverlay: true,
      cropperToolbarTitle: 'Adjust your image',
      compressImageQuality: 0.7, // Slightly better quality than 0.2
      mediaType: 'photo',
    });
    console.log('hererere', response);

    // Always return array for consistency
    return [response];
  } catch (error) {
    console.warn('CameraImagePickerFunction Error:', error);
    throw error;
  }
};
export const CameraVideoPicker = async imageLimit => {
  try {
    return new Promise(async (resolve, reject) => {
      const permissionRes = await requestCameraPermission();
      if (permissionRes === 'GRANTED') {
        let options = {
          selectionLimit: imageLimit,
          mediaType: 'video',
          storageOptions: {
            path: 'image',
          },
          quality: 0.2,
        };
        launchCamera(options, response => {
          if (response.assets) {
            // console.warn(response.assets);
            resolve(response.assets);
          } else {
            reject(new Error('Failed to select image'));
          }
        });
      }
    });
  } catch (error) {
    throw error;
  }
};
