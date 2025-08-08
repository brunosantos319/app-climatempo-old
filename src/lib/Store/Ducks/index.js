/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {combineReducers} from 'redux';

import accordion from './Accordion';
import account from './Account';
import ads from './Ads';
import alerts from './Alerts';
import control from './Control';
import fifteen from './Fifteen';
import hourly from './Hourly';
import image from './Image';
import infos from './Infos';
import lightning from './Lightning';
import list from './List';
import locales from './Locales';
import location from './Location';
import menu from './Menu';
import meteorological from './Meteorological';
import moon from './Moon';
import natives from './Natives';
import now from './Now';
import password from './Password';
import shortcuts from './Shortcuts';
import slide from './Slide';
import sun from './Sun';
import tabs from './Tabs';
import temporary from './Temporary';
import today from './Today';
import user from './User';

export default (combineReducers({
  accordion,
  account,
  ads,
  alerts,
  control,
  fifteen,
  hourly,
  image,
  infos,
  lightning,
  list,
  locales,
  location,
  menu,
  meteorological,
  moon,
  natives,
  now,
  password,
  shortcuts,
  slide,
  sun,
  tabs,
  temporary,
  today,
  user,
}): Object);
