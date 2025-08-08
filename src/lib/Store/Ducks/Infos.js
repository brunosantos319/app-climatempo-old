/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Infos} from './_types';

/**
 * Action Types for the infos reducer
 */
export const Types = {
  CHANGE: '@infos/CHANGE',
  FETCH: '@infos/FETCH',
  FINALLY: '@infos/FINALLY',
  SUGGESTION: '@infos/SUGGESTION',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (data: Infos): any => ({
    payload: data,
    type: Types.CHANGE,
  }),

  fetch: (): any => ({
    type: Types.FETCH,
  }),

  finally: (data: Infos | null): any => ({
    payload: data,
    type: Types.FINALLY,
  }),

  suggestion: (suggestion: string): any => ({
    payload: {suggestion},
    type: Types.SUGGESTION,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  birthday: '',
  children: '',
  city: {localeId: '', name: '', uf: ''},
  gender: '',
  maritalStatus: '',
  phone: '',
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
        draft.birthday =
          action.payload && action.payload.birthday
            ? action.payload.birthday
            : state.birthday;
        draft.children =
          action.payload && action.payload.children
            ? action.payload.children
            : state.children;
        draft.city =
          action.payload && action.payload.city
            ? action.payload.city
            : state.city;
        draft.gender =
          action.payload && action.payload.gender
            ? action.payload.gender
            : state.gender;
        draft.maritalStatus =
          action.payload && action.payload.maritalStatus
            ? action.payload.maritalStatus
            : state.maritalStatus;
        draft.phone =
          action.payload && action.payload.phone
            ? action.payload.phone
            : state.phone;
      });
    }

    default:
      return state;
  }
}
