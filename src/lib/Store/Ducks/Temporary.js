/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the temporary reducer
 */
export const Types = {
  FINALLY: '@temporary/FINALLY',
  SET: '@temporary/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (locales: any): any => ({
    payload: {locales},
    type: Types.FINALLY,
  }),

  set: (city: number | null): any => ({
    payload: {city},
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
 * temporaryLocales
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY: {
      return produce(state, draft => {
        draft.cities =
          action.payload && action.payload.locales
            ? [...state.cities, ...action.payload.locales]
            : [...state.cities];
      });
    }

    default:
      return state;
  }
}
