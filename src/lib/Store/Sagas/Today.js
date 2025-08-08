/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Today} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as TodayTypes,
  ActionCreators as TodayActions,
} from '~/lib/Store/Ducks/Today';
import Channels from '~/lib/Channels';

function* get(): Generator<Object, Object, Object> {
  let data: Object = {};
  let city: string | number = 0;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    city = locale && locale.id ? locale.id : 0;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);
    const params = {localeIds, token};

    const fetch = yield call(Today.fetch, params);
    const fire = yield call(Today.fire, params);

    localeIds.forEach(l => {
      data[l] = {...fetch[l], ...fire[l]};
    });
  } catch (e) {
    Logger.log('Sagas -> Today -> Get: ', e);
  } finally {
    if (
      data &&
      data[city] &&
      Object.hasOwnProperty.call(data[city], 'rain') &&
      Object.hasOwnProperty.call(data[city].rain, 'precipitation')
    ) {
      Channels({
        forecastRain: data[city].rain.precipitation,
      });
    }

    yield put(TodayActions.finally(data));
  }
}

export default (all([takeLatest(TodayTypes.GET, get)]): Array<function>);
