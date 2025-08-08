/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform} from 'react-native';
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import Meta from '~/assets/Json/Meta.json';
import Logger from '~/lib/Logger';
import {translate} from '~/lib/I18n';

import {ActionCreators as AdsActions} from '~/lib/Store/Ducks/Ads';
import {Types as SlideTypes} from '~/lib/Store/Ducks/Slide';

function* set(): Generator<Object, Object, Object> {
  let arr = [];
  let localeIds = [];

  // Get common data about city
  function* Common(localeId: number): Generator<Object, Object, Object> {
    return yield {
      agricola: String(Meta[localeId] === 'agricultural').toLowerCase(),
      litoranea: String(Meta[localeId] === 'seaside').toLowerCase(),
      platform: Platform.OS.toLowerCase(),
    };
  }

  // Get weather now data about city
  function* Now(localeId: number): Generator<Object, Object, Object> {
    const now = yield select(state => state.now);
    const data =
      localeId && now && now.cities && now.cities[localeId]
        ? now.cities[localeId]
        : {};

    if (data && !Object.keys(data).length) {
      return yield {};
    }

    return yield {
      cmomento: String(data.shortPhrase).toLocaleLowerCase(),
      idCidade: String(data.cityId).toLowerCase(),
      regiao: String(data.region).toLowerCase(),
      tmomento: String(data.temperatureNow).toLowerCase(),
      uf: String(data.uf).toLowerCase(),
      urmax: String(data.humidity).toLowerCase(),
    };
  }

  // Get weather today data about city
  function* Today(localeId: number): Generator<Object, Object, Object> {
    const {cities} = yield select(state => state.natives);
    let vitaminaD;
    const natives =
      localeId && cities && Object.keys(cities).length && cities[localeId]
        ? cities[localeId]
        : {};

    const today = yield select(state => state.today);
    const data =
      localeId && today && today.cities && today.cities[localeId]
        ? today.cities[localeId]
        : {};

    if (data && !Object.keys(data).length) {
      return yield {};
    }

    if (natives.uv === translate('low')) {
      vitaminaD = 'baixa';
    } else if (
      natives.uv === translate('moderate') ||
      natives.uv === translate('high')
    ) {
      vitaminaD = 'media';
    } else {
      vitaminaD = 'alta';
    }

    return yield {
      chuvamm: String(data.rain.precipitation),
      icodia: String(data.icons.morning),
      icoman: String(data.icons.dawn),
      iconoi: String(data.icons.night),
      icotar: String(data.icons.afternoon),
      mosquito: String(natives.mosquito).toLocaleLowerCase(),
      pele: String(natives.skin).toLocaleLowerCase(),
      resfriado: String(natives.coldFlu).toLocaleLowerCase(),
      tmax: String(data.max),
      tmin: String(data.min),
      uvmax: String(natives.uv).toLowerCase(),
      vitaminaD: vitaminaD,
    };
  }

  // Merge data
  function* Merge(localeId: number): Generator<Object, Object, Object> {
    let swap = {};

    const a = yield call(Common, localeId);
    const b = yield call(Now, localeId);
    const c = yield call(Today, localeId);

    yield Object.assign(swap, a);
    yield Object.assign(swap, b);
    yield Object.assign(swap, c);

    return yield swap;
  }

  // Send data to duck
  function* Resolve(
    value: number | string,
    localeId: number,
  ): Generator<Object, Object, Object> {
    yield put(AdsActions.segments(localeId, value));
  }

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);

    const city = locale && locale.id ? locale.id : null;
    const arrSet = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    localeIds = Array.from(arrSet);

    arr = yield all(localeIds.map(localeId => call(Merge, localeId)));
  } catch (e) {
    Logger.log('Sagas -> Ads -> Set: ', e);
  } finally {
    yield all(
      arr.map((value, index) => call(Resolve, value, localeIds[index])),
    );
  }
}

export default (all([takeLatest(SlideTypes.CITY, set)]): Array<function>);
