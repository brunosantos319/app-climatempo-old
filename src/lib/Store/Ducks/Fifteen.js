/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the image reducer
 */
export const Types = {
  FINALLY: '@fifteen/FINALLY',
  FINALLY_NATIVES: '@fifteen/FINALLY-NATIVES',
  GET: '@fifteen/GET',
  NATIVES: '@fifteen/NATIVES',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (cities: any): any => ({
    payload: {cities},
    type: Types.FINALLY,
  }),

  finallyNatives: (natives: any): any => ({
    payload: {natives},
    type: Types.FINALLY_NATIVES,
  }),

  get: (): any => ({
    type: Types.GET,
  }),

  natives: (): any => ({
    type: Types.NATIVES,
  }),
};

/**
 * initial values
 */
const initialState = {
  cities: {},
  natives: {},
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
      return produce(state, draft => {
        draft.cities =
          action.payload && action.payload.cities
            ? action.payload.cities
            : state.cities;
      });
    }

    case Types.FINALLY_NATIVES: {
      return produce(state, draft => {
        draft.natives =
          action.payload && action.payload.natives
            ? action.payload.natives
            : state.natives;
      });
    }

    default:
      return state;
  }
}
