/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Infos} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as InfosTypes,
  ActionCreators as InfosActions,
} from '~/lib/Store/Ducks/Infos';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';

function* fetch(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {token};

    data = yield call(Infos.fetch, params);
  } catch (e) {
    Logger.log('Sagas -> Infos -> Fetch: ', e);
  } finally {
    yield put(InfosActions.finally(data));
  }
}

function* change(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    yield put(UserActions.name(params.name));
    data = yield call(Infos.change, params);
  } catch (e) {
    Logger.log('Sagas -> Infos -> Change: ', e);
  } finally {
    yield put(InfosActions.finally(data));
  }
}

function* suggestion(action): Generator<Object, Object, Object> {
  const {token} = yield select(state => state.user);
  let data = null;

  try {
    const params = {...action.payload, token};
    data = yield call(Infos.suggestion, params);
  } catch (e) {
    Logger.log('Sagas -> Infos -> Suggestion: ', e);
  } finally {
    yield put(InfosActions.finally(data));
  }
}

export default (all([
  takeLatest(InfosTypes.FETCH, fetch),
  takeLatest(InfosTypes.CHANGE, change),
  takeLatest(InfosTypes.SUGGESTION, suggestion),
]): Array<function>);
