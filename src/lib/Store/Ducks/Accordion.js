/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the user reducer
 */
export const Types = {
  OPEN: '@accordion/OPEN',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  open: (accordionIsOpen: boolean): any => ({
    payload: {accordionIsOpen},
    type: Types.OPEN,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  accordionIsOpen: false,
};

/**
 * Tabs
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.OPEN: {
      return produce(state, draft => {
        draft.accordionIsOpen =
          action.payload &&
          Object.hasOwnProperty.call(action.payload, 'accordionIsOpen')
            ? action.payload.accordionIsOpen
            : state.accordionIsOpen;
      });
    }

    default:
      return state;
  }
}
