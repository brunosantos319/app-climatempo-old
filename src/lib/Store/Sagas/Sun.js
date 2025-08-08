/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Sun} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as SunTypes,
  ActionCreators as SunActions,
} from '~/lib/Store/Ducks/Sun';

function* fetch(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    const city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);
    const params = {localeIds, token};

    data = yield call(Sun.fetch, params);
  } catch (e) {
    Logger.log('Sagas -> Sun -> Fetch: ', e);
  } finally {
    yield put(SunActions.finally(data));
  }
}

export default (all([takeLatest(SunTypes.FETCH, fetch)]): Array<function>);
