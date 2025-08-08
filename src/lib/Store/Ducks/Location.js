/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Coordinates, Locale} from './_types';

/**
 * Action Types for the user reducer
 */
export const Types = {
  FINALLY: '@location/FINALLY',
  GEOCODING: '@location/GEOCODING',
  GET: '@location/GET',
  SET: '@location/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (locale: Locale | null): any => ({
    payload: {locale},
    type: Types.FINALLY,
  }),

  geocoding: (): any => ({type: Types.GEOCODING}),

  get: (): any => ({type: Types.GET}),

  set: (coords: Coordinates | null): any => ({
    payload: {coords},
    type: Types.SET,
  }),
};

/**
 * initial values
 */
const initialState = {
  coords: {
    international: null,
    latitude: null,
    longitude: null,
    permission: null,
  },
  locale: {
    city: null,
    id: null,
    name: null,
    region: null,
    uf: null,
  },
};

/**
 * location
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY: {
      return produce(state, draft => {
        draft.locale.city =
          action.payload && action.payload.locale && action.payload.locale.city
            ? action.payload.locale.city
            : state.locale.city;

        draft.locale.id =
          action.payload && action.payload.locale && action.payload.locale.id
            ? action.payload.locale.id
            : state.locale.id;

        draft.locale.name =
          action.payload && action.payload.locale && action.payload.locale.name
            ? action.payload.locale.name
            : state.locale.name;

        draft.locale.region =
          action.payload &&
          action.payload.locale &&
          action.payload.locale.region
            ? action.payload.locale.region
            : state.locale.region;

        draft.locale.uf =
          action.payload && action.payload.locale && action.payload.locale.uf
            ? action.payload.locale.uf
            : state.locale.uf;
      });
    }

    case Types.SET: {
      return produce(state, draft => {
        draft.coords.latitude =
          action.payload &&
          action.payload.coords &&
          action.payload.coords.latitude
            ? action.payload.coords.latitude
            : state.coords.latitude;

        draft.coords.longitude =
          action.payload &&
          action.payload.coords &&
          action.payload.coords.longitude
            ? action.payload.coords.longitude
            : state.coords.longitude;

        draft.coords.permission =
          action.payload &&
          action.payload.coords &&
          Object.hasOwnProperty.call(action.payload.coords, 'permission')
            ? action.payload.coords.permission
            : state.coords.permission;

        draft.coords.international =
          action.payload &&
          action.payload.coords &&
          Object.hasOwnProperty.call(action.payload.coords, 'international')
            ? action.payload.coords.international
            : state.coords.international;
      });
    }

    default:
      return state;
  }
}
