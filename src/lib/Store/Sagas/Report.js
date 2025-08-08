/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Report} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as ReportTypes,
  ActionCreators as ReportActions,
} from '~/lib/Store/Ducks/Report';

function* rain(action: Object): Generator<Object, Object, Object> {
  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    yield call(Report.rain, params);
  } catch (e) {
    Logger.log('Sagas -> Report -> Set: ', e);
  } finally {
    yield put(ReportActions.finally());
  }
}

export default (all([takeLatest(ReportTypes.RAIN, rain)]): Array<function>);
