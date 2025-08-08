/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform} from 'react-native';
import Device from 'react-native-device-info';
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import Messaging from '~/lib/Messaging';
import {User} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as UserTypes,
  ActionCreators as UserActions,
} from '~/lib/Store/Ducks/User';

import {ActionCreators as MenuActions} from '~/lib/Store/Ducks/Menu';

// Make user login using email and password
function* login(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const platform = Platform.OS;
    const uuid = Device.getUniqueId();
    const fcm = yield Messaging.getToken();

    const params = {...action.payload, fcm, platform, uuid};
    data = yield call(User.login, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Login: ', e);
  } finally {
    yield put(UserActions.finally(data));
  }
}

// Make user login using social networks (Facebook and Google)
function* social(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const platform = Platform.OS;
    const uuid = Device.getUniqueId();
    const fcm = yield Messaging.getToken();

    const params = {...action.payload, fcm, platform, uuid};
    data = yield call(User.social, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Social: ', e);
  } finally {
    yield put(UserActions.finally(data));
  }
}

// Make user login using Apple
function* apple(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const platform = Platform.OS;
    const uuid = Device.getUniqueId();
    const fcm = yield Messaging.getToken();

    const params = {...action.payload, fcm, platform, uuid};
    data = yield call(User.apple, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Apple: ', e);
  } finally {
    yield put(UserActions.finally(data));
  }
}

// Change user name
function* name(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    data = yield call(User.name, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Name: ', e);
  } finally {
    yield put(UserActions.changeName(data));
  }
}

// Get device fcm and send to database
function* FirebaseCloudMessage(): Generator<Object, Object, Object> {
  try {
    const {token} = yield select(state => state.user);
    const uuid = Device.getUniqueId();
    const fcm = yield Messaging.getToken();
    const params = {fcm, token, uuid};

    yield call(User.fcm, params);
  } catch (e) {
    if (e.message.includes('404')) {
      yield put(UserActions.clear());
    }

    Logger.log('Sagas -> User -> FCM: ', e);
  }
}

function* create(action): Generator<Object, Object, Object> {
  try {
    const platform = Platform.OS;
    const uuid = Device.getUniqueId();
    const fcm = yield Messaging.getToken();

    const params = {...action.payload, fcm, platform, uuid};
    yield call(User.create, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Create: ', e);
  }
}

function* code(action): Generator<Object, Object, Object> {
  try {
    const params = {...action.payload};
    yield call(User.code, params);
  } catch (e) {
    Logger.log('Sagas -> User -> Code: ', e);
  }
}

function* clear(): Generator<Object, Object, Object> {
  try {
    yield put(MenuActions.set(false));
  } catch (e) {
    Logger.log('Sagas -> User -> Clear: ', e);
  }
}

export default (all([
  takeLatest(UserTypes.APPLE, apple),
  takeLatest(UserTypes.CLEAR, clear),
  takeLatest(UserTypes.CODE, code),
  takeLatest(UserTypes.CREATE, create),
  takeLatest(UserTypes.FCM, FirebaseCloudMessage),
  takeLatest(UserTypes.LOGIN, login),
  takeLatest(UserTypes.NAME, name),
  takeLatest(UserTypes.SOCIAL, social),
]): Array<function>);
