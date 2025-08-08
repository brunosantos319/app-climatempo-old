/**
 * @author Bruno Henrique <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Meteorological} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  FINALLY: '@meteorological/FINALLY',
  GET: '@meteorological/GET',
  SET: '@meteorological/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (data: Meteorological | null): any => ({
    payload: data,
    type: Types.FINALLY,
  }),

  get: (): any => ({
    type: Types.GET,
  }),

  set: (data: Meteorological): any => ({
    payload: data,
    type: Types.SET,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  chill: 51,
  heat: 51,
  rain: 51,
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
        draft.rain =
          action.payload && action.payload.rain
            ? action.payload.rain
            : state.rain;
        draft.chill =
          action.payload && action.payload.chill
            ? action.payload.chill
            : state.chill;
        draft.heat =
          action.payload && action.payload.heat
            ? action.payload.heat
            : state.heat;
      });
    }

    default:
      return state;
  }
}
