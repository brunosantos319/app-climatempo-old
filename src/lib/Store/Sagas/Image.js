/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';
import AsyncStorage from '@react-native-community/async-storage';
import Logger from '~/lib/Logger';

import {
  Types as ImageTypes,
  ActionCreators as ImageActions,
} from '~/lib/Store/Ducks/Image';

// Get image from Async Storage
function* get(): Generator<Object, Object, Object> {
  let image = null;
  try {
    const data = yield call(AsyncStorage.getItem, '@profile_image');
    image = yield call(JSON.parse, data);
  } catch (e) {
    Logger.log('Sagas -> Image -> Get: ', e);
  } finally {
    yield put(ImageActions.finally(image));
  }
}

// Set image on Async Storage
function* change(): Generator<Object, Object, Object> {
  const image = yield select(state => state.image);
  try {
    const str = yield call(JSON.stringify, image);
    yield call(AsyncStorage.setItem, '@profile_image', str);
  } catch (e) {
    Logger.log('Sagas -> Image -> Set: ', e);
  } finally {
    yield put(ImageActions.finally(image));
  }
}

export default (all([
  takeLatest(ImageTypes.GET, get),
  takeLatest(ImageTypes.CHANGE, change),
]): Array<function>);
