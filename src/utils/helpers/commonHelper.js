import {Linking} from 'react-native';
import {showMiniMessage} from './ShowMiniModalsHelpers';
import {Video} from 'react-native-compressor';

export function formatMinutesAway(seconds) {
  const minutes = Math.round(seconds / 60);
  return `${minutes} mins away`;
}

export const openURL = async url => {
  console.log('Link to Open : ', url);
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    await Linking.openURL(url);
  } else {
    console.warn(`Don't know how to open URI: ${url}`);
  }
};
export function calculatePercentageStoryVideo(
  currentTime = 0,
  seekableDuration,
) {
  if (!seekableDuration) {
    return 0;
  }
  return currentTime / seekableDuration;
}
export const makePhoneCall = phoneNumber => {
  Linking.openURL(`tel:${phoneNumber}`);
};
export function formatDateWithMonthAndTime(dateString) {
  if (!dateString) {
    return '';
  }

  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const date = new Date(dateString);

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear().toString().slice(-2);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? 'pm' : 'am';

  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight

  const formattedDate = `${day} ${month} ${year}`;

  return formattedDate;
}

export function CalculateAge(dateString) {
  const today = new Date();
  const birthDate = new Date(dateString);

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff == 0 && dayDiff < 0)) {
    age--;
  }
  return age;
}

export function getFileTypeAndName(uri) {
  // Extract file extension
  const fileExtension = uri.split('.').pop().toLowerCase();

  // Define default values
  let fileType = 'application/octet-stream';
  let fileName = 'file';

  // Map common file extensions to MIME types
  const mimeTypeMap = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    // Add more mappings as needed
  };

  // Check if the file extension is mapped to a MIME type
  if (mimeTypeMap[fileExtension]) {
    fileType = mimeTypeMap[fileExtension];
  }

  // Extract filename from the uri
  const filenameParts = uri.split('/');
  fileName = filenameParts[filenameParts.length - 1];

  // Return type and filename
  return {
    type: fileType,
    name: fileName,
  };
}

export function formatISODateToReadable(isoDate) {
  console.warn({isoDate});

  if (!isoDate) return '';

  const date = new Date(isoDate);
  if (isNaN(date)) return '';

  const options = {day: '2-digit', month: 'short', year: 'numeric'}; // e.g., "30 Jan 1999"
  console.warn({options});

  return date.toLocaleDateString('en-GB', options);
}

//1999-01-30
export function formatDate2(dateString) {
  if (!dateString) {
    return '';
  }

  const date = new Date(dateString);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}
export const checkVideoLessThan2min = video => {
  if (video?.duration <= 120) {
    return true;
  } else {
    showMiniMessage({
      message: 'Please select a video that is under 2 minutes in duration.',
      type: 'info',
    });
  }
};
export const isVideo = url => {
  // Check if the URL starts with 'file://'
  if (url.startsWith('file://')) {
    // Remove 'file://' from the URL
    url = url.slice(7);
  }

  // Get the file extension from the URL
  const fileExtension = url.split('.').pop().toLowerCase();

  // List of video file extensions
  const videoExtensions = ['mp4', 'avi', 'mov', 'mkv', 'wmv', 'flv', 'webm'];

  // Check if the file extension is in the list of video extensions
  return videoExtensions.includes(fileExtension);
};

export function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  console.warn('gautamaaa', lat1, lon1, lat2, lon2);

  const R = 6371; // Radius of the Earth in km
  const toRad = angle => (angle * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceInKm = R * c;

  // Format result based on value
  if (distanceInKm >= 1) {
    return `${distanceInKm.toFixed(2)} km`;
  } else {
    const distanceInMeters = distanceInKm * 1000;
    return `${Math.round(distanceInMeters)} m`;
  }
}

export async function compressVideo(videoUri) {
  console.log('this ismy video url', videoUri);

  try {
    const result = await Video.compress(videoUri, {
      compressionMethod: 'auto', // or 'manual'
      minimumFileSizeForCompress: 1, // in MB
      maxSize: 720, // max resolution width
    });

    console.log('Compressed video URI:', result);
    return result; // this is the compressed video URI
  } catch (error) {
    console.error('Video compression failed:', error);
    return null;
  }
}
