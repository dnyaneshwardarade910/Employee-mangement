import {StyleSheet, Text, View, ActivityIndicator} from 'react-native';
import React from 'react';
import LottieView from 'lottie-react-native';
import { LOTTIE } from '../../utils/constant/lottieConstant';
import { rhp, rwp } from '../../utils/helpers/responsivePixelHelper';

const LoadingComponent = ({Loader}) => {
  return Loader ? (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        height: '100%',
        width: '100%',
        // backgroundColor: 'rgba(0,0,0,0.3)', // Optional semi-transparent overlay
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999, // ensure it overlays everything
      }}>
      {/* <BlurView
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: '100%',
        }}
        blurType="light" // You can use "light", "dark", "extraLight", etc.
        blurAmount={2}
      /> */}
      <LottieView
        source={LOTTIE.LOADER}
        autoPlay
        loop
        style={{height: rhp(150), width: rwp(150)}}
      />
      {/* <ActivityIndicator size="large" color="red" /> */}
    </View>
  ) : null;
};

export default LoadingComponent;

const styles = StyleSheet.create({
  MainStyle: {
    flex: 1,
    // height: '100%',
    // width: '100%',
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  loaderContainer: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    alignItems: 'center',
    transform: [{translateY: -30}],
    backgroundColor: 'red',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
