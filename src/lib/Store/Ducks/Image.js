/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {ImageBase64} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  CHANGE: '@image/CHANGE',
  FINALLY: '@image/FINALLY',
  GET: '@image/GET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (image: ImageBase64 | null): any => ({
    payload: image,
    type: Types.CHANGE,
  }),

  finally: (image: ImageBase64 | null): any => ({
    payload: image,
    type: Types.FINALLY,
  }),

  get: (): any => ({type: Types.GET}),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  data: null,
  mime: null,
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
        draft.data =
          action.payload && action.payload.data ? action.payload.data : null;
        draft.mime =
          action.payload && action.payload.mime ? action.payload.mime : null;
      });
    }

    case Types.CHANGE: {
      return produce(state, draft => {
        draft.data =
          action.payload && action.payload.data ? action.payload.data : null;
        draft.mime =
          action.payload && action.payload.mime ? action.payload.mime : null;
      });
    }

    default:
      return state;
  }
}
