import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import layout from '../../theme/layout';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import LinearGradient from 'react-native-linear-gradient';
import {rhp, rwp} from '../../utils/helpers/responsivePixelHelper';
import {Texts} from './Texts';

const HorizontalBarWithHeader = ({Title}) => {
  return (
    <View style={[layout.row]}>
      <View style={styles.View_1}>
        <LinearGradient
          colors={['#F9EBD9', '#FFED75', '#F5C07D']}
          style={styles.HeaderView}>
          <Texts.pt15 children={Title} style={layout.fontWeight.medium} />
        </LinearGradient>
      </View>
    </View>
  );
};

export default HorizontalBarWithHeader;

const styles = StyleSheet.create({
  View_1: {
    width: '100%',
    height: responsiveHeight(0.2),
    backgroundColor: '#FCDD78',
    alignItems: 'center',
    justifyContent: 'center',
  },
  HeaderView: {
    height: rhp(32),
    // width: rwp(91),
    borderRadius: responsiveHeight(8),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: rhp(15),
  },
});
