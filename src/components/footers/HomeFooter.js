import {Image, Pressable, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  useNavigation,
  useRoute,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import {rhp, rwp} from '../../utils/helpers/responsivePixelHelper';
import {IMAGES} from '../../utils/constant/imageConstant';
import {Texts} from '../common/Texts';

function SingleBottomtab({isActive, onPress, BottomName, BottomImage}) {
  return (
    <Pressable style={styles.tabButton} onPress={onPress}>
      {isActive ? (
        <View style={styles.activeBox}>
          <Image
            source={BottomImage}
            style={styles.activeIcon}
            resizeMode="contain"
          />
          <Texts.pt12 style={styles.labelActive}>{BottomName}</Texts.pt12>
        </View>
      ) : (
        <>
          <Image
            source={BottomImage}
            style={styles.inactiveIcon}
            resizeMode="contain"
          />
          <Texts.pt12 style={styles.label}>{BottomName}</Texts.pt12>
        </>
      )}
    </Pressable>
  );
}

const TABS = [
  {
    name: 'EmployeeScreen',
    label: 'EMPLOYEE',
    image: IMAGES.Profile,
  },
  {
    name: 'HomeScreen',
    label: 'HOME',
    image: IMAGES.Home,
  },
  {
    name: 'HistoryScreen',
    label: 'HISTORY',
    image: IMAGES.HISTORY,
  },
];

const HomeFooter = () => {
  const navigation = useNavigation();
  const route = useRoute('HomeScreen');

  const currentRouteName =
    getFocusedRouteNameFromRoute(route) ?? route.name ?? 'HomeScreen';

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {TABS.map(tab => (
          <SingleBottomtab
            key={tab.name}
            onPress={() => {
              navigation.navigate('TabGroup', {
                screen: tab.name,
              });
            }}
            isActive={currentRouteName === tab.name}
            BottomImage={tab.image}
            BottomName={tab.label}
          />
        ))}
      </View>
    </View>
  );
};

export default HomeFooter;

const styles = StyleSheet.create({
  container: {
    height: rhp(66),
    width: '100%',
    alignSelf: 'center',
    borderRadius: 16,
  },
  tabContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    elevation: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: rhp(3),
  },
  activeBox: {
    backgroundColor: '#e45c1dff',
    padding: rhp(5),
    height: rhp(52),
    width: rhp(100),
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIcon: {
    height: rhp(24),
    width: rhp(24),
    marginBottom: rhp(3),
    tintColor: '#fff',
  },
  inactiveIcon: {
    height: rhp(24),
    width: rhp(24),
    marginBottom: rhp(4),
  },
  label: {
    color: 'Green',
    fontWeight: '500',
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '500',
    marginTop: 2,
  },
});
