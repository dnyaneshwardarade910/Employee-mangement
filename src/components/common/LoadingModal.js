import React, {useEffect, useState, memo} from 'react';
import {View, Modal, ActivityIndicator, StyleSheet} from 'react-native';

const LoadingModal = ({isLoading}) => {
  const [visible, setVisible] = useState(false);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    if (isLoading) {
      setVisible(true);
      const timeout = setTimeout(() => {
        setTimer(null); // clear reference
      }, 1000);
      setTimer(timeout);
    } else {
      if (timer) {
        // wait for the 1s minimum duration to finish
        const timeout = setTimeout(() => setVisible(false), 1000);
        return () => clearTimeout(timeout);
      } else {
        setVisible(false);
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isLoading]);

  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={visible}>
      <View style={styles.mainContainer}>
        <ActivityIndicator size="large" color="grey" />
      </View>
    </Modal>
  );
};

export default memo(LoadingModal);

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
