/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {User, ChangePassword} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  CHANGE: '@password/CHANGE',
  FINALLY: '@password/FINALLY',
  RECOVER: '@password/RECOVER',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (data: ChangePassword): any => ({
    payload: data,
    type: Types.CHANGE,
  }),

  finally: (person: User | null): any => ({
    payload: person,
    type: Types.FINALLY,
  }),

  recover: (email: string): any => ({
    payload: {email},
    type: Types.RECOVER,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  id: undefined,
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
        draft.id =
          action.payload && Object.hasOwnProperty.call(action.payload, 'id')
            ? action.payload.id
            : undefined;
      });
    }

    default:
      return state;
  }
}
