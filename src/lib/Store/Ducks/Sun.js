/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Sun} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  FETCH: '@sun/FETCH',
  FINALLY: '@sun/FINALLY',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  fetch: (): any => ({
    type: Types.FETCH,
  }),

  finally: (locales: Sun | null): any => ({
    payload: {locales},
    type: Types.FINALLY,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */

const initialState = {
  locales: {},
};

/**
 * User
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY: {
      const condition =
        action.payload &&
        action.payload.locales &&
        Array.isArray(action.payload.locales) &&
        action.payload.locales.length;

      if (condition) {
        return produce(state, draft => {
          const tmp = {};

          action.payload.locales.forEach(locale => {
            if (locale.localeId && locale.sunrise && locale.sunset) {
              tmp[locale.localeId] = locale;

              if (tmp[locale.localeId].localeId) {
                delete tmp[locale.localeId].localeId;
              }
            }
          });

          draft.locales = {
            ...state.locales,
            ...tmp,
          };
        });
      }

      return state.locales;
    }

    default:
      return state;
  }
}
