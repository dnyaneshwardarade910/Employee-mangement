import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {rhp, rwp} from '../utils/helpers/responsivePixelHelper';

const layout = {
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row2: {
    flexDirection: 'row',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  column: {
    flexDirection: 'column',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreen: {
    flex: 1,
  },
  fullWidth: {
    width: '100%',
  },
  fullWidthHeight: {
    width: '100%',
    height: '100%',
  },
  // Adobe XD to React Native fontWeight mapping
  fontWeight: {
    thin: {fontWeight: '100'},
    extraLight: {fontWeight: '200'},
    light: {fontWeight: '300'},
    regular: {fontWeight: '400'}, // or 'normal'
    medium: {fontWeight: '500'},
    semiBold: {fontWeight: '600'},
    bold: {fontWeight: '700'}, // or 'bold'
    extraBold: {fontWeight: '800'},
    black: {fontWeight: '900'},
  },
  SidePaddings: {
    paddingHorizontal: rhp(2),
  },
  horizontalBlackBar: {
    width: rwp(123),
    height: responsiveHeight(0.5),
    backgroundColor: 'black',
    borderBottomLeftRadius: responsiveHeight(1),
    borderBottomRightRadius: responsiveHeight(1),
    alignSelf: 'center',
  },
  MainStyleLoading: {
    backgroundColor: null,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  NoDataFoundStyle: {
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
    alignSelf: 'center',
    textAlign: 'center',
    bottom:rhp(15)
  },
  MobileNumberView_1: {
    flexDirection: 'row',
    left: '-3%',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  MobileNumberView_2: {
    flexDirection: 'row',
    top: 15,
    left: '15%',
  },
  MobileNumberInput: {
    alignSelf: 'center',
    width: rwp(315),
  },
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  PasswordViewStyle: {
    width: rwp(315),
    justifyContent: 'center',
    marginLeft: rhp(8),
  },
  MobileViewMain: {
    // marginTop: 20,
    // backgroundColor: 'pink',
    alignItems: 'center',
    paddingRight: rhp(8),
  },
};

export default layout;
