/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the user reducer
 */
export const Types = {
  LOGINBYEMAIL: '@control/LOGINBYEMAIL',
  LOGINBYSOCIAL: '@control/LOGINBYSOCIAL',
  OPEN: '@control/OPEN',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  login: (loginByEmail: boolean): any => {
    return {
      payload: {loginByEmail},
      type: Types.LOGINBYEMAIL,
    };
  },

  open: (shortcutsIsOpen: boolean): any => ({
    payload: {shortcutsIsOpen},
    type: Types.OPEN,
  }),

  socialLogin: (loginBySocial: boolean): any => {
    return {
      payload: {loginBySocial},
      type: Types.LOGINBYSOCIAL,
    };
  },
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  loginByEmail: false,
  loginBySocial: false,
  shortcutsIsOpen: false,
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
        draft.shortcutsIsOpen =
          action.payload &&
          Object.hasOwnProperty.call(action.payload, 'shortcutsIsOpen')
            ? action.payload.shortcutsIsOpen
            : state.shortcutsIsOpen;
      });
    }

    case Types.LOGINBYEMAIL: {
      return produce(state, draft => {
        draft.loginByEmail =
          action.payload &&
          Object.hasOwnProperty.call(action.payload, 'loginByEmail')
            ? action.payload.loginByEmail
            : state.loginByEmail;
      });
    }

    case Types.LOGINBYSOCIAL: {
      return produce(state, draft => {
        draft.loginBySocial =
          action.payload &&
          Object.hasOwnProperty.call(action.payload, 'loginBySocial')
            ? action.payload.loginBySocial
            : state.loginBySocial;
      });
    }

    default:
      return state;
  }
}
