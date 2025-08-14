import {Image, ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {IMAGES} from '../../utils/constant/imageConstant';
import {Texts} from './Texts';
import layout from '../../theme/layout';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {rhp, rwp} from '../../utils/helpers/responsivePixelHelper';
import {imgPath} from '../../utils/constant/networkConstant';
import LinearGradient from 'react-native-linear-gradient';

const ProfileImageWithInfoCompo = ({ProfileDetails}) => {
  return (
    <ImageBackground
        borderRadius={8}
        source={imgPath + ProfileDetails?.profile?.profile_pic}
        style={styles.ProfileImageStyle}>
          <LinearGradient
            colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.2)']}
             style={{
            justifyContent: 'flex-end',
            paddingLeft: rhp(15),
            paddingBottom: rhp(10),
          }}>
          <View style={styles.KmView}>
            <Image
              tintColor={'black'}
              resizeMode="contain"
              source={IMAGES.locationicon}
              style={styles.DistanceImageStyle}
            />
            <Texts.pt12
              children={'1.8 km'}
              style={{color: 'black', marginLeft: 5, fontWeight: '600'}}
            />
          </View>
          <Texts.pt22
            children={ProfileDetails?.profile?.name}
            style={[layout.fontWeight.bold, {color: 'white'}]}
          />
          <Texts.pt13
            children={
              'Looking for: \nA' +
              ProfileDetails?.profile?.user_details?.hoping_to_find?.description
            }
            style={[layout.fontWeight.regular, {color: 'white'}]}
          />
    </LinearGradient>
      </ImageBackground>
  );
};

export default ProfileImageWithInfoCompo;

const styles = StyleSheet.create({
  ProfileImageStyle: {
    width: rwp(262),
    height: rhp(344),
    alignSelf: 'center',
    justifyContent: 'flex-end',
  },
  DistanceImageStyle: {
    height: rhp(15),
    width: rhp(15),
  },
  KmView: {
    width: rwp(78),
    height: rhp(28),
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 15,
    borderColor: 'rgba(91, 91, 91, 0.4)',
    borderWidth: responsiveHeight(0.05),
    flexDirection: 'row',
    paddingHorizontal: rhp(10),
  },
});
