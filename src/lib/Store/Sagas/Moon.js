/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Moon} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as MoonTypes,
  ActionCreators as MoonActions,
} from '~/lib/Store/Ducks/Moon';

function* fetch(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    data = yield call(Moon.stages, params);
  } catch (e) {
    Logger.log('Sagas -> Moon -> Fetch: ', e);
  } finally {
    yield put(MoonActions.finally(data));
  }
}

export default (all([takeLatest(MoonTypes.FETCH, fetch)]): Array<function>);
