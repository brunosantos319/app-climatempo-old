/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, select, call} from 'redux-saga/effects';

import {Account} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {Types as AccountTypes} from '~/lib/Store/Ducks/Account';

function* deleteAccount(action): Generator<Object, Object, Object> {
  const {token} = yield select(state => state.user);

  try {
    const params = {...action.payload, token};
    yield call(Account.deleteAccount, params);
  } catch (e) {
    Logger.log('Sagas -> Account -> deleteAccount: ', e);
  }
}

export default (all([
  takeLatest(AccountTypes.DELETE_ACCOUNT, deleteAccount),
]): Array<function>);
