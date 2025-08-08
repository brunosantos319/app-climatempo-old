/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Moon} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  FETCH: '@moon/FETCH',
  FINALLY: '@moon/FINALLY',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  fetch: (): any => ({
    type: Types.FETCH,
  }),

  finally: (stages: Moon | null): any => ({
    payload: stages,
    type: Types.FINALLY,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  full: null,
  growing: null,
  new: null,
  waning: null,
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
        draft.full =
          action.payload && action.payload.full
            ? action.payload.full
            : state.full;

        draft.growing =
          action.payload && action.payload.growing
            ? action.payload.growing
            : state.growing;

        draft.new =
          action.payload && action.payload.new ? action.payload.new : state.new;

        draft.waning =
          action.payload && action.payload.waning
            ? action.payload.waning
            : state.waning;
      });
    }

    default:
      return state;
  }
}
