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
  SET: '@list/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  set: (mode: string = 'list'): any => ({
    payload: {mode},
    type: Types.SET,
  }),
};

/**
 * initial values
 */
const initialState = {
  mode: 'list',
};

/**
 * Change state
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.SET: {
      return produce(state, draft => {
        draft.mode =
          action.payload && action.payload.mode !== null
            ? action.payload.mode
            : state.mode;
      });
    }

    default:
      return state;
  }
}
