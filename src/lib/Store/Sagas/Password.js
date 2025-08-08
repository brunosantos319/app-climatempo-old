/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Password} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as PasswordTypes,
  ActionCreators as PasswordActions,
} from '~/lib/Store/Ducks/Password';

function* recover(action): Generator<Object, Object, Object> {
  let data = null;
  try {
    const params = {...action.payload};
    data = yield call(Password.recover, params);
  } catch (e) {
    Logger.log('Sagas -> Password -> Recover: ', e);
  } finally {
    yield put(PasswordActions.finally(data));
  }
}

function* change(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};
    data = yield call(Password.change, params);
  } catch (e) {
    Logger.log('Sagas -> Password -> Change: ', e);
  } finally {
    yield put(PasswordActions.finally(data));
  }
}

export default (all([
  takeLatest(PasswordTypes.CHANGE, change),
  takeLatest(PasswordTypes.RECOVER, recover),
]): Array<function>);
