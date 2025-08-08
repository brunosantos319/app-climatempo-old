/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';
import Logger from '~/lib/Logger';

import {Coordinates} from '~/services/GraphQL';
import Geolocation from '~/lib/Geolocation';

import {
  Types as LocationTypes,
  ActionCreators as LocationActions,
} from '~/lib/Store/Ducks/Location';

import {ActionCreators as SlideActions} from '~/lib/Store/Ducks/Slide';

// Get coordinates from GPS
function* get(): Generator<Object, Object, Object> {
  let location = null;

  try {
    yield put(LocationActions.set({permission: true}));
    const {coords} = yield call(Geolocation);
    location = coords;
  } catch (e) {
    Logger.log('Sagas -> Location -> Get: ', e);
  } finally {
    if (location && location.latitude && location.longitude) {
      yield put(LocationActions.set({...location, international: false}));
      yield put(LocationActions.geocoding());
    } else {
      yield put(LocationActions.finally(null));
    }
  }
}

function* geocoding(): Generator<Object, Object, Object> {
  let data = null;
  let city = null;
  let params = null;
  const {coords} = yield select(state => state.location);
  try {
    const {token} = yield select(state => state.user);
    const {coords} = yield select(state => state.location);
    const {latitude, longitude} = coords;
    params = {latitude, longitude, token};

    data = yield call(Coordinates.geocoding, params);
    city = data && data.id ? data.id : null;
  } catch (e) {
    Logger.log('Sagas -> Location -> Geocoding: ', e);
  } finally {
    if (city) {
      yield put(LocationActions.finally(data));
      yield put(SlideActions.city(city));
      yield put(
        LocationActions.set({
          international: false,
          latitude: coords.latitude,
          longitude: coords.longitude,
        }),
      );
    } else {
      yield put(LocationActions.set({international: true}));
    }
  }
}

export default (all([
  takeLatest(LocationTypes.GET, get),
  takeLatest(LocationTypes.GEOCODING, geocoding),
]): Array<function>);
