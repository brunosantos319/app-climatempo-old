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
  FINALLY: '@today/FINALLY',
  GET: '@today/GET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (cities: any): any => ({
    payload: {cities},
    type: Types.FINALLY,
  }),

  get: (): any => ({
    type: Types.GET,
  }),
};

/**
 * initial values
 */
const initialState = {
  cities: {},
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

    default:
      return state;
  }
}
