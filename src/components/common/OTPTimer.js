import {useState, useEffect} from 'react';
import {Text} from 'react-native';
import BackgroundTimer from 'react-native-background-timer';

const OTPTimer = ({onTimeEnd, textStyle}) => {
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    let intervalId;

    const decrementTimer = () => {
      if (timer > 0) {
        setTimer(prevTimer => prevTimer - 1);
      } else {
        BackgroundTimer.clearInterval(intervalId);
        onTimeEnd();
      }
    };

    // Start the timer when the component mounts
    intervalId = BackgroundTimer.setInterval(decrementTimer, 1000);

    return () => {
      // Clear the interval when the component unmounts
      BackgroundTimer.clearInterval(intervalId);
    };
  }, [timer, onTimeEnd]);

  return <>{timer > 0 ? <Text style={textStyle}>00:{timer}</Text> : null}</>;
};

export default OTPTimer;
