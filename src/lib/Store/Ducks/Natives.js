/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import produce from 'immer';

/**
 * Action Types for the image reducer
 */

export const Types = {
  FINALLY: '@natives/FINALLY',
  GET: '@natives/GET',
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
 * @type {{value: null}}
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

export default function natives(state: any = initialState, action: any): any {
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
