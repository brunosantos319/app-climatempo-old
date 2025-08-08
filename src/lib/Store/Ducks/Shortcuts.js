/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import Data from '~/assets/Json/Shortcuts.json';

/**
 * Action Types for the user reducer
 */
export const Types = {
  CHANGE: '@shortcuts/CHANGE',
  OPEN: '@shortcuts/OPEN',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (data: any[]): any => ({
    payload: {default: data},
    type: Types.CHANGE,
  }),

  open: (isOpen: boolean): any => ({
    payload: {isOpen},
    type: Types.OPEN,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  isOpen: false,
  ...Data,
};

/**
 * Tabs
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.CHANGE: {
      return produce(state, draft => {
        draft.default =
          action.payload &&
          Object.hasOwnProperty.call(action.payload, 'default') &&
          Array.isArray(action.payload.default)
            ? action.payload.default
            : state.default;
      });
    }

    case Types.OPEN: {
      return produce(state, draft => {
        draft.isOpen =
          action.payload && Object.hasOwnProperty.call(action.payload, 'isOpen')
            ? action.payload.isOpen
            : state.isOpen;
      });
    }

    default:
      return state;
  }
}
