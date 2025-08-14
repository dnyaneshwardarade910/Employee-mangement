import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import DefaultWrap2 from '../wrappers/DefaultWrap2';
import LottieView from 'lottie-react-native';
import { LOTTIE } from '../../utils/constant/lottieConstant';
import layout from '../../theme/layout';

const NodataFoundCompo = ({NoDataMsg, icon}) => {
  return (
    <DefaultWrap2 style={layout.MainStyleLoading}>
      <LottieView
        source={LOTTIE.NoDataFound}
        autoPlay={true}
        loop={true}
        style={{height: 95, width: 95}}
      />
      <Text style={layout.NoDataFoundStyle}>{NoDataMsg}</Text>
    </DefaultWrap2>
  );
};

export default NodataFoundCompo;

const styles = StyleSheet.create({});

export const NodataFoundCompo2 = ({NoDataMsg, icon}) => {
  return (
    <>
      <LottieView
        source={LOTTIE.NoDataFound}
        autoPlay={true}
        loop={true}
        style={{height: 95, width: 95}}
      />
      <Text style={layout.NoDataFoundStyle}>{NoDataMsg}</Text>
    </>
  );
};
