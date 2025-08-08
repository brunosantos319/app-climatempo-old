/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Meteorological} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as MeteorologicalTypes,
  ActionCreators as MeteorologicalActions,
} from '~/lib/Store/Ducks/Meteorological';

function* set(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    data = yield call(Meteorological.change, params);
  } catch (e) {
    Logger.log('Sagas -> Meteorological -> Set: ', e);
  } finally {
    yield put(MeteorologicalActions.finally(data));
  }
}

function* get(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {token};
    data = yield call(Meteorological.fetch, params);
  } catch (e) {
    Logger.log('Sagas -> Meteorological -> Get: ', e);
  } finally {
    yield put(MeteorologicalActions.finally(data));
  }
}

export default (all([
  takeLatest(MeteorologicalTypes.SET, set),
  takeLatest(MeteorologicalTypes.GET, get),
]): Array<function>);
