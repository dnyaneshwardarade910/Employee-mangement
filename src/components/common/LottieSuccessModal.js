import {View, StyleSheet, Modal} from 'react-native';
import React, {useEffect} from 'react';
import {rhp, rwp} from '../../utils/helpers/responsivePixelHelper';
import {BlurView} from '@react-native-community/blur';
import LottieView from 'lottie-react-native';
import {LOTTIE} from '../../utils/constant/lottieConstant';
import {Texts} from './Texts';

const LottieSuccessModal = ({visible, onRequestClose, Message}) => {
  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        onRequestClose();
      }, 3000);
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      onRequestClose={onRequestClose}
      transparent
      animationType="slide">
      <View style={styles.absoluteFill}>
        <BlurView
          style={styles.absoluteFill}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="white"
        />
        <View style={styles.container}>
          <View style={styles.circle}>
            <LottieView
              source={LOTTIE.SendSuccessfully}
              autoPlay
              loop={false}
              style={styles.lottie}
            />
          </View>
          <View style={styles.popup}>
            <Texts.pt16 style={styles.text} children={Message} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const styles = StyleSheet.create({
  absoluteFill: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  circle: {
    width: rhp(90),
    height: rhp(90),
    borderRadius: rhp(70),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    zIndex: 2,
  },
  lottie: {
    width: rhp(86),
    height: rhp(86),
  },
  popup: {
    marginTop: -rhp(40),
    backgroundColor: '#fff',
    paddingHorizontal: rwp(30),
    paddingTop: rhp(50),
    borderRadius: 12,
    elevation: 6,
    zIndex: 1,
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    color: '#000000',
    marginBottom: rhp(10),
  },
});

export default LottieSuccessModal;
