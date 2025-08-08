/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, select, call} from 'redux-saga/effects';

import {Alerts} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {Types as AlertsTypes} from '~/lib/Store/Ducks/Alerts';

function* feedback(action: Object): Generator<Object, Object, Object> {
  try {
    const {token} = yield select(state => state.user);
    const params = {token, ...action.payload};

    yield call(Alerts.feedback, params);
  } catch (e) {
    Logger.log('Sagas -> Alerts -> Feedback: ', e);
  }
}

export default (all([takeLatest(AlertsTypes.FEEDBACK, feedback)]): Array<
  function,
>);
