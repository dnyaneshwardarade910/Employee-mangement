import Icons from '../../components/common/Icons';
import {rhp} from '../helpers/responsivePixelHelper';

export const saveAsLocationList = [
  {
    Icon: <Icons.Entypo name="home" size={rhp(15)} color="#000000" />,
    title: 'Home',
  },
  {
    Icon: <Icons.Entypo name="shop" size={rhp(15)} color="#000000" />,
    title: 'Shop',
  },
  {
    Icon: (
      <Icons.FontAwesome6 name="location-dot" size={rhp(13)} color="#000000" />
    ),
    title: 'Other',
  },
];
