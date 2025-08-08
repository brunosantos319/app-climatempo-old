/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Access} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as AccessTypes,
  ActionCreators as AccessActions,
} from '~/lib/Store/Ducks/Access';

function* set(): Generator<Object, Object, Object> {
  let data = '';

  try {
    const {token} = yield select(state => state.user);
    const params = {token};

    data = yield call(Access.set, params);
  } catch (e) {
    Logger.log('Sagas -> Access -> Set: ', e);
  } finally {
    yield put(AccessActions.finally(data));
  }
}

export default (all([takeLatest(AccessTypes.SET, set)]): Array<function>);
