/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all} from 'redux-saga/effects';

import access from './Access';
import account from './Account';
import ads from './Ads';
import alerts from './Alerts';
import fifteen from './Fifteen';
import hourly from './Hourly';
import image from './Image';
import infos from './Infos';
import lightning from './Lightning';
import locales from './Locales';
import location from './Location';
import meteorological from './Meteorological';
import moon from './Moon';
import natives from './Natives';
import now from './Now';
import password from './Password';
import report from './Report';
import sun from './Sun';
import temporary from './Temporary';
import today from './Today';
import user from './User';

export default function* rootSaga(): Generator<Object, Object, Object> {
  yield all([
    access,
    account,
    ads,
    alerts,
    fifteen,
    hourly,
    image,
    infos,
    lightning,
    locales,
    location,
    meteorological,
    moon,
    natives,
    now,
    password,
    report,
    sun,
    temporary,
    today,
    user,
  ]);
}
