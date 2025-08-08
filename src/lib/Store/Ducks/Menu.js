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
  SET: '@menu/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  set: (isOpen: boolean = false): any => ({
    payload: {isOpen},
    type: Types.SET,
  }),
};

/**
 * initial values
 */
const initialState = {
  isOpen: false,
};

/**
 * Change state
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.SET: {
      return produce(state, draft => {
        draft.isOpen =
          action.payload && action.payload.isOpen !== null
            ? action.payload.isOpen
            : state.isOpen;
      });
    }

    default:
      return state;
  }
}
