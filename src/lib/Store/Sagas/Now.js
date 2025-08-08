/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Now} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as NowTypes,
  ActionCreators as NowActions,
} from '~/lib/Store/Ducks/Now';
import Channels from '~/lib/Channels';

function* get(): Generator<Object, Object, Object> {
  let data = null;
  let city = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);
    const params = {localeIds, token};

    data = yield call(Now.fetch, params);
  } catch (e) {
    Logger.log('Sagas -> Now -> Get: ', e);
  } finally {
    if (
      data &&
      data[city] &&
      Object.hasOwnProperty.call(data[city], 'temperatureNow')
    ) {
      Channels({
        temperature: data[city].temperatureNow,
      });
    }

    yield put(NowActions.finally(data));
  }
}

export default (all([takeLatest(NowTypes.GET, get)]): Array<function>);
