/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the user reducer
 */
export const Types = {
  FINALLY: '@locales/FINALLY',
  GET: '@locales/GET',
  REFRESH: '@locales/REFRESH',
  REMOVE: '@locales/REMOVE',
  SET: '@locales/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (locales: number[] | null): any => ({
    payload: {locales},
    type: Types.FINALLY,
  }),

  get: (): any => ({type: Types.GET}),

  refresh: (): any => ({
    type: Types.REFRESH,
  }),

  remove: (localeId: number): any => ({
    payload: {localeId},
    type: Types.REMOVE,
  }),

  set: (localeId: number | null): any => ({
    payload: {localeId},
    type: Types.SET,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  cities: [],
};

/**
 * locales
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY: {
      return produce(state, draft => {
        draft.cities =
          action.payload &&
          action.payload.locales &&
          action.payload.locales.cities &&
          Array.isArray(action.payload.locales.cities) &&
          action.payload.locales.cities.length
            ? action.payload.locales.cities
            : [];
      });
    }

    default:
      return state;
  }
}
