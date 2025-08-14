import {showMessage} from 'react-native-flash-message';
// 'danger' success
export async function showMiniMessage({message, type}) {
  try {
    showMessage({
      message: message,
      type: type,
      titleStyle: {
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      },
    });
  } catch (error) {
    return error;
  }
}
